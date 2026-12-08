"use client"

// The signature thread (Round 120I): it starts where the hero's line ends, runs down the page as the
// reader scrolls, touches every section that carries data-node="l|r", crosses the page only in the empty
// top padding of the next section (never over text), and ends under the last Download button, where the
// seal appears. Decoration only: aria-hidden, nothing depends on it, hidden on narrow screens.
import { useEffect, useRef } from "react"

const NS = "http://www.w3.org/2000/svg"

type Node = { el: HTMLElement; x: number; y: number; top: number; len: number; dot: SVGCircleElement }

export function SignatureThread() {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    const page = svg?.parentElement
    if (!svg || !page) return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    let state: { ink: SVGPathElement; glow: SVGPathElement; tip: SVGCircleElement; len: number; nodes: Node[]; final: HTMLElement | null; lenAtY: (y: number) => number } | null = null

    const build = () => {
      const W = page.clientWidth, H = page.scrollHeight
      if (W < 900) { svg.innerHTML = ""; state = null; return }
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.height = `${H}px`
      const pr = page.getBoundingClientRect()
      const rel = (el: Element) => { const r = el.getBoundingClientRect(); return { x: r.left - pr.left, y: r.top - pr.top, w: r.width, h: r.height } }
      const col = Math.min(1120, W), cx = (W - col) / 2
      const L = Math.max(14, cx - 8), R = Math.min(W - 14, cx + col + 8)
      const startEl = page.querySelector("[data-thread-start]"), hero = page.querySelector("#hero")
      const els = [...page.querySelectorAll<HTMLElement>("[data-node]")]
      const endEl = page.querySelector("#final-dl")
      if (!hero || !els.length || !endEl) return
      const hr = rel(hero), s = startEl ? rel(startEl) : null
      const sx = s && s.x > 0 ? s.x : R, sy = s && s.y > 0 ? s.y + 34 : hr.y + hr.h - 40
      const nodes = els.map((el) => { const r = rel(el); return { el, x: el.dataset.node === "l" ? L : R, y: r.y + 84, top: r.y } })
      const end = rel(endEl)
      let d = `M ${sx} ${sy}`
      const first = nodes[0]
      d += ` C ${sx} ${sy + 80}, ${first.x} ${first.y - 120}, ${first.x} ${first.y}`
      const wave = (x0: number, y0: number, y1: number, amp: number) => {
        let out = "", yy = y0, k = 0
        while (yy + 90 < y1) { const ny = Math.min(y1, yy + 70 + (k % 3) * 18); const a = amp * (k % 2 ? 1 : -1) * (0.6 + 0.4 * Math.sin(k * 1.7)); out += ` Q ${x0 + a} ${(yy + ny) / 2}, ${x0} ${ny}`; yy = ny; k++ }
        return out
      }
      nodes.forEach((n, i) => {
        const next = nodes[i + 1]
        const stopY = next ? next.top + 6 : end.y - 60
        d += wave(n.x, n.y, stopY, 7) + ` L ${n.x} ${stopY}`
        if (next) {
          if (next.x !== n.x) { const span = next.y - stopY; d += ` C ${n.x} ${stopY + span * 0.9}, ${next.x} ${next.y - span * 1.1}, ${next.x} ${next.y}` }
          else d += ` L ${next.x} ${next.y}`
        }
      })
      const last = nodes[nodes.length - 1], ex = end.x + end.w / 2, ey = end.y + end.h + 14
      d += ` C ${last.x} ${ey - 60}, ${end.x - 40} ${ey + 30}, ${end.x - 12} ${ey}`
      d += ` Q ${end.x + end.w * 0.25} ${ey - 12}, ${ex} ${ey + 4} Q ${end.x + end.w * 0.75} ${ey + 16}, ${end.x + end.w + 10} ${ey - 2}`
      svg.innerHTML = ""
      const mk = (cls: string) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); p.setAttribute("class", cls); svg.appendChild(p); return p }
      mk("ghost"); const glow = mk("glow"), ink = mk("ink")
      const tip = document.createElementNS(NS, "circle"); tip.setAttribute("r", "4.5"); tip.setAttribute("class", "tip"); svg.appendChild(tip)
      const len = ink.getTotalLength()
      const look: [number, number][] = []
      for (let l = 0; l <= len; l += 6) { const p = ink.getPointAtLength(l); look.push([p.y, l]) }
      const lenAtY = (yy: number) => { let best = 0; for (const [py, l] of look) if (py <= yy) best = Math.max(best, l); return best }
      const built: Node[] = nodes.map((n) => {
        const dot = document.createElementNS(NS, "circle"); dot.setAttribute("cx", String(n.x)); dot.setAttribute("cy", String(n.y)); dot.setAttribute("r", "6"); dot.setAttribute("class", "node"); svg.appendChild(dot)
        return { ...n, len: lenAtY(n.y + 1), dot }
      })
      state = { ink, glow, tip, len, nodes: built, final: page.querySelector(".sg-final"), lenAtY }
      onScroll()
    }

    const onScroll = () => {
      if (!state) return
      const s = state
      const left = document.documentElement.scrollHeight - (scrollY + innerHeight)
      const y = scrollY + innerHeight * 0.72 - (page.getBoundingClientRect().top + scrollY) + Math.max(0, 320 - left) * 1.6
      const drawn = reduce || left <= 2 ? s.len : Math.min(s.len, s.lenAtY(y))
      const dash = `${drawn} ${s.len + 10}`
      s.ink.style.strokeDasharray = dash; s.glow.style.strokeDasharray = dash
      const p = s.ink.getPointAtLength(Math.max(0, drawn)); s.tip.setAttribute("cx", String(p.x)); s.tip.setAttribute("cy", String(p.y))
      s.tip.style.opacity = drawn > 2 && drawn < s.len - 2 ? "1" : "0"
      s.nodes.forEach((n) => n.dot.classList.toggle("on", drawn >= n.len - 2))
      if (s.final) s.final.dataset.sealed = drawn >= s.len - 4 ? "1" : ""
    }

    let rt: ReturnType<typeof setTimeout> | undefined
    const later = () => { clearTimeout(rt); rt = setTimeout(build, 200) }
    const ro = new ResizeObserver(later)
    ro.observe(page)
    ;(document.fonts?.ready ?? Promise.resolve()).then(() => setTimeout(build, 60))
    addEventListener("scroll", onScroll, { passive: true })
    return () => { ro.disconnect(); clearTimeout(rt); removeEventListener("scroll", onScroll) }
  }, [])

  return <svg ref={ref} className="sg-thread" aria-hidden="true" />
}
