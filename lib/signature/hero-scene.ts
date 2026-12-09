// The home hero's signature scene (Round 120H/I prototypes, ported). Loaded on the client only, after
// the headline has rendered. It never writes text: the React component renders every word (so screen
// readers and search engines read real text); this module only moves things and toggles classes.
//
// Story: the future ahead is dust; the rule chips ride the signature in from the left; an agent action
// passes "run", a second one is refused at "never", the main one waits at "ask"; the visitor holds to
// sign (or the demo signs after a pause); the ink completes the line, a Delentia seal stamps its end.
import * as THREE from "three"

export type HeroTexts = { run: string; never: string; ask: string }
import { HERO_LAYOUT_EVENT, HERO_SIGNED_EVENT } from "./hero-scene-events"
import { PEN } from "./pen-spec"
export { HERO_SIGNED_EVENT }
export type HeroScene = { rebuild: (texts: HeroTexts) => void; replay: () => void; destroy: () => void }

const C = { leaf: 0x80c961, fern: 0x519037, rust: 0xd9785a, text: 0xe4eedd }
const CSS: Record<string, string> = { run: "#80c961", never: "#d9785a", ask: "#e4b54a" }
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
// a DOM write only when the value changes: an unchanged write still makes the browser restyle
const setData = (el: HTMLElement, k: string, v: string) => { if (el.dataset[k] !== v) el.dataset[k] = v }
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
// story time in seconds; the clock stops at waitEnd until someone signs
const TL = { chips: 0.15, draw: [0.2, 2.7] as const, token: [2.7, 4.7] as const, waitEnd: 5.0, sign: 1.5, seal: [0.25, 0.8] as const, autoAfter: 3.2 }
const pressure = (u: number) => (0.62 + 0.26 * Math.sin(u * 41) + 0.12 * Math.sin(u * 97 + 1.3)) * Math.min(1, u * 14 + 0.2) * Math.min(1, (1 - u) * 5 + 0.35)

type Layout = { W: number; H: number; narrow: boolean; pts: number[][] }
type Curves = { curve: THREE.CatmullRomCurve3; U: { run: number; never: number; ask: number }; branch: THREE.CatmullRomCurve3 | null }

function layout(hero: HTMLElement): Layout {
  const r = hero.getBoundingClientRect(), W = r.width, H = r.height
  const s = (hero.querySelector(".sig") as HTMLElement).getBoundingClientRect()
  const sx = s.left - r.left, sr = s.right - r.left, sb = s.bottom - r.top, sw = sr - sx
  const narrow = W < 760
  const under = [[sx - 30, sb + 28], [sx + sw * 0.12, sb + 6], [sx + sw * 0.3, sb + 32], [sx + sw * 0.47, sb + 4], [sx + sw * 0.63, sb + 26], [sx + sw * 0.8, sb + 10], [sr + 26, sb + 22]]
  if (narrow) return { W, H, narrow, pts: under }
  const top = Math.max(H * 0.2, 150)   // below the fixed site navbar
  return { W, H, narrow, pts: [...under, [W * 0.56, sb + 22], [W * 0.68, sb - (sb - top) * 0.3], [W * 0.8, sb - (sb - top) * 0.66], [W * 0.92, top]] }
}

function buildCurves(L: Layout): Curves {
  const v = L.pts.map(([x, y], i) => new THREE.Vector3(x, -y, i < 7 ? 0 : [18, 40, 54, 24][i - 7] ?? 0))
  const curve = new THREE.CatmullRomCurve3(v, false, "centripetal")
  if (L.narrow) return { curve, U: { run: 2, never: 2, ask: 1 }, branch: null }
  const N = 800, sp = curve.getSpacedPoints(N)
  const uOf = (i: number) => { let b = 0, bd = Infinity; sp.forEach((p, j) => { const d = p.distanceToSquared(v[i]); if (d < bd) { bd = d; b = j } }); return b / N }
  const U = { run: uOf(7), never: uOf(8), ask: uOf(9) }
  const P = curve.getPointAt(U.never)
  const branch = new THREE.CatmullRomCurve3([P, new THREE.Vector3(P.x + 22, P.y - 36, P.z + 6), new THREE.Vector3(P.x + 44, P.y - 70, P.z + 10), new THREE.Vector3(P.x + 52, P.y - 108, P.z + 12)])
  return { curve, U, branch }
}

