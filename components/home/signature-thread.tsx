"use client"

// The page's signature thread (Round 120I, redrawn in 120K).
// - It starts only when the hero's signing story has ended (the hero fires HERO_SIGNED_EVENT), or at once
//   when the reader has already scrolled past the hero or asked for reduced motion.
// - The ink is drawn by hand: a filled outline whose width follows pen pressure and whose centre wobbles a
//   little, the same idea as the hero's 3D line; a pen rides the tip.
// - Scrolling sets where the ink should reach; the pen moves there over time with an eased, speed-capped
//   follow, so a long crossing between sections is drawn at writing speed instead of jumping.
// - Crossings between sides happen only in the empty gap between two sections, as a soft S.
// - It ends under the last words of the page, "Register or Download", which the pen writes last.
// Decoration only: aria-hidden, nothing depends on it, hidden on narrow screens.
import { useEffect, useRef } from "react"
import { HERO_LAYOUT_EVENT, HERO_SIGNED_EVENT } from "@/lib/signature/hero-scene-events"
import { PEN, PEN_2D, PEN_REACH, penSvg } from "@/lib/signature/pen-spec"

const NS = "http://www.w3.org/2000/svg"
const STEP = 5 // px between samples of the centre line

type Geo = {
  n: number
  cum: Float32Array // arc length at each sample
  cx: Float32Array; cy: Float32Array // centre (with wobble)
  lx: Float32Array; ly: Float32Array; rx: Float32Array; ry: Float32Array // ink outline
  glx: Float32Array; gly: Float32Array; grx: Float32Array; gry: Float32Array // glow outline
  hw: Float32Array // half width of the ink at each sample
  ys: Float32Array // sorted running max of y, to map a scroll position to an index
  nodes: { i: number; dot: SVGCircleElement }[]
  endWordsFrom: number // sample index where the underline under the last words begins
  endWordsTo: number
}

// pen pressure, same shape as the hero's: slow swell, a faster tremor, tapered start and end
const pressure = (s: number, total: number) =>
  (0.62 + 0.24 * Math.sin(s / 61) + 0.14 * Math.sin(s / 23 + 1.3)) *
  Math.min(1, s / 70 + 0.25) * Math.min(1, (total - s) / 90 + 0.3)
const wobble = (s: number) => 1.5 * Math.sin(s / 97) + 0.8 * Math.sin(s / 37 + 1.1) + 0.35 * Math.sin(s / 13 + 0.4)

