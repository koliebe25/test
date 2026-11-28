// Animated SVG backdrops. Every moving part rests in place in the plain markup,
// so the scene still looks finished when motion is reduced.

function rand(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const FALL = `
@keyframes fall { from { transform: translateY(0); } to { transform: translateY(1000px); } }
@keyframes sway { from { transform: translateX(-14px); } to { transform: translateX(14px); } }
.sway { animation: sway 9s ease-in-out infinite alternate; }
.far { animation: fall 60s linear infinite; }
.mid { animation: fall 40s linear infinite; }
.near { animation: fall 26s linear infinite; }
`

// The same items twice, one screen apart, so the fall loops without a seam.
function loop(name: string, items: string): string {
  return `<g class="${name}"><g class="sway">${items}<g transform="translate(0 -1000)">${items}</g></g></g>`
}

function flakes(name: string, count: number, rMin: number, rMax: number, seed: number): string {
  const r = rand(seed)
  let dots = ''
  for (let i = 0; i < count; i++) {
    const size = (rMin + r() * (rMax - rMin)).toFixed(1)
    dots += `<circle cx="${Math.round(r() * 1600)}" cy="${Math.round(r() * 1000)}" r="${size}"/>`
  }
  return loop(name, dots)
}

const SKY = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" class="sky0"/><stop offset="1" class="sky1"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#sky)"/>`

const HILLS = `<path class="hill2" d="M0 880 C 260 820 520 860 800 830 C 1080 800 1340 850 1600 820 L1600 1000 L0 1000 Z"/>
<path class="hill1" d="M0 940 C 300 900 600 930 900 905 C 1200 880 1420 920 1600 900 L1600 1000 L0 1000 Z"/>`

function open(style: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><style>${style}</style>`
}

/* snowfall */

export const SNOWFALL =
  open(`
.sky0 { stop-color: #c9dbec; } .sky1 { stop-color: #eef4fa; }
.hill1 { fill: #f7fbff; } .hill2 { fill: #e3edf7; }
.snow { fill: #ffffff; }
.far { opacity: 0.55; } .mid { opacity: 0.75; } .near { opacity: 0.95; }
${FALL}
@media (prefers-color-scheme: dark) {
  .sky0 { stop-color: #070d18; } .sky1 { stop-color: #18284a; }
  .hill1 { fill: #2a3a58; } .hill2 { fill: #1e2c47; }
  .snow { fill: #e9f1fb; }
}`) +
  SKY +
  HILLS +
  `<g class="snow">${flakes('far', 240, 1.2, 2.2, 7)}${flakes('mid', 150, 2.2, 3.6, 31)}${flakes('near', 80, 3.6, 5.6, 97)}</g></svg>`

/* christmas */

function stars(): string {
  const r = rand(5)
  let out = ''
  for (let i = 0; i < 60; i++) {
    out += `<circle cx="${Math.round(r() * 1600)}" cy="${Math.round(r() * 420)}" r="${(0.8 + r() * 1.4).toFixed(1)}"/>`
  }
  return out
}

function lights(): string {
  const colors = ['red', 'gold', 'green', 'blue']
  let wire = 'M0 40'
  let bulbs = ''
  const width = 400
  for (let s = 0; s < 4; s++) {
    const x0 = s * width
    wire += ` Q ${x0 + width / 2} 130 ${x0 + width} 40`
    for (let k = 1; k < 8; k++) {
      const t = k / 8
      const y = 40 + 2 * t * (1 - t) * 90
      const n = s * 7 + k
      bulbs += `<circle class="bulb ${colors[n % 4]} b${2 + (n % 4)}" cx="${(x0 + width * t).toFixed(0)}" cy="${(y + 9).toFixed(0)}" r="6"/>`
    }
  }
  return `<path class="wire" d="${wire}"/>${bulbs}`
}

const TREE =
  '<path class="tree" d="M100 20 L150 110 H125 L175 200 H140 L195 300 H5 L60 200 H25 L75 110 H50 Z"/>' +
  '<rect class="trunk" x="88" y="300" width="24" height="34"/>' +
  '<path class="gold" d="M100 2 L105 15 L119 15 L108 23 L112 36 L100 28 L88 36 L92 23 L81 15 L95 15 Z"/>' +
  '<circle class="red" cx="85" cy="140" r="6"/><circle class="gold" cx="125" cy="180" r="6"/>' +
  '<circle class="blue" cx="70" cy="240" r="6"/><circle class="red" cx="140" cy="265" r="6"/>' +
  '<circle class="gold" cx="100" cy="85" r="5"/>'

