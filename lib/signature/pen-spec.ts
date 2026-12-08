// One pen for the whole home page (Round 120L). The hero draws it in 3D (three.js) and the page thread
// draws it in SVG; both read their size, colours, tilt and motion from here, so the two are the same pen.
// No three.js import: the page thread uses this file too.

export const PEN = {
  // lengths in CSS pixels, measured up the pen's axis from the tip of the nib
  nib: { len: 14, r: 4.2 },
  body: { from: 14, to: 92, r: 4.2 },
  band: { from: 20, to: 28, r: 4.5 },
  // colours: body, the Delentia leaf band, a steel nib
  color: { body: 0xe4eedd, band: 0x80c961, nib: 0xc9d6c2 },
  // the 3D tilt of the hero pen (radians, three.js Euler XYZ): leans right and towards the viewer
  tilt: { x: 0.45, z: -0.55 },
  // waiting for a signature: the pen hovers this many px above the paper, breathing
  hover: (now: number) => 10 + 5 * Math.sin(now * 0.005),
  // after the page's last stroke the pen lifts up and a little to the left (to the right would leave the
  // screen on a window narrower than the content column), over this many seconds. The hero pen does not
  // lift: it is handed to the page thread the moment its signature is complete
  lift: { up: 70, left: 10, seconds: 0.6 },
} as const

// What the 3D tilt looks like from the front: the axis leans `angle` degrees right of vertical and looks
// `axis` times as long (it points partly at the viewer), and the top cap shows as an ellipse `cap` times
// as tall as it is wide. Computed from tilt so the SVG pen cannot drift from the 3D one.
export const PEN_2D = (() => {
  const { x, z } = PEN.tilt
  // R = Rx(x) * Rz(z) applied to the axis (0, 1, 0)
  const ax = -Math.sin(z), ay0 = Math.cos(z)
  const ay = ay0 * Math.cos(x), az = ay0 * Math.sin(x)
  return { angle: (Math.atan2(ax, ay) * 180) / Math.PI, axis: Math.hypot(ax, ay), cap: Math.abs(az) }
})()

// How far right of the nib the pen reaches on screen when it leans right (for keeping it on screen).
export const PEN_REACH = Math.sin((PEN_2D.angle * Math.PI) / 180) * PEN.body.to * PEN_2D.axis + PEN.body.r + 4

// The SVG pen, drawn pointing up from its nib at (0,0) in its own frame: the caller rotates it by
// PEN_2D.angle (or its mirror) and places it. Gradients light it from the upper left, like the hero's key
// light, so a flat drawing reads as the same round, lit pen.
export function penSvg(idp: string) {
  const hex = (n: number) => "#" + n.toString(16).padStart(6, "0")
  const { nib, body, band } = PEN
  const s = PEN_2D.axis
  const y = (v: number) => (-v * s).toFixed(2)
  const capRy = (body.r * PEN_2D.cap).toFixed(2)
  const grad = (id: string, stops: [number, string][], r: number) =>
    `<linearGradient id="${idp}-${id}" gradientUnits="userSpaceOnUse" x1="${-r}" y1="0" x2="${r}" y2="0">${stops
      .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`
  return [
    "<defs>",
    grad("body", [[0, "#a9b3a3"], [0.3, "#e3ebde"], [0.62, "#d2dccc"], [1, "#8f9a8b"]], body.r),
    grad("band", [[0, "#4c8636"], [0.3, "#93d47a"], [0.62, hex(PEN.color.band)], [1, "#3d6e2b"]], band.r),
    // metalness 0.8 in the hero makes the steel read dark with one bright streak
    grad("nib", [[0, "#3f463d"], [0.35, "#a3ad9f"], [0.55, "#6d766a"], [1, "#353b33"]], nib.r),
    "</defs>",
    `<ellipse class="shade" cx="3" cy="1.5" rx="6" ry="1.8"/>`,
    `<g class="tilt">`,
    `<path d="M0 0 L${-nib.r} ${y(nib.len)} L${nib.r} ${y(nib.len)} Z" fill="url(#${idp}-nib)"/>`,
    `<rect x="${-body.r}" y="${y(body.to)}" width="${body.r * 2}" height="${((body.to - body.from) * s).toFixed(2)}" fill="url(#${idp}-body)"/>`,
    `<ellipse cx="0" cy="${y(body.to)}" rx="${body.r}" ry="${capRy}" fill="#9ea89a"/>`,
    `<rect x="${-band.r}" y="${y(band.to)}" width="${band.r * 2}" height="${((band.to - band.from) * s).toFixed(2)}" rx="0.8" fill="url(#${idp}-band)"/>`,
    `</g>`,
  ].join("")
}