// Samples the centre line every `step` px by arc length, in plain JS. The browser's getPointAtLength took
// 586 ms for a 15,000 px line (3,000 calls, each walking the path from its start), a visible freeze on
// every rebuild: load, resize, and when the footer arrives. This reads only the commands this file writes
// (M L C S Q and relative q), flattens each curve finely, then resamples the polyline: a few ms.
function sampleD(d: string, step: number) {
  const tok = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? []
  const xs: number[] = [], ys: number[] = []
  let i = 0, cx = 0, cy = 0, lcx = 0, lcy = 0, prevCubic = false
  const num = () => parseFloat(tok[i++])
  const curve = (pts: number[][]) => {
    let est = 0
    for (let k = 1; k < pts.length; k++) est += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1])
    const n = Math.max(8, Math.ceil(est / 1.5))
    for (let k = 1; k <= n; k++) {
      const t = k / n, u = 1 - t
      if (pts.length === 4) {
        xs.push(u * u * u * pts[0][0] + 3 * u * u * t * pts[1][0] + 3 * u * t * t * pts[2][0] + t * t * t * pts[3][0])
        ys.push(u * u * u * pts[0][1] + 3 * u * u * t * pts[1][1] + 3 * u * t * t * pts[2][1] + t * t * t * pts[3][1])
      } else {
        xs.push(u * u * pts[0][0] + 2 * u * t * pts[1][0] + t * t * pts[2][0])
        ys.push(u * u * pts[0][1] + 2 * u * t * pts[1][1] + t * t * pts[2][1])
      }
    }
  }
  while (i < tok.length) {
    const c = tok[i++]
    if (c === "M") { cx = num(); cy = num(); xs.push(cx); ys.push(cy); prevCubic = false }
    else if (c === "L") { const x = num(), y = num(); curve([[cx, cy], [(cx + x) / 2, (cy + y) / 2], [x, y]]); cx = x; cy = y; prevCubic = false }
    else if (c === "C") { const a = [num(), num()], b = [num(), num()], e = [num(), num()]; curve([[cx, cy], a, b, e]); lcx = b[0]; lcy = b[1]; cx = e[0]; cy = e[1]; prevCubic = true }
    else if (c === "S") { const a = prevCubic ? [2 * cx - lcx, 2 * cy - lcy] : [cx, cy], b = [num(), num()], e = [num(), num()]; curve([[cx, cy], a, b, e]); lcx = b[0]; lcy = b[1]; cx = e[0]; cy = e[1]; prevCubic = true }
    else if (c === "Q") { const a = [num(), num()], e = [num(), num()]; curve([[cx, cy], a, e]); cx = e[0]; cy = e[1]; prevCubic = false }
    else if (c === "q") { const a = [cx + num(), cy + num()], e = [cx + num(), cy + num()]; curve([[cx, cy], a, e]); cx = e[0]; cy = e[1]; prevCubic = false }
  }
  // resample the polyline every `step` px
  const outX: number[] = [xs[0]], outY: number[] = [ys[0]]
  let acc = 0, total = 0
  for (let k = 1; k < xs.length; k++) {
    const sx = xs[k] - xs[k - 1], sy = ys[k] - ys[k - 1], len = Math.hypot(sx, sy)
    if (!len) continue
    let at = step - acc
    while (at <= len) { outX.push(xs[k - 1] + (sx * at) / len); outY.push(ys[k - 1] + (sy * at) / len); at += step }
    acc = (acc + len) % step; total += len
  }
  if (Math.hypot(outX[outX.length - 1] - xs[xs.length - 1], outY[outY.length - 1] - ys[ys.length - 1]) > 0.5) { outX.push(xs[xs.length - 1]); outY.push(ys[ys.length - 1]) }
  return { px: Float32Array.from(outX), py: Float32Array.from(outY), total }
}