// A box sitting on y = 334, with a ribbon cross and a bow.
function gift(x: number, w: number, h: number, box: string, ribbon: string): string {
  const y = 334 - h
  const cx = x + w / 2
  return (
    `<rect class="${box}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>` +
    `<rect class="${box} lid" x="${x - 3}" y="${y}" width="${w + 6}" height="${Math.round(h * 0.22)}" rx="2"/>` +
    `<rect class="${ribbon}" x="${cx - 4}" y="${y}" width="8" height="${h}"/>` +
    `<rect class="${ribbon}" x="${x - 3}" y="${y + Math.round(h * 0.22)}" width="${w + 6}" height="6"/>` +
    `<path class="${ribbon}" d="M${cx} ${y} C ${cx - 16} ${y - 16} ${cx - 22} ${y + 2} ${cx} ${y} C ${cx + 22} ${y + 2} ${cx + 16} ${y - 16} ${cx} ${y} Z"/>`
  )
}

const CORNER_LEFT = `${TREE}${gift(200, 52, 44, 'boxred', 'gold')}${gift(258, 36, 30, 'boxgreen', 'red')}${gift(226, 30, 24, 'boxgold', 'boxgreen')}`
const CORNER_RIGHT = `${gift(8, 36, 30, 'boxgold', 'red')}${gift(48, 52, 44, 'boxgreen', 'gold')}${gift(20, 30, 22, 'boxred', 'gold')}<g transform="translate(100 0)">${TREE}</g>`

// Santa's sleigh and two reindeer, flying to the right. About 300 by 80.
const REINDEER = (x: number): string =>
  `<g transform="translate(${x} 0)">` +
  '<ellipse cx="0" cy="30" rx="22" ry="9"/>' +
  '<path d="M16 26 L26 12 L32 14 L24 30 Z"/>' +
  '<ellipse cx="32" cy="11" rx="8" ry="5"/>' +
  '<path class="line" d="M28 7 L24 -4 M24 -4 L19 -6 M24 -4 L26 -10 M32 6 L34 -5 M34 -5 L30 -9 M34 -5 L39 -8"/>' +
  '<path class="line" d="M-14 36 L-24 46 M-8 37 L-12 50 M10 37 L20 46 M14 36 L12 50"/>' +
  '<path d="M-21 27 L-30 22 L-24 31 Z"/>' +
  '</g>'

const SLEIGH =
  '<g class="sleigh">' +
  REINDEER(230) +
  REINDEER(175) +
  '<path class="line" d="M118 40 Q 160 30 205 32 M118 40 Q 190 40 260 32"/>' +
  '<path d="M20 30 L120 30 L126 22 L132 22 L124 56 L30 56 Q 14 56 14 44 Z"/>' +
  '<path class="line" d="M8 66 L130 66 Q 144 66 144 56 M40 56 L40 66 M100 56 L100 66"/>' +
  '<circle cx="80" cy="6" r="9"/><path d="M66 30 Q 66 12 80 12 Q 94 12 94 30 Z"/>' +
  '<path d="M72 0 Q 80 -14 92 -6 L 86 2 Z"/>' +
  '<path d="M30 30 Q 30 6 52 10 Q 62 18 58 30 Z"/>' +
  '</g>'

