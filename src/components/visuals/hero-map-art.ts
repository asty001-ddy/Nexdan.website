// The home hero map's artwork: the brand poster's map collage and the light points traced on it.
//
// The picture is docs/brand-reference/hero-map-source.jpg, cropped from the partner's poster
// (hero-map-poster.jpg, a phone screenshot) to the map and its glow. To use a sharper copy, replace
// that one file with the same crop (same framing, any resolution: the overlay below is in frame
// units, so only the aspect ratio must stay 1188:955); the build makes the WebP/AVIF sizes from it
// and never upscales. Everything here is measured on the 1188 × 955 crop.

export const FRAME = { w: 1188, h: 955 } as const;
type P = [number, number];

/** The glowing outline, in two runs because the poster crops the map at its west and east edges:
 *  north and east coast (west edge to east edge), then south and west coast (east edge back). */
export const OUTLINE: P[][] = [
  [[0, 153], [70, 167], [127, 123], [100, 63], [220, 30], [327, 63], [400, 100], [467, 147], [530, 190], [567, 212],
    [608, 190], [655, 197], [688, 213], [735, 243], [768, 247], [808, 253], [848, 313], [895, 370], [941, 413],
    [981, 446], [1015, 495], [1068, 535], [1088, 575], [1101, 635], [1121, 668], [1155, 702], [1188, 735]],
  [[1188, 848], [1088, 888], [955, 902], [888, 902], [788, 928], [708, 902], [655, 895], [568, 888], [528, 862],
    [500, 905], [467, 882], [433, 848], [400, 808], [380, 775], [347, 715], [313, 682], [280, 655], [253, 622],
    [240, 578], [227, 555], [200, 495], [167, 462], [133, 477], [120, 433], [60, 380], [0, 320]],
];

/** The poster's glowing nodes. `city` ties a node to a chip (it lights up while that chip shows). */
export const NODES: { x: number; y: number; city?: string; big?: boolean }[] = [
  { x: 711, y: 481, city: 'riyadh', big: true },
  { x: 327, y: 63, city: 'tabuk' },
  { x: 353, y: 213 },
  { x: 567, y: 212, city: 'qassim' },
  { x: 895, y: 370 },
  { x: 981, y: 446, city: 'dammam' },
  { x: 1088, y: 575 },
  { x: 60, y: 380 },
  { x: 167, y: 462, city: 'madinah' },
  { x: 280, y: 655, city: 'jeddah' },
  { x: 615, y: 615 },
  { x: 838, y: 758, city: 'abha' },
  { x: 500, y: 905 },
  { x: 788, y: 928 },
];

/** Three of the poster's thin gold arcs (quadratic: from, control, to), lit in this order:
 *  north to Riyadh, Riyadh to the west, then on to the south-west highlands. */
export const PULSES: [P, P, P][] = [
  [[567, 212], [700, 345], [711, 481]],
  [[711, 481], [647, 536], [615, 615]],
  [[615, 615], [783, 637], [838, 758]],
];

/** Landmarks the chips must never cover (x1, y1, x2, y2), for the record and the layout checks. */
export const KEEP_CLEAR = {
  kaaba: [570, 695, 700, 800],
  prophetsMosque: [247, 400, 600, 655],
} as const;

/** A smooth path through points (Catmull-Rom as cubic Béziers). */
export function smooth(pts: P[]): string {
  const f = (n: number) => Math.round(n * 10) / 10;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

export const quad = ([a, c, b]: [P, P, P]) => `M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`;

/** The soft mask that cuts the map out of the poster: the outline grown by its glow and feathered,
 *  plus Jeddah's corniche, tower and fountain, which spill past the outline on the poster by
 *  design. The poster's own text (a heading at the top right, letters at the east edge) and the
 *  frame's edges fade to nothing, so the picture melts into the hero's navy with no rectangle. */
export function maskSvg(): string {
  const { w, h } = FRAME;
  const land = OUTLINE[0].concat(OUTLINE[1]).map(([x, y]) => `${x} ${y}`).join(' ');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">`
    + `<defs><filter id="b" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="15"/></filter>`
    + `<filter id="c"><feGaussianBlur stdDeviation="10"/></filter>`
    + `<radialGradient id="j" cx="0.5" cy="0.45" r="0.5"><stop offset="0.45" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`
    + `<linearGradient id="x"><stop offset="0" stop-color="#000"/><stop offset="0.045" stop-color="#fff"/><stop offset="0.93" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>`
    + `<linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="0.03" stop-color="#fff"/><stop offset="0.95" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>`
    + `<mask id="mx"><rect width="${w}" height="${h}" fill="url(#x)"/></mask>`
    + `<mask id="my"><rect width="${w}" height="${h}" fill="url(#y)"/>`
    + `<g fill="#000" filter="url(#c)"><rect x="540" y="50" width="660" height="100"/><rect x="1142" y="480" width="60" height="180"/></g></mask></defs>`
    + `<g mask="url(#mx)"><g mask="url(#my)"><g filter="url(#b)" fill="#fff">`
    + `<polygon points="${land}" stroke="#fff" stroke-width="44" stroke-linejoin="round"/>`
    + `<ellipse cx="105" cy="610" rx="190" ry="250" fill="url(#j)"/>`
    + `</g></g></g></svg>`;
}