function inkTube(curve: THREE.Curve<THREE.Vector3>, radius: number, segs: number, color: number, opts: { pressure?: boolean; basic?: boolean; opacity?: number } = {}) {
  const geo = new THREE.TubeGeometry(curve, segs, radius, 10, false)
  if (opts.pressure) {
    const pos = geo.attributes.position as THREE.BufferAttribute, P = new THREE.Vector3(), V = new THREE.Vector3()
    for (let j = 0; j <= segs; j++) {
      const u = j / segs; curve.getPointAt(u, P); const w = pressure(u)
      for (let k = 0; k <= 10; k++) { const i = j * 11 + k; V.fromBufferAttribute(pos, i).sub(P).multiplyScalar(w).add(P); pos.setXYZ(i, V.x, V.y, V.z) }
    }
    geo.computeVertexNormals()
  }
  const mat = opts.basic
    ? new THREE.MeshBasicMaterial({ color, transparent: true, opacity: opts.opacity ?? 1, depthWrite: false })
    : new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.3, roughness: 0.35, metalness: 0.05 })
  const m = new THREE.Mesh(geo, mat); m.userData.segs = segs; return m
}
const showRange = (m: THREE.Mesh, a: number, b: number) => { const s = m.userData.segs as number; const i0 = Math.floor(clamp(a) * s), i1 = Math.floor(clamp(b) * s); m.geometry.setDrawRange(i0 * 60, Math.max(0, i1 - i0) * 60) }

function makePen() {
  // the same pen as the page thread's: sizes, colours and tilt come from PEN
  const g = new THREE.Group(), inner = new THREE.Group(), { nib: N, body: B, band: D } = PEN
  const body = new THREE.Mesh(new THREE.CylinderGeometry(B.r, B.r, B.to - B.from, 24), new THREE.MeshStandardMaterial({ color: PEN.color.body, roughness: 0.35 })); body.position.y = (B.from + B.to) / 2
  const band = new THREE.Mesh(new THREE.CylinderGeometry(D.r, D.r, D.to - D.from, 24), new THREE.MeshStandardMaterial({ color: PEN.color.band, roughness: 0.4 })); band.position.y = (D.from + D.to) / 2
  const nib = new THREE.Mesh(new THREE.ConeGeometry(N.r, N.len, 24), new THREE.MeshStandardMaterial({ color: PEN.color.nib, roughness: 0.2, metalness: 0.8 })); nib.rotation.x = Math.PI; nib.position.y = N.len / 2
  inner.add(body, band, nib); inner.rotation.z = PEN.tilt.z; inner.rotation.x = PEN.tilt.x; g.add(inner); return g
}

// a chip's face, drawn at 3x and unlit so it stays sharp in flight
function chipTexture(kind: string, text: string, w: number, h: number, fonts: { mono: string; text: string }) {
  const k = 3, c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k)
  const x = c.getContext("2d") as CanvasRenderingContext2D; x.scale(k, k)
  x.fillStyle = "#16241b"; x.strokeStyle = CSS[kind]; x.lineWidth = 1.5
  x.beginPath(); x.roundRect(0.75, 0.75, w - 1.5, h - 1.5, 10); x.fill(); x.stroke()
  x.font = `600 12px ${fonts.mono}`; const tw = x.measureText(kind).width
  x.fillStyle = CSS[kind]; x.globalAlpha = 0.2; x.beginPath(); x.roundRect(12, h / 2 - 11, tw + 14, 22, 6); x.fill(); x.globalAlpha = 1
  x.textBaseline = "middle"; x.fillText(kind, 19, h / 2 + 1)
  x.font = `500 14px ${fonts.text}`; x.fillStyle = "#e4eedd"; x.fillText(text, 12 + tw + 24, h / 2 + 1)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t
}
function sealTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d") as CanvasRenderingContext2D
  const g = x.createRadialGradient(110, 100, 10, 128, 128, 128); g.addColorStop(0, "#9fdc83"); g.addColorStop(1, "#3f7a2b")
  x.fillStyle = g; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill()
  x.strokeStyle = "rgba(14,22,17,.55)"; x.lineWidth = 6; x.beginPath(); x.arc(128, 128, 104, 0, 7); x.stroke()
  x.fillStyle = "#0e1611"; x.fillRect(78, 120, 100, 62); x.fillStyle = "#80c961"; x.fillRect(78, 140, 100, 14)
  x.strokeStyle = "#0e1611"; x.lineWidth = 10; [104, 152].forEach((cx) => { x.beginPath(); x.arc(cx, 94, 15, 0, 7); x.stroke() })
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t
}