export const CHRISTMAS =
  open(`
.sky0 { stop-color: #d8e4ec; } .sky1 { stop-color: #f4eee4; }
.starfield { fill: #ffffff; opacity: 0; }
.moon { fill: #fff6d8; opacity: 0.9; }
.hill1 { fill: #fbfaf7; } .hill2 { fill: #e6ece9; }
.tree { fill: #2f6b45; } .trunk { fill: #6b4a2f; }
.wire { fill: none; stroke: #3d4a3f; stroke-width: 2; }
.red { fill: #d23a3a; } .gold { fill: #e8b923; } .green { fill: #3fae5f; } .blue { fill: #3d7fd1; }
.boxred { fill: #b8283a; } .boxgreen { fill: #2f7d4f; } .boxgold { fill: #d9a520; }
.lid { opacity: 0.9; }
.bulb { opacity: 0.85; animation: glow ease-in-out infinite alternate; }
.b2 { animation-duration: 2s; } .b3 { animation-duration: 3s; } .b4 { animation-duration: 4s; } .b5 { animation-duration: 5s; }
@keyframes glow { from { opacity: 0.55; } to { opacity: 1; } }
.sleigh { fill: #3a4656; stroke: #3a4656; animation: fly 48s linear infinite; }
.sleigh .line { fill: none; stroke-width: 3; stroke-linecap: round; }
@keyframes fly { from { transform: translate(-400px, 300px); } to { transform: translate(1800px, 150px); } }
.snow { fill: #ffffff; }
.far { opacity: 0.6; } .mid { opacity: 0.8; } .near { opacity: 0.95; }
${FALL}
@media (prefers-color-scheme: dark) {
  .sky0 { stop-color: #050b10; } .sky1 { stop-color: #10263a; }
  .starfield { opacity: 0.7; }
  .hill1 { fill: #2b3c44; } .hill2 { fill: #1d2c34; }
  .tree { fill: #173f2a; } .trunk { fill: #3e2a1b; }
  .wire { stroke: #6a7a70; }
  .sleigh { fill: #a9b8c8; stroke: #a9b8c8; opacity: 0.85; }
  .snow { fill: #eef3f7; }
}`) +
  SKY +
  `<g class="starfield">${stars()}</g>` +
  '<circle class="moon" cx="1300" cy="230" r="70"/>' +
  `<g class="sleigh" transform="translate(1120 190)"><g transform="scale(1.6)">${SLEIGH.replace('<g class="sleigh">', '<g>')}</g></g>` +
  HILLS +
  `<svg x="0" y="560" width="1600" height="400" viewBox="0 -10 300 350" preserveAspectRatio="xMinYMax meet">${CORNER_LEFT}</svg>` +
  `<svg x="0" y="560" width="1600" height="400" viewBox="0 -10 300 350" preserveAspectRatio="xMaxYMax meet">${CORNER_RIGHT}</svg>` +
  lights() +
  `<g class="snow">${flakes('far', 160, 1.2, 2.2, 7)}${flakes('mid', 100, 2.2, 3.6, 31)}${flakes('near', 50, 3.6, 5.6, 97)}</g></svg>`

/* sakura */

const PETAL = 'M0 -7 C 6 -7 8 0 0 8 C -8 0 -6 -7 0 -7 Z'

function petals(name: string, count: number, scale: number, seed: number): string {
  const r = rand(seed)
  let out = ''
  for (let i = 0; i < count; i++) {
    const x = Math.round(r() * 1600)
    const y = Math.round(r() * 1000)
    const tone = 1 + Math.floor(r() * 3)
    const spin = 1 + Math.floor(r() * 3)
    const turn = Math.round(r() * 360)
    out += `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})"><path class="pt t${tone} sp${spin}" d="${PETAL}"/></g>`
  }
  return loop(name, out)
}

function blossoms(seed: number, points: [number, number][]): string {
  const r = rand(seed)
  let out = ''
  for (const [x, y] of points) {
    for (let k = 0; k < 4; k++) {
      const bx = Math.round(x + (r() - 0.5) * 50)
      const by = Math.round(y + (r() - 0.5) * 34)
      const flower = [0, 72, 144, 216, 288]
        .map(a => `<path class="pt t${1 + (k % 3)}" d="${PETAL}" transform="rotate(${a}) translate(0 -7)"/>`)
        .join('')
      out += `<g transform="translate(${bx} ${by}) scale(${(0.9 + r() * 0.7).toFixed(2)})">${flower}<circle class="heart" r="2.6"/></g>`
    }
  }
  return out
}

const BRANCH =
  '<path class="bark" d="M-20 30 C 80 50 160 40 260 90 C 320 120 380 120 460 110" stroke-width="16"/>' +
  '<path class="bark" d="M160 52 C 200 20 240 10 300 12" stroke-width="9"/>' +
  '<path class="bark" d="M300 110 C 330 160 350 190 340 240" stroke-width="8"/>' +
  '<path class="bark" d="M80 44 C 100 90 90 130 120 170" stroke-width="7"/>' +
  blossoms(11, [[300, 12], [240, 20], [460, 110], [400, 116], [340, 240], [335, 180], [120, 170], [100, 110], [200, 64], [40, 36]])

