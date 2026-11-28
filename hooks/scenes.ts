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
.far { animation-duration: 26s; } .mid { animation-duration: 17s; } .near { animation-duration: 11s; }
.sway { animation: gust 3.5s ease-in-out infinite alternate; }
@keyframes gust { from { transform: translateX(-30px); } to { transform: translateX(30px); } }
@media (prefers-color-scheme: dark) {
  .sky0 { stop-color: #070d18; } .sky1 { stop-color: #18284a; }
  .hill1 { fill: #2a3a58; } .hill2 { fill: #1e2c47; }
  .snow { fill: #e9f1fb; }
}`) +
  SKY +
  HILLS +
  `<g class="snow">${flakes('far', 420, 1.2, 2.2, 7)}${flakes('mid', 260, 2.2, 3.6, 31)}${flakes('near', 140, 3.6, 5.6, 97)}</g></svg>`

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

/* rain: streaks under drifting clouds, rings spreading on the wet ground */

function streaks(name: string, count: number, len: number, seed: number): string {
  const r = rand(seed)
  let out = ''
  for (let i = 0; i < count; i++) {
    const x = Math.round(r() * 1700)
    const y = Math.round(r() * 1000)
    out += `<path d="M${x} ${y} l-${Math.round(len * 0.2)} ${len}"/>`
  }
  return `<g class="${name}">${out}<g transform="translate(0 -1000)">${out}</g></g>`
}

function ripples(seed: number): string {
  const r = rand(seed)
  let out = ''
  for (let i = 0; i < 26; i++) {
    const x = Math.round(r() * 1600)
    const y = Math.round(915 + r() * 75)
    const w = Math.round(20 + r() * 26)
    out += `<ellipse class="ring q${1 + (i % 4)}" cx="${x}" cy="${y}" rx="${w}" ry="${Math.round(w * 0.28)}"/>`
  }
  return out
}

function clouds(seed: number): string {
  const r = rand(seed)
  let out = ''
  for (let i = 0; i < 9; i++) {
    const x = Math.round(i * 190 - 60 + r() * 60)
    const y = Math.round(20 + r() * 70)
    out += `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="40" rx="150" ry="55"/><ellipse cx="90" cy="20" rx="110" ry="60"/><ellipse cx="-80" cy="30" rx="100" ry="45"/></g>`
  }
  return out
}

export const RAIN =
  open(`
.sky0 { stop-color: #8e9cab; } .sky1 { stop-color: #d5dce3; }
.cloud { fill: #6f7c8b; opacity: 0.55; animation: drift 80s ease-in-out infinite alternate; }
.cloud2 { fill: #7f8c9a; opacity: 0.5; animation: drift 110s ease-in-out infinite alternate-reverse; }
@keyframes drift { from { transform: translateX(-60px); } to { transform: translateX(60px); } }
.hill1 { fill: #7d8b84; } .hill2 { fill: #93a099; }
.ground { fill: #5f6c70; }
.rain path { stroke: #ffffff; stroke-linecap: round; fill: none; }
.rfar { stroke-width: 1; opacity: 0.25; animation: pour 2.6s linear infinite; }
.rmid { stroke-width: 1.4; opacity: 0.32; animation: pour 1.9s linear infinite; }
.rnear { stroke-width: 1.8; opacity: 0.4; animation: pour 1.3s linear infinite; }
@keyframes pour { from { transform: translate(0, 0); } to { transform: translate(-200px, 1000px); } }
.ring { fill: none; stroke: #e8eef3; stroke-width: 1.5; opacity: 0.5; transform-box: fill-box; transform-origin: center; animation: ripple 3.2s ease-out infinite; }
.q2 { animation-delay: -0.8s; } .q3 { animation-delay: -1.6s; } .q4 { animation-delay: -2.4s; }
@keyframes ripple { from { transform: scale(0.15); opacity: 0.7; } to { transform: scale(1); opacity: 0; } }
@media (prefers-color-scheme: dark) {
  .sky0 { stop-color: #0b1016; } .sky1 { stop-color: #1e2833; }
  .cloud { fill: #2a3542; } .cloud2 { fill: #222c38; }
  .hill1 { fill: #18211f; } .hill2 { fill: #1d2826; }
  .ground { fill: #121a1d; }
  .rain path { stroke: #b9c9d8; }
  .ring { stroke: #8fa3b5; }
}`) +
  SKY +
  `<g class="cloud2">${clouds(61)}</g><g class="cloud">${clouds(7)}</g>` +
  HILLS +
  '<rect class="ground" x="0" y="905" width="1600" height="95"/>' +
  ripples(37) +
  `<g class="rain">${streaks('rfar', 140, 18, 3)}${streaks('rmid', 90, 28, 17)}${streaks('rnear', 45, 40, 41)}</g></svg>`

/* new year: fireworks opening slowly over a city skyline */

function burst(x: number, y: number, radius: number, color: string, slot: number): string {
  let rays = ''
  for (let a = 0; a < 360; a += 20) {
    rays += `<g transform="rotate(${a})"><path class="trail" d="M${Math.round(radius * 0.35)} 0 H${Math.round(radius * 0.85)}"/><circle cx="${radius}" cy="0" r="3.2"/></g>`
  }
  return `<g transform="translate(${x} ${y})"><g class="burst ${color} k${slot}">${rays}<circle r="5"/></g></g>`
}

function skyline(seed: number): string {
  const r = rand(seed)
  let out = ''
  let x = 0
  while (x < 1600) {
    const w = Math.round(40 + r() * 70)
    const h = Math.round(60 + r() * 170)
    out += `<rect class="tower" x="${x}" y="${1000 - 90 - h}" width="${w}" height="${h + 90}"/>`
    for (let wy = 1000 - 90 - h + 14; wy < 960; wy += 22) {
      for (let wx = x + 8; wx < x + w - 10; wx += 16) {
        if (r() < 0.35) {
          out += `<rect class="win" x="${wx}" y="${wy}" width="6" height="9"/>`
        }
      }
    }
    x += w + Math.round(r() * 8)
  }
  return out
}

export const NEWYEAR =
  open(`
.sky0 { stop-color: #2c3566; } .sky1 { stop-color: #d98a7a; }
.starfield { fill: #ffffff; opacity: 0.35; }
.tower { fill: #262a40; } .win { fill: #ffd98a; opacity: 0.75; }
.burst { animation: open 8s ease-out infinite; transform-box: view-box; }
.trail { stroke-width: 2; stroke-linecap: round; fill: none; opacity: 0.6; }
.gold { fill: #ffd34d; stroke: #ffd34d; } .rose { fill: #ff7aa8; stroke: #ff7aa8; }
.mint { fill: #7af0c8; stroke: #7af0c8; } .sky { fill: #8ec5ff; stroke: #8ec5ff; } .violet { fill: #c59bff; stroke: #c59bff; }
.k1 { animation-delay: -1s; } .k2 { animation-delay: -2.6s; } .k3 { animation-delay: -4.1s; }
.k4 { animation-delay: -5.5s; } .k5 { animation-delay: -6.8s; } .k6 { animation-delay: -3.3s; } .k7 { animation-delay: -7.4s; }
@keyframes open {
  0% { transform: scale(0.05); opacity: 0; }
  6% { opacity: 1; }
  55% { transform: scale(1) translateY(0); opacity: 0.95; }
  100% { transform: scale(1.08) translateY(18px); opacity: 0; }
}
@media (prefers-color-scheme: dark) {
  .sky0 { stop-color: #04060f; } .sky1 { stop-color: #1b1f45; }
  .starfield { opacity: 0.75; }
  .tower { fill: #0b0d1a; } .win { fill: #ffcf6a; opacity: 0.6; }
}`) +
  SKY +
  `<g class="starfield">${stars()}</g>` +
  burst(260, 260, 90, 'gold', 1) +
  burst(560, 160, 70, 'rose', 2) +
  burst(1340, 230, 100, 'mint', 3) +
  burst(1080, 130, 65, 'sky', 4) +
  burst(820, 330, 80, 'violet', 5) +
  burst(140, 520, 60, 'rose', 6) +
  burst(1480, 500, 70, 'gold', 7) +
  skyline(71) +
  '</svg>'

/* beach: waves rolling in under a sun by day and a moon by night */

function wave(y: number, amp: number, len: number): string {
  let d = `M0 ${y}`
  for (let x = 0; x < 3200; x += len) {
    d += ` q ${len / 4} ${-amp} ${len / 2} 0 t ${len / 2} 0`
  }
  return `${d} V1000 H0 Z`
}

const PALM =
  '<path class="trunkp" d="M120 340 C 118 260 126 180 150 110" stroke-width="14" fill="none"/>' +
  '<g class="frond">' +
  '<path d="M150 110 C 110 80 60 90 20 130 C 70 100 110 105 150 112 Z"/>' +
  '<path d="M150 110 C 120 60 80 40 40 40 C 90 60 120 80 150 112 Z"/>' +
  '<path d="M150 110 C 170 60 210 40 260 50 C 220 65 180 85 152 112 Z"/>' +
  '<path d="M150 110 C 200 90 250 110 280 150 C 240 125 190 115 152 114 Z"/>' +
  '<path d="M150 110 C 150 60 160 30 190 10 C 170 45 162 80 152 112 Z"/>' +
  '</g>'

function gulls(): string {
  const one = (x: number, y: number, s: number): string =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 Q 9 -9 18 0 Q 27 -9 36 0"/>`
  return `<g class="gulls">${one(300, 210, 1)}${one(350, 240, 0.8)}${one(420, 190, 0.9)}</g>`
}

export const BEACH =
  open(`
.sky0 { stop-color: #7ec4e8; } .sky1 { stop-color: #e6f4f8; }
.starfield { fill: #ffffff; opacity: 0; }
.orb { fill: #fff2b0; } .glow { fill: #fffbe6; opacity: 0.35; }
.sea0 { stop-color: #2f9bc1; } .sea1 { stop-color: #7fd0dc; }
.w1 { fill: #3aa6c8; opacity: 0.7; animation: roll 34s linear infinite; }
.w2 { fill: #5cbcd3; opacity: 0.7; animation: roll 24s linear infinite reverse; }
.w3 { fill: #8fd6df; opacity: 0.8; animation: roll 16s linear infinite; }
@keyframes roll { from { transform: translateX(0); } to { transform: translateX(-1600px); } }
.sand { fill: #f0dcb2; } .foam { fill: #ffffff; opacity: 0.75; animation: tide 7s ease-in-out infinite alternate; }
@keyframes tide { from { transform: translateY(6px); } to { transform: translateY(-8px); } }
.shine { fill: #ffffff; opacity: 0.35; animation: twinkle 4s ease-in-out infinite alternate; }
@keyframes twinkle { from { opacity: 0.15; } to { opacity: 0.45; } }
.trunkp { stroke: #7a5634; stroke-linecap: round; } .frond path { fill: #3f7d4a; }
.frond { transform-box: fill-box; transform-origin: 30% 80%; animation: breeze 6s ease-in-out infinite alternate; }
@keyframes breeze { from { transform: rotate(-2deg); } to { transform: rotate(2.5deg); } }
.gulls path { fill: none; stroke: #33475a; stroke-width: 2.5; stroke-linecap: round; }
.gulls { animation: glide 70s linear infinite; }
@keyframes glide { from { transform: translate(-500px, 40px); } to { transform: translate(1700px, -30px); } }
@media (prefers-color-scheme: dark) {
  .sky0 { stop-color: #050a18; } .sky1 { stop-color: #1a2c4a; }
  .orb { fill: #f1ecd8; } .glow { fill: #f1ecd8; opacity: 0.12; }
  .sea0 { stop-color: #0a1a30; } .sea1 { stop-color: #16324c; }
  .w1 { fill: #12294a; } .w2 { fill: #193556; } .w3 { fill: #20406a; }
  .sand { fill: #3a3326; } .foam { opacity: 0.35; }
  .trunkp { stroke: #1a130c; } .frond path { fill: #0d1a14; }
  .gulls path { stroke: #8aa0b8; }
  .starfield { opacity: 0.6; }
}`) +
  SKY +
  '<defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sea0"/><stop offset="1" class="sea1"/></linearGradient></defs>' +
  `<g class="starfield">${stars()}</g>` +
  '<circle class="glow" cx="1250" cy="230" r="120"/><circle class="orb" cx="1250" cy="230" r="62"/>' +
  gulls() +
  '<rect x="0" y="600" width="1600" height="400" fill="url(#sea)"/>' +
  '<g class="shine"><rect x="1225" y="620" width="50" height="5" rx="2"/><rect x="1200" y="650" width="100" height="5" rx="2"/><rect x="1215" y="685" width="70" height="5" rx="2"/><rect x="1190" y="720" width="120" height="5" rx="2"/></g>' +
  `<path class="w1" d="${wave(640, 10, 200)}"/>` +
  `<path class="w2" d="${wave(700, 14, 260)}"/>` +
  `<path class="w3" d="${wave(770, 16, 320)}"/>` +
  '<path class="foam" d="M0 850 C 200 830 400 860 600 840 C 800 822 1000 856 1200 838 C 1400 822 1500 846 1600 836 V 870 H0 Z"/>' +
  '<path class="sand" d="M0 862 C 300 845 600 870 900 852 C 1200 836 1420 862 1600 850 V1000 H0 Z"/>' +
  `<svg x="0" y="420" width="1600" height="560" viewBox="0 0 300 350" preserveAspectRatio="xMinYMax meet">${PALM}</svg>` +
  '</svg>'