export function SignatureThread() {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    const page = svg?.parentElement
    if (!svg || !page) return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    type Hand = { x: number; y: number; w: number }
    const w = window as Window & { __sgHeroSigned?: boolean; __sgHeroPen?: Hand }

    let geo: Geo | null = null
    let ink: SVGPathElement, glow: SVGPathElement, pen: SVGGElement
    let final: HTMLElement | null = null, words: HTMLElement | null = null
    let started = reduce || !!w.__sgHeroSigned
    let cur = 0 // drawn arc length now
    let raf = 0, last = 0, penLift = 0
    // the hand-over from the hero's pen: its last screen position, and when the flight down to our start began
    let hand: { from: Hand; t0: number } | null = null
    let lean = 1, hov = 0 // lean: 1 = leans right like the hero pen, -1 = mirrored; hov: px above the paper
    let startPt = { x: 0, y: 0 }, pageW = 0

    const build = () => {
      const W = page.clientWidth, H = page.scrollHeight
      if (W < 900) { svg.innerHTML = ""; geo = null; delete page.dataset.thread; return }
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.height = `${H}px`
      const pr = page.getBoundingClientRect()
      const rel = (el: Element) => { const r = el.getBoundingClientRect(); return { x: r.left - pr.left, y: r.top - pr.top, w: r.width, h: r.height } }
      const col = Math.min(1120, W), cx0 = (W - col) / 2
      const L = Math.max(16, cx0 - 10), R = Math.min(W - 16, cx0 + col + 10)
      // Round 120M (item 4): below 1184px the gutters are under 32px wide, so the line stays in one gutter
      // (no crossings over the column) and is drawn thinner and fainter. Round 120N: that gutter is the
      // RIGHT one, where the hero's pen stops; with the left one the first stroke cut diagonally across the
      // whole hero (owner's screenshot, 2026-12-09)
      const narrow = W < 1184
      if (narrow) page.dataset.threadNarrow = "1"; else delete page.dataset.threadNarrow
      const startEl = page.querySelector("[data-thread-start]"), hero = page.querySelector("#hero")
      const els = [...page.querySelectorAll<HTMLElement>("[data-node]")]
      const endEl = page.querySelector("[data-thread-end]"), endWords = page.querySelector<HTMLElement>("[data-end-words]")
      if (!hero || !els.length || !endEl || !endWords) return
      final = page.querySelector(".sg-final"); words = endWords
      const hr = rel(hero), s = startEl ? rel(startEl) : null
      const sx = s && s.x > 0 ? s.x : R, sy = s && s.y > 0 ? s.y + 44 : hr.y + hr.h - 40   // 44: under the seal
      startPt = { x: sx, y: sy }; pageW = W

      // ---- centre line as an SVG path string (built from sections), then sampled ----
      const nodes = els.map((el) => { const r = rel(el); return { x: narrow ? R : el.dataset.node === "l" ? L : R, top: r.y, y: r.y + 150 } })
      let d = `M ${sx} ${sy}`
      const first = nodes[0]
      d += ` C ${sx} ${sy + 160}, ${first.x} ${first.y - 220}, ${first.x} ${first.y}`
      // a slow, uneven drift down the gutter: a hand never holds a straight line
      const drift = (x0: number, y0: number, y1: number, seed: number) => {
        let out = "", y = y0, k = 0
        while (y + 120 < y1) {
          const ny = Math.min(y1, y + 150 + ((k * 37 + seed) % 5) * 22)
          const a = 6 * (k % 2 ? 1 : -1) * (0.55 + 0.45 * Math.sin(k * 1.7 + seed))
          out += ` Q ${x0 + a} ${(y + ny) / 2}, ${x0} ${ny}`; y = ny; k++
        }
        return out
      }
      nodes.forEach((n, i) => {
        const next = nodes[i + 1]
        if (!next) return
        // cross in the empty band at the top of the next section (its first 128px hold no text): leave the
        // gutter at the section's edge, sweep across about 45px lower, then go down the far gutter to the node
        const leave = next.top - 6
        d += drift(n.x, n.y, leave, i) + ` L ${n.x} ${leave}`
        if (next.x !== n.x) {
          const dir = next.x > n.x ? 1 : -1, low = leave + 46
          d += ` C ${n.x} ${leave + 34}, ${n.x + dir * 80} ${low}, ${(n.x + next.x) / 2} ${low}`
          d += ` S ${next.x} ${low + 4}, ${next.x} ${low + 52} L ${next.x} ${next.y}`
        } else d += ` L ${next.x} ${next.y}`
      })
      // the end: down to the last words, then a hand underline beneath them
      const last = nodes[nodes.length - 1], ew = rel(endWords)
      const uy = ew.y + ew.h - 4, ux0 = ew.x - 6, ux1 = ew.x + ew.w + 8
      d += drift(last.x, last.y, uy - 160, 9) + ` L ${last.x} ${uy - 160}`
      d += ` C ${last.x} ${uy - 40}, ${ux0 - 90} ${uy + 10}, ${ux0} ${uy}`
      const segs = 4, wd = (ux1 - ux0) / segs
      for (let k = 0; k < segs; k++) d += ` Q ${ux0 + wd * (k + 0.5)} ${uy + (k % 2 ? -7 : 7)}, ${ux0 + wd * (k + 1)} ${uy + (k === segs - 1 ? -3 : 0)}`
      d += ` q 14 -6 22 -22` // the flick at the end of a signature

      const { px, py, total } = sampleD(d, STEP)
      const n = px.length
      svg.innerHTML = ""

      const g: Geo = {
        n, cum: new Float32Array(n), cx: new Float32Array(n), cy: new Float32Array(n),
        lx: new Float32Array(n), ly: new Float32Array(n), rx: new Float32Array(n), ry: new Float32Array(n),
        glx: new Float32Array(n), gly: new Float32Array(n), grx: new Float32Array(n), gry: new Float32Array(n),
        hw: new Float32Array(n), ys: new Float32Array(n), nodes: [], endWordsFrom: 0, endWordsTo: n - 1,
      }
      for (let i = 0; i < n; i++) {
        const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1)
        let tx = px[b] - px[a], ty = py[b] - py[a]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl
        const nx = -ty, ny = tx, sArc = i * STEP
        const wob = wobble(sArc) * Math.min(1, sArc / 120) * Math.min(1, (total - sArc) / 120)
        const x = px[i] + nx * wob, y = py[i] + ny * wob
        const hw = (2.9 * pressure(sArc, total) + 0.35) * (narrow ? 0.7 : 1)
        g.cum[i] = sArc; g.cx[i] = x; g.cy[i] = y; g.hw[i] = hw
        g.lx[i] = x + nx * hw; g.ly[i] = y + ny * hw; g.rx[i] = x - nx * hw; g.ry[i] = y - ny * hw
        const gw = hw * 2.4 + 2.5
        g.glx[i] = x + nx * gw; g.gly[i] = y + ny * gw; g.grx[i] = x - nx * gw; g.gry[i] = y - ny * gw
        g.ys[i] = i ? Math.max(g.ys[i - 1], y) : y
      }
      // where the underline begins: the first sample within reach of the words' left edge, at their baseline
      let best = n - 1, bd = Infinity
      for (let i = Math.floor(n * 0.6); i < n; i++) { const dd = Math.hypot(g.cx[i] - ux0, g.cy[i] - uy); if (dd < bd) { bd = dd; best = i } }
      g.endWordsFrom = best
      bd = Infinity
      for (let i = best; i < n; i++) { const dd = Math.hypot(g.cx[i] - ux1, g.cy[i] - uy); if (dd < bd) { bd = dd; g.endWordsTo = i } }

      // ---- DOM ----
      const ghost = document.createElementNS(NS, "path"); ghost.setAttribute("d", d); ghost.setAttribute("class", "ghost"); svg.appendChild(ghost)
      glow = document.createElementNS(NS, "path"); glow.setAttribute("class", "glow"); svg.appendChild(glow)
      ink = document.createElementNS(NS, "path"); ink.setAttribute("class", "ink"); svg.appendChild(ink)
      let from = 0
      nodes.forEach((nd) => {
        let bi = from, bdd = Infinity
        for (let i = from; i < n; i++) { const dd = Math.hypot(g.cx[i] - nd.x, g.cy[i] - nd.y); if (dd < bdd) { bdd = dd; bi = i } if (g.cy[i] > nd.y + 60) break }
        from = bi
        const dot = document.createElementNS(NS, "circle"); dot.setAttribute("cx", String(g.cx[bi])); dot.setAttribute("cy", String(g.cy[bi])); dot.setAttribute("r", "6"); dot.setAttribute("class", "node")
        svg.appendChild(dot); g.nodes.push({ i: bi, dot })
      })
      pen = document.createElementNS(NS, "g") as SVGGElement; pen.setAttribute("class", "pen")
      // drawn pointing up from its nib at (0,0); the frame tilts and places it
      pen.innerHTML = penSvg("sgpen")   // the hero's pen, drawn flat from the same numbers (lib/signature/pen-spec.ts)
      svg.appendChild(pen)
      geo = g
      cur = Math.min(cur, total)
      page.dataset.thread = "on"
      paint(true)
    }

    // index (float) along the line for an arc length
    const idx = (len: number) => Math.min(geo ? geo.n - 1 : 0, Math.max(0, len / STEP))

    // the outline up to a float index: left side forward, a round cap, right side back
    const outline = (fx: Float32Array, fy: Float32Array, bx: Float32Array, by: Float32Array, k: number, capR: number) => {
      const g = geo as Geo, i = Math.floor(k), f = k - i, j = Math.min(g.n - 1, i + 1)
      if (k <= 0.01) return ""
      const lerp = (arr: Float32Array) => arr[i] + (arr[j] - arr[i]) * f
      const parts: string[] = [`M${fx[0].toFixed(1)} ${fy[0].toFixed(1)}`]
      for (let t = 1; t <= i; t++) parts.push(`L${fx[t].toFixed(1)} ${fy[t].toFixed(1)}`)
      parts.push(`L${lerp(fx).toFixed(1)} ${lerp(fy).toFixed(1)}`)
      parts.push(`A${capR.toFixed(1)} ${capR.toFixed(1)} 0 0 1 ${lerp(bx).toFixed(1)} ${lerp(by).toFixed(1)}`)
      for (let t = i; t >= 0; t--) parts.push(`L${bx[t].toFixed(1)} ${by[t].toFixed(1)}`)
      parts.push("Z")
      return parts.join("")
    }

    // where scrolling says the ink should be: the furthest point whose y the reading line has passed
    const target = () => {
      const g = geo as Geo
      if (!started) return 0
      const left = document.documentElement.scrollHeight - (scrollY + innerHeight)
      if (left <= 4) return g.cum[g.n - 1]
      const y = scrollY + innerHeight * 0.7 - (page.getBoundingClientRect().top + scrollY) + Math.max(0, 360 - left) * 1.4
      // binary search on the running max of y
      let lo = 0, hi = g.n - 1
      while (lo < hi) { const m = (lo + hi + 1) >> 1; if (g.ys[m] <= y) lo = m; else hi = m - 1 }
      return g.cum[lo]
    }

    let lastPainted = -1
    const paint = (force = false) => {
      const g = geo
      if (!g) return
      if (!force && Math.abs(cur - lastPainted) < 0.4) return
      lastPainted = cur
      const k = idx(cur), i = Math.floor(k)
      ink.setAttribute("d", outline(g.lx, g.ly, g.rx, g.ry, k, g.hw[i]))
      glow.setAttribute("d", outline(g.glx, g.gly, g.grx, g.gry, k, g.hw[i] * 2.4 + 2.5))
      g.nodes.forEach((nd) => nd.dot.classList.toggle("on", k >= nd.i - 0.5))
      // the last words appear as the pen underlines them
      const rev = Math.max(0, Math.min(1, (k - g.endWordsFrom) / Math.max(1, g.endWordsTo - g.endWordsFrom)))
      if (words) words.style.setProperty("--reveal", rev.toFixed(3))
      const done = k >= g.n - 1.5
      if (final) { if (done) final.dataset.sealed = "1"; else delete final.dataset.sealed }
    }

    const placePen = (now: number, moving: boolean, dt: number) => {
      const g = geo
      if (!g || !pen) return
      let x: number, y: number
      const flying = hand && now - hand.t0 < 900
      if (flying && hand) {
        // the hero pen's flight: from where it stopped, round the left of the seal, down to our start
        const u = Math.min(1, (now - hand.t0) / 900), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2
        const a = hand.from, b = startPt, c = { x: Math.min(a.x, b.x) - 70, y: (a.y + b.y) / 2 }
        x = (1 - e) * (1 - e) * a.x + 2 * (1 - e) * e * c.x + e * e * b.x
        y = (1 - e) * (1 - e) * a.y + 2 * (1 - e) * e * c.y + e * e * b.y
      } else {
        const k = idx(cur), i = Math.floor(k), f = k - i, j = Math.min(g.n - 1, i + 1)
        x = g.cx[i] + (g.cx[j] - g.cx[i]) * f; y = g.cy[i] + (g.cy[j] - g.cy[i]) * f
      }
      const done = !flying && idx(cur) >= g.n - 1.5
      // the same lift as the hero pen after its last stroke, then it fades
      penLift = done ? Math.min(1, penLift + dt / PEN.lift.seconds) : Math.max(0, penLift - dt * 3)
      const lifted = penLift < 0.5 ? 4 * penLift ** 3 : 1 - Math.pow(-2 * penLift + 2, 3) / 2
      // resting: the hero's hover; writing: on the paper. Eased so the pen never snaps up or down
      const wantHov = moving || flying || done ? 0 : PEN.hover(now)
      hov += (wantHov - hov) * Math.min(1, dt * 8)
      // lean like the hero pen (1); near the right edge lean less, down to mirrored (-1). `safe` is the most
      // lean the space on the right allows in this very frame (a linear map is safe because the reach grows
      // like a sine, slower than linear), so even a fast crossing never puts the pen past the edge; the
      // eased value only smooths the turn back
      const room = pageW - 4 - x, base = PEN.body.r + 4
      const safe = Math.max(-1, Math.min(1, ((room - base) / (PEN_REACH - base)) * 2 - 1))
      lean += (1 - lean) * Math.min(1, dt * 5)
      lean = Math.min(lean, safe)
      pen.setAttribute("transform", `translate(${(x - PEN.lift.left * lifted).toFixed(1)} ${(y - hov - PEN.lift.up * lifted).toFixed(1)})`)
      ;(pen.querySelector(".tilt") as SVGGElement).setAttribute("transform", `rotate(${(PEN_2D.angle * lean).toFixed(2)})`)
      const shade = pen.querySelector(".shade") as SVGElement
      shade.style.opacity = String(Math.max(0, 1 - hov / 18) * (1 - lifted))
      pen.style.opacity = !started && !flying ? "0" : String(1 - Math.max(0, lifted - 0.55) / 0.45)
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (!geo) return
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now
      const want = target()
      if (reduce) { cur = want; paint(); placePen(now, false, dt); return }
      if (hand && now - hand.t0 < 900) { paint(); placePen(now, false, dt); return }   // ink waits for the pen to land
      const gap = want - cur
      // eased follow with a speed cap: fast enough to keep up with reading, never a jump
      let v = gap * (1 - Math.exp(-dt * 2.4)) / Math.max(dt, 1e-3)
      const cap = 620 + Math.min(1000, Math.abs(gap) * 0.35)  // px per second: a crossing takes about a second
      v = Math.max(-cap, Math.min(cap, v))
      if (gap < 0) v = Math.max(v, -cap * 2)                    // scrolling back up rewinds a little quicker
      cur += v * dt
      if (Math.abs(want - cur) < 0.5) cur = want
      paint()
      placePen(now, Math.abs(v) > 30, dt)
    }

    // take the pen over from the hero at the spot its pen stopped (hero pixels -> page pixels)
    const takeOver = (h?: Hand) => {
      started = true
      build()   // the hero has laid out its line by now: start exactly where it ends
      const heroEl = page.querySelector("#hero")
      if (!h || !heroEl || reduce || !geo) return
      const hr = heroEl.getBoundingClientRect(), pr = page.getBoundingClientRect()
      hand = { from: { x: h.x + hr.left - pr.left, y: h.y + hr.top - pr.top, w: h.w }, t0: performance.now() }
    }
    const onSigned = (e: Event) => takeOver((e as CustomEvent<Hand>).detail)
    // a reader who scrolls past the hero before it finishes should not wait for it
    const io = new IntersectionObserver((es) => { const e = es[0]; if (!e.isIntersecting && e.boundingClientRect.bottom < 0) started = true })
    const hero = page.querySelector("#hero"); if (hero) io.observe(hero)
    addEventListener(HERO_SIGNED_EVENT, onSigned)

    let rt: ReturnType<typeof setTimeout> | undefined
    const later = () => { clearTimeout(rt); rt = setTimeout(build, 200) }
    addEventListener(HERO_LAYOUT_EVENT, later)
    const ro = new ResizeObserver(later)
    ro.observe(page)
    ;(document.fonts?.ready ?? Promise.resolve()).then(() => setTimeout(build, 60))
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); clearTimeout(rt)
      removeEventListener(HERO_SIGNED_EVENT, onSigned); removeEventListener(HERO_LAYOUT_EVENT, later); delete page.dataset.thread
    }
  }, [])

  return <svg ref={ref} className="sg-thread" aria-hidden="true" />
}