export const SAKURA =
  open(`
.sky0 { stop-color: #f6dbe4; } .sky1 { stop-color: #fbf1ea; }
.hill1 { fill: #f7e3ea; } .hill2 { fill: #efd3dd; }
.bark { fill: none; stroke: #5a3b36; stroke-linecap: round; }
.t1 { fill: #f8b9cb; } .t2 { fill: #f4a3bb; } .t3 { fill: #fcd3de; }
.heart { fill: #d9577a; }
.far { opacity: 0.55; } .mid { opacity: 0.75; } .near { opacity: 0.95; }
.falling .pt { transform-box: fill-box; transform-origin: center; animation: spin linear infinite; }
.sp1 { animation-duration: 6s; } .sp2 { animation-duration: 9s; } .sp3 { animation-duration: 13s; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
${FALL}
.sway { animation-duration: 7s; }
@media (prefers-color-scheme: dark) {
  .sky0 { stop-color: #140c1a; } .sky1 { stop-color: #2e1a33; }
  .hill1 { fill: #3a2340; } .hill2 { fill: #2a1830; }
  .bark { stroke: #5a3a4e; }
  .t1 { fill: #e79ab2; } .t2 { fill: #d77f9c; } .t3 { fill: #f2bccd; }
}`) +
  SKY +
  HILLS +
  `<svg x="0" y="0" width="1600" height="1000" viewBox="0 0 1500 950" preserveAspectRatio="xMinYMin meet">${BRANCH}</svg>` +
  `<svg x="0" y="0" width="1600" height="1000" viewBox="0 0 1500 950" preserveAspectRatio="xMaxYMin meet"><g transform="translate(1500 0) scale(-1 1)">${BRANCH}</g></svg>` +
  `<g class="falling">${petals('far', 50, 0.7, 3)}${petals('mid', 35, 1, 17)}${petals('near', 20, 1.4, 41)}</g></svg>`

/* summer: fireflies over a meadow at dusk */

function fireflies(count: number, seed: number): string {
  const r = rand(seed)
  let out = ''
  for (let i = 0; i < count; i++) {
    const x = Math.round(r() * 1600)
    const y = Math.round(260 + r() * 640)
    const drift = 1 + Math.floor(r() * 4)
    const beat = 1 + Math.floor(r() * 4)
    const size = (0.8 + r() * 0.8).toFixed(2)
    out +=
      `<g transform="translate(${x} ${y}) scale(${size})"><g class="d${drift}"><g class="fly g${beat}">` +
      '<circle class="halo" r="16" fill="url(#halo)"/><circle class="core" r="3"/></g></g></g>'
  }
  return out
}

function grass(seed: number): string {
  const r = rand(seed)
  let d = 'M0 1000 L0 900'
  for (let x = 0; x <= 1600; x += 14) {
    const h = 40 + r() * 90
    d += ` L${x + 5} ${Math.round(900 - h)} L${x + 10} 905`
  }
  return `<path class="grass" d="${d} L1600 1000 Z"/>`
}

export const SUMMER =
  open(`
.sky0 { stop-color: #8a7aa8; } .sky1 { stop-color: #f0b98a; }
.moon { fill: #fff3c4; opacity: 0; }
.starfield { fill: #ffffff; opacity: 0; }
.hill1 { fill: #6f8f4a; } .hill2 { fill: #8aa863; }
.grass { fill: #4e6e34; }
.core { fill: #fffbe0; } .hstop0 { stop-color: #ffd23f; stop-opacity: 1; } .hstop1 { stop-color: #ffe066; stop-opacity: 0; }
.fly { opacity: 0.8; animation: blink ease-in-out infinite alternate; }
.g1 { animation-duration: 2.4s; } .g2 { animation-duration: 3.1s; } .g3 { animation-duration: 3.8s; } .g4 { animation-duration: 4.6s; }
@keyframes blink { from { opacity: 0.15; } to { opacity: 1; } }
.d1 { animation: w1 11s ease-in-out infinite alternate; } .d2 { animation: w2 14s ease-in-out infinite alternate; }
.d3 { animation: w3 9s ease-in-out infinite alternate; } .d4 { animation: w4 17s ease-in-out infinite alternate; }
@keyframes w1 { from { transform: translate(-30px, 10px); } to { transform: translate(40px, -25px); } }
@keyframes w2 { from { transform: translate(25px, 20px); } to { transform: translate(-35px, -15px); } }
@keyframes w3 { from { transform: translate(0px, -20px); } to { transform: translate(30px, 25px); } }
@keyframes w4 { from { transform: translate(-45px, -10px); } to { transform: translate(20px, 30px); } }
@media (prefers-color-scheme: dark) {
  .sky0 { stop-color: #050d14; } .sky1 { stop-color: #13303a; }
  .moon { opacity: 0.9; } .starfield { opacity: 0.6; }
  .hill1 { fill: #0d2219; } .hill2 { fill: #12291f; }
  .grass { fill: #081a12; }
}`) +
  '<defs><radialGradient id="halo"><stop offset="0" class="hstop0"/><stop offset="1" class="hstop1"/></radialGradient></defs>' +
  SKY +
  '<path class="moon" d="M1320 150 A 70 70 0 1 0 1390 260 A 56 56 0 1 1 1320 150 Z"/>' +
  `<g class="starfield">${stars()}</g>` +
  HILLS +
  grass(23) +
  `<g>${fireflies(48, 13)}</g></svg>`