export function mountSignatureHero(hero: HTMLElement, initialTexts: HeroTexts): HeroScene | null {
  const canvas = hero.querySelector("canvas") as HTMLCanvasElement
  const cards = Object.fromEntries(["run", "never", "ask"].map((k) => [k, hero.querySelector(`[data-card="${k}"]`) as HTMLElement]))
  const holdBtn = hero.querySelector("[data-hold]") as HTMLButtonElement
  const signedEl = hero.querySelector("[data-signed]") as HTMLElement
  const start = hero.querySelector("[data-thread-start]") as HTMLElement | null
  const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches
  let texts = initialTexts
  let renderer: THREE.WebGLRenderer
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }) } catch { hero.dataset.nogl = "1"; return null }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 1, 6000)
  scene.add(new THREE.AmbientLight(0xffffff, 0.75))
  const key = new THREE.DirectionalLight(0xffffff, 1.6); scene.add(key)
  const glow = new THREE.PointLight(C.leaf, 0, 260, 1.6); scene.add(glow)
  let L!: Layout, G!: Curves, dist = 1
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let o: any = null
  const center = new THREE.Vector3()
  const target: Record<string, { x: number; y: number; w: number; h: number }> = {}
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
  const onMove = (e: PointerEvent) => { const r = hero.getBoundingClientRect(); mouse.tx = (e.clientX - r.left) / r.width - 0.5; mouse.ty = (e.clientY - r.top) / r.height - 0.5 }
  const onLeave = () => { mouse.tx = mouse.ty = 0 }
  hero.addEventListener("pointermove", onMove); hero.addEventListener("pointerleave", onLeave)

  // cards sit next to their point, inside the hero, never on top of each other
  function placeCards() {
    if (L.narrow) { Object.values(cards).forEach((c) => { c.style.cssText = "" }); return }   // a phone lists them in the page flow
    const pad = 16
    const R = (k: string, x: number, y: number) => { const el = cards[k]; el.style.top = ""; el.style.bottom = ""; el.style.transform = ""; return { k, el, w: el.offsetWidth, h: el.offsetHeight, x, y } }
    const pRun = G.curve.getPointAt(G.U.run), pAsk = G.curve.getPointAt(G.U.ask), pNev = (G.branch as THREE.CatmullRomCurve3).getPointAt(1)
    const list = [R("run", pRun.x - 40, -pRun.y + 26), R("ask", pAsk.x - 18, -pAsk.y - 22), R("never", pNev.x + 14, -pNev.y - 6)]
    list[1].x -= list[1].w; list[1].y -= list[1].h
    list.forEach((c) => { c.x = clamp(c.x, pad, L.W - c.w - pad); c.y = clamp(c.y, 84, L.H - c.h - pad) })   // 84: under the navbar
    // never on top of the words: a card that meets the headline, the line under it or the buttons moves
    // to the right of that text, or below it when there is no room on the right
    const hr = hero.getBoundingClientRect()
    // the text's own boxes, not the full-width blocks around it
    const words = [...hero.querySelectorAll(".sg-h1 > span, .sg-sub, .sg-ctas > a, .sg-meta")].map((el) => {
      const r = el.getBoundingClientRect(); return { x: r.left - hr.left, y: r.top - hr.top, w: r.width, h: r.height }
    })
    const hit = (c: { x: number; y: number; w: number; h: number }, o: { x: number; y: number; w: number; h: number }) =>
      c.x < o.x + o.w + 10 && o.x < c.x + c.w + 10 && c.y < o.y + o.h + 6 && o.y < c.y + c.h + 6
    list.forEach((c) => {
      for (const o of words) {
        if (!hit(c, o)) continue
        if (o.x + o.w + 16 + c.w <= L.W - pad) c.x = o.x + o.w + 16
        else c.y = o.y + o.h + 10
      }
    })
    for (let i = 0; i < list.length; i++) for (let j = 0; j < i; j++) {
      const a = list[j], b = list[i]
      if (a.x < b.x + b.w + 8 && b.x < a.x + a.w + 8 && a.y < b.y + b.h + 8 && b.y < a.y + a.h + 8) {
        const right = a.x + a.w + 10; if (right + b.w <= L.W - pad) b.x = right; else b.y = a.y + a.h + 10
      }
    }
    list.forEach((c) => { c.el.style.left = c.x + "px"; c.el.style.top = c.y + "px"; target[c.k] = c })
    const ak = target.ask; cards.ask.style.top = "auto"; cards.ask.style.bottom = L.H - ak.y - ak.h + "px"   // it grows upward when it asks
  }

  function dispose() {
    if (!o) return
    scene.remove(o.world)
    o.world.traverse((n: THREE.Object3D) => { const m = n as THREE.Mesh; m.geometry?.dispose(); ([] as THREE.Material[]).concat((m.material as THREE.Material) || []).forEach((mm) => { (mm as THREE.MeshBasicMaterial).map?.dispose(); mm.dispose() }) })
  }

  function build() {
    dispose()
    L = layout(hero); G = buildCurves(L)
    renderer.setSize(L.W, L.H, false)
    camera.aspect = L.W / L.H; dist = L.H / 2 / Math.tan(THREE.MathUtils.degToRad(15)); camera.updateProjectionMatrix()
    center.set(L.W / 2, -L.H / 2, 0); key.position.set(L.W * 0.2, 200, dist)
    placeCards()
    o = { world: new THREE.Group() }; scene.add(o.world)
    o.ink = inkTube(G.curve, 3.4, 700, C.leaf, { pressure: true }); o.world.add(o.ink)
    o.token = new THREE.Mesh(new THREE.SphereGeometry(6.5, 24, 16), new THREE.MeshStandardMaterial({ color: 0xdff5d2, emissive: C.leaf, emissiveIntensity: 0.9 })); o.world.add(o.token)
    o.pen = makePen(); o.world.add(o.pen)
    const n = L.narrow ? 700 : 2400, base: { p: THREE.Vector3; u: number; off: THREE.Vector3; ph: number; s: number }[] = []
    for (let i = 0; i < n; i++) {
      const u = Math.random(), r = 6 + Math.pow(Math.random(), 1.7) * 44, a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1)
      base.push({ p: G.curve.getPointAt(u), u, off: new THREE.Vector3(r * Math.sin(b) * Math.cos(a), r * Math.sin(b) * Math.sin(a), r * Math.cos(b)), ph: Math.random() * 6.28, s: 0.45 + Math.random() * 0.55 })
    }
    const dg = new THREE.BufferGeometry(); dg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); dg.setAttribute("color", new THREE.BufferAttribute(new Float32Array(n * 3), 3))
    o.dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 7, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); o.base = base; o.world.add(o.dust)
    if (!L.narrow && G.branch) {
      o.branch = inkTube(G.branch, 2, 80, C.rust, { basic: true, opacity: 0.8 }); o.world.add(o.branch)
      o.ghost = new THREE.Mesh(new THREE.SphereGeometry(5.5, 20, 14), new THREE.MeshStandardMaterial({ color: 0xffd9cc, emissive: C.rust, emissiveIntensity: 0.8 })); o.world.add(o.ghost)
      // next/font renames the families, so read the names the page really uses
      const fonts = {
        mono: getComputedStyle(cards.run.querySelector("b") as Element).fontFamily,
        text: getComputedStyle(cards.run.querySelector("[data-text]") as Element).fontFamily,
      }
      o.chips = (["run", "never", "ask"] as const).map((k, i) => {
        const t = target[k], face = new THREE.MeshBasicMaterial({ map: chipTexture(k, texts[k], t.w, t.h, fonts), transparent: true })
        const side = new THREE.MeshStandardMaterial({ color: new THREE.Color(CSS[k]), emissive: new THREE.Color(CSS[k]), emissiveIntensity: 0.35, transparent: true })
        const m = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, 8), [side, side, side, side, face, side])
        m.userData = { k, i, home: new THREE.Vector3(t.x + t.w / 2, -(t.y + t.h / 2), 0) }; o.world.add(m); return m
      })
    }
    o.seal = new THREE.Group()
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(26, 28, 8, 48), new THREE.MeshStandardMaterial({ color: C.fern, roughness: 0.45, metalness: 0.15 })); coin.rotation.x = Math.PI / 2
    const face = new THREE.Mesh(new THREE.CircleGeometry(26, 48), new THREE.MeshStandardMaterial({ map: sealTexture(), roughness: 0.5 })); face.position.z = 4.1
    o.seal.add(coin, face); o.world.add(o.seal)
    o.ripple = new THREE.Mesh(new THREE.RingGeometry(26, 28.5, 64), new THREE.MeshBasicMaterial({ color: C.leaf, transparent: true, opacity: 0, depthWrite: false })); o.world.add(o.ripple)
    // where the page's signature thread starts: the end of this line
    const last = L.pts[L.pts.length - 1]
    if (start) { start.style.left = last[0] + "px"; start.style.top = last[1] + "px" }
    dispatchEvent(new Event(HERO_LAYOUT_EVENT))   // the page thread rebuilds from this point
  }

  const clock: { t0: number | null; signAt: number | null; holdStart: number | null } = { t0: null, signAt: null, holdStart: null }
  const story = (now: number) => {
    if (clock.t0 === null) return 0
    if (REDUCE) return 99
    const real = (now - clock.t0) / 1000
    if (L.narrow) return real
    if (clock.signAt === null && real > TL.waitEnd + TL.autoAfter) clock.signAt = clock.t0 + (TL.waitEnd + TL.autoAfter) * 1000
    if (clock.signAt === null) return Math.min(real, TL.waitEnd)
    return TL.waitEnd + (now - clock.signAt) / 1000
  }
  const holdOn = () => { clock.holdStart = performance.now(); holdBtn.dataset.holding = "1" }
  const holdOff = () => { clock.holdStart = null; delete holdBtn.dataset.holding }
  const onDown = (e: PointerEvent) => { e.preventDefault(); holdOn() }
  const onKey = (e: KeyboardEvent) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); holdOn() } }
  holdBtn.addEventListener("pointerdown", onDown)
  ;["pointerup", "pointerleave", "pointercancel", "keyup"].forEach((ev) => holdBtn.addEventListener(ev, holdOff))
  holdBtn.addEventListener("keydown", onKey)

  build()
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && clock.t0 === null) clock.t0 = performance.now() }, { threshold: 0.35 })
  let visible = false
  io.observe(hero)
  // start at once when the hero is already on screen: the observer's first report can come late
  { const r = hero.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight * 0.65) { visible = true; clock.t0 = performance.now() } }
  let rt: ReturnType<typeof setTimeout> | undefined
  const onResize = () => { clearTimeout(rt); rt = setTimeout(build, 150) }
  addEventListener("resize", onResize)

  const tmp = new THREE.Vector3(), cLeaf = new THREE.Color(C.leaf)
  const proj = (v: THREE.Vector3) => { const p = v.clone().project(camera); return [((p.x + 1) / 2) * L.W, ((1 - p.y) / 2) * L.H] }
  let raf = 0, told = false
  // the fork moment depends only on the curve: compute it once per frame cheaply
  const forkTime = () => { let kn = 0; while (kn < 1 && ease(kn) * G.U.ask < G.U.never) kn += 0.01; return lerp(TL.token[0], TL.token[1], kn) }

  function frame(now: number) {
    raf = requestAnimationFrame(frame)
    if (!visible && clock.t0 !== null) return
    if (clock.holdStart !== null && now - clock.holdStart > 750) { holdOff(); if (clock.signAt === null) clock.signAt = now }
    const t = story(now), U = G.U
    const signedT = clock.signAt === null && !REDUCE ? -1 : t - TL.waitEnd
    mouse.x += (mouse.tx - mouse.x) * 0.06; mouse.y += (mouse.ty - mouse.y) * 0.06
    const par = REDUCE ? 0 : 1
    camera.position.set(center.x + mouse.x * 30 * par, center.y - mouse.y * 18 * par, dist); camera.lookAt(center); camera.updateMatrixWorld()

    let ink: number, token = -1, penAt: number, waiting = false, signing = false, signed = false
    if (L.narrow) { ink = ease(seg(t, 0.2, 2.2)); penAt = ink; signed = t > 2.3 }
    else {
      const g = signedT < 0 ? 0 : ease(seg(signedT, 0, TL.sign))
      ink = signedT < 0 ? ease(seg(t, ...TL.draw)) * U.ask : U.ask + g * (1 - U.ask)
      if (t >= TL.token[0]) token = signedT < 0 ? ease(seg(t, ...TL.token)) * U.ask : Math.max(U.ask, ink - 0.035)
      waiting = signedT < 0 && t >= TL.token[1] - 0.2
      signing = signedT >= 0 && signedT < TL.sign; signed = signedT >= TL.sign
      penAt = signedT < 0 ? U.ask : ink
    }
    const tFork = L.narrow ? 99 : forkTime(), ghost = ease(seg(t, tFork, tFork + 0.8)), refused = t >= tFork + 0.8

    showRange(o.ink, 0, ink)
    o.token.visible = token >= 0
    if (token >= 0) { G.curve.getPointAt(clamp(token), o.token.position); glow.position.copy(o.token.position).add(tmp.set(0, 0, 30)); glow.intensity = 2.2 } else glow.intensity = 0
    // on a phone the pen leaves once the line is drawn; on a wide screen it is handed to the page thread
    o.pen.visible = L.narrow ? t < 2.5 : t >= TL.token[1] - 0.4 && !told
    G.curve.getPointAt(clamp(penAt), o.pen.position)
    if (waiting) o.pen.position.y += PEN.hover(now)

    const pos = o.dust.geometry.attributes.position, col = o.dust.geometry.attributes.color, settle = signed ? 1.1 : ink
    for (let i = 0; i < o.base.length; i++) {
      const b = o.base[i]; tmp.copy(b.p)   // 2400 arc-length lookups per frame were the main cost
      const c = clamp((settle - b.u) / 0.05), free = 1 - c, d = REDUCE ? 0 : free
      pos.setXYZ(i, tmp.x + b.off.x * free + Math.sin(now * 0.0011 + b.ph) * 4 * d, tmp.y + b.off.y * free + Math.cos(now * 0.0013 + b.ph) * 4 * d, tmp.z + b.off.z * free)
      const a = c >= 1 ? 0 : b.u > settle ? 0.5 * b.s : 0.85
      col.setXYZ(i, cLeaf.r * a, cLeaf.g * a, cLeaf.b * a)
    }
    pos.needsUpdate = col.needsUpdate = true

    if (!L.narrow && G.branch) {
      showRange(o.branch, 0, ghost)
      o.ghost.visible = t >= tFork && !refused; G.branch.getPointAt(ghost, o.ghost.position)
      const stop: Record<string, number> = { run: U.run, never: U.never, ask: U.ask }
      o.chips.forEach((m: THREE.Mesh) => {
        const { k, i, home } = m.userData, a = TL.chips + i * 0.4, ride = ease(seg(t, a, a + 1.5)), out = easeOut(seg(t, a + 1.5, a + 2.1))
        G.curve.getPointAt(clamp(ride * stop[k]), tmp)
        if (k === "never" && ride >= 1) tmp.copy((G.branch as THREE.CatmullRomCurve3).getPointAt(1))
        m.position.copy(tmp).lerp(home, clamp(out, 0, 1.08)); m.position.z += 40 * (1 - clamp(out))
        m.rotation.set(-0.15 * (1 - clamp(out)), 0.4 * (1 - clamp(out)), 0)
        const hand = ease(seg(t, a + 2.0, a + 2.5))                 // cross-fade to the real text, same clock
        ;(m.material as THREE.Material[]).forEach((mm) => { mm.opacity = 1 - hand })
        m.visible = t >= a && hand < 1
        // the card is HTML: move it with the camera so chip and card stay in one place while the view sways
        const [px, py] = proj(home), c = target[k]
        cards[k].style.transform = `translate3d(${(px - c.x - c.w / 2).toFixed(2)}px, ${(py - c.y - c.h / 2).toFixed(2)}px, 0)`
        cards[k].style.opacity = hand.toFixed(3)
        setData(cards[k], "on", hand > 0 ? "1" : "")
      })
    } else Object.values(cards).forEach((c) => setData(c, "on", ""))
    setData(cards.never, "refused", refused ? "1" : "")
    setData(cards.ask, "waiting", waiting ? "1" : "")
    setData(cards.ask, "passed", signing || signed ? "1" : "")
    setData(holdBtn, "on", waiting && !REDUCE && !L.narrow ? "1" : "")

    const E = G.curve.getPointAt(1), drop = signed ? ease(seg(signedT - TL.sign, TL.seal[0], TL.seal[1])) : 0
    o.seal.visible = drop > 0
    o.seal.position.set(E.x, E.y, E.z + 300 * (1 - drop) + 6); o.seal.rotation.set(0.5 * (1 - drop), -0.4 * (1 - drop), 0.8 * (1 - drop))
    const rp = signed ? seg(signedT - TL.sign, TL.seal[1], TL.seal[1] + 0.9) : 0
    o.ripple.position.set(E.x, E.y, E.z + 2); o.ripple.scale.setScalar(1 + rp * 1.8); o.ripple.material.opacity = rp > 0 && rp < 1 ? 0.7 * (1 - rp) : 0
    const [ex, ey] = proj(E)
    signedEl.style.left = ex + "px"; signedEl.style.top = ey + "px"
    setData(signedEl, "on", signed ? "1" : "")
    setData(signedEl, "receipt", signed && signedT - TL.sign > 1.4 ? "1" : "")
    // hand the pen to the page thread the moment the signature is complete: it flies round the seal as the
    // seal drops, instead of lifting into the site's menu bar (on a phone: once the line is drawn)
    if (!told && (REDUCE || (L.narrow ? t > 2.3 : signed))) {
      told = true
      // where the pen is on screen, in hero pixels: the page thread's pen takes over from exactly there
      const [qx, qy] = proj(o.pen.position)
      const hand = { x: qx, y: qy, w: L.W }
      Object.assign(window, { __sgHeroSigned: true, __sgHeroPen: hand })
      dispatchEvent(new CustomEvent(HERO_SIGNED_EVENT, { detail: hand }))
    }
    renderer.render(scene, camera)
  }
  raf = requestAnimationFrame(frame)

  return {
    rebuild(next) { texts = next; requestAnimationFrame(build) },
    replay() { clock.t0 = performance.now(); clock.signAt = null; holdOff() },
    destroy() {
      cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", onResize)
      hero.removeEventListener("pointermove", onMove); hero.removeEventListener("pointerleave", onLeave)
      dispose(); renderer.dispose()
    },
  }
}