/* autumn: leaves falling from maple branches */

const LEAF =
  'M0 -12 L3 -5 L9 -8 L7 -1 L12 1 L6 4 L7 10 L1 7 L0 13 L-1 7 L-7 10 L-6 4 L-12 1 L-7 -1 L-9 -8 L-3 -5 Z'

function leaves(name: string, count: number, scale: number, seed: number): string {
  const r = rand(seed)
  let out = ''
  for (let i = 0; i < count; i++) {
    const tone = 1 + Math.floor(r() * 4)
    const spin = 1 + Math.floor(r() * 3)
    out += `<g transform="translate(${Math.round(r() * 1600)} ${Math.round(r() * 1000)}) rotate(${Math.round(r() * 360)}) scale(${scale})"><path class="pt c${tone} sp${spin}" d="${LEAF}"/></g>`
  }
  return loop(name, out)
}

function canopy(seed: number, points: [number, number][]): string {
  const r = rand(seed)
  let out = ''
  for (const [x, y] of points) {
    for (let k = 0; k < 6; k++) {
      const bx = Math.round(x + (r() - 0.5) * 60)
      const by = Math.round(y + (r() - 0.5) * 40)
      out += `<path class="c${1 + Math.floor(r() * 4)}" d="${LEAF}" transform="translate(${bx} ${by}) rotate(${Math.round(r() * 360)}) scale(${(1.1 + r() * 0.8).toFixed(2)})"/>`
    }
  }
  return out
}

const MAPLE =
  '<path class="bark" d="M-20 30 C 80 50 160 40 260 90 C 320 120 380 120 460 110" stroke-width="16"/>' +
  '<path class="bark" d="M160 52 C 200 20 240 10 300 12" stroke-width="9"/>' +
  '<path class="bark" d="M300 110 C 330 160 350 190 340 240" stroke-width="8"/>' +
  '<path class="bark" d="M80 44 C 100 90 90 130 120 170" stroke-width="7"/>' +
  canopy(19, [[300, 12], [240, 20], [460, 110], [400, 116], [340, 240], [335, 180], [120, 170], [100, 110], [200, 64], [40, 36]])

function pile(seed: number): string {
  const r = rand(seed)
  let out = ''
  for (let i = 0; i < 110; i++) {
    out += `<path class="c${1 + Math.floor(r() * 4)}" d="${LEAF}" transform="translate(${Math.round(r() * 1600)} ${Math.round(915 + r() * 85)}) rotate(${Math.round(r() * 360)}) scale(${(0.9 + r() * 0.6).toFixed(2)})"/>`
  }
  return out
}

export const AUTUMN =
  open(`
.sky0 { stop-color: #f2d3a6; } .sky1 { stop-color: #faefdc; }
.hill1 { fill: #d9b27a; } .hill2 { fill: #e6c595; }
.bark { fill: none; stroke: #4a3020; stroke-linecap: round; }
.c1 { fill: #d2552b; } .c2 { fill: #e8892f; } .c3 { fill: #c9a227; } .c4 { fill: #a63a24; }
.far { opacity: 0.6; } .mid { opacity: 0.8; } .near { opacity: 0.95; }
.falling .pt { transform-box: fill-box; transform-origin: center; animation: spin linear infinite; }
.sp1 { animation-duration: 5s; } .sp2 { animation-duration: 8s; } .sp3 { animation-duration: 12s; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
${FALL}
.far { animation-duration: 50s; } .mid { animation-duration: 34s; } .near { animation-duration: 22s; }
.sway { animation-duration: 6s; }
@media (prefers-color-scheme: dark) {
  .sky0 { stop-color: #120b08; } .sky1 { stop-color: #2e1d14; }
  .hill1 { fill: #3a2418; } .hill2 { fill: #2c1b12; }
  .bark { stroke: #6a4a36; }
  .c1 { fill: #b8492a; } .c2 { fill: #c9772c; } .c3 { fill: #a88a26; } .c4 { fill: #8c3220; }
}`) +
  SKY +
  HILLS +
  pile(29) +
  `<svg x="0" y="0" width="1600" height="1000" viewBox="0 0 1500 950" preserveAspectRatio="xMinYMin meet">${MAPLE}</svg>` +
  `<svg x="0" y="0" width="1600" height="1000" viewBox="0 0 1500 950" preserveAspectRatio="xMaxYMin meet"><g transform="translate(1500 0) scale(-1 1)">${MAPLE}</g></svg>` +
  `<g class="falling">${leaves('far', 40, 0.8, 3)}${leaves('mid', 28, 1.1, 17)}${leaves('near', 16, 1.5, 41)}</g></svg>`
