import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { AUTUMN, BEACH, CHRISTMAS, NEWYEAR, RAIN, SAKURA, SNOWFALL, SUMMER } from './scenes'

type Look = { label: string; scene: string; svg: string; alt: string; aliases: string[]; set: ThemeSetArgs; problems: string[] }

function look(
  id: string,
  label: string,
  aliases: string[],
  svg: string,
  alt: string,
  seed: Parameters<typeof makeColors>[0],
): Look {
  const { theme, problems } = makeColors(seed)
  return {
    label,
    scene: id,
    svg,
    alt,
    aliases,
    problems,
    set: { colors: theme, backdrop: { scene: id, glass: { blur: 18, opacity: 0.62 } } },
  }
}

const LOOKS: Record<string, Look> = {
  snowfall: look('snowfall', '❄️ 눈 내리는 겨울', ['snow', '눈', '겨울'], SNOWFALL, 'Snow falling slowly over quiet winter hills', {
    label: 'Snowfall',
    roles: { accent: '#3b78b8', danger: '#b8424a', success: '#3f8a6a', warning: '#b07a1e', pro: '#6e5ab0' },
    light: { gray: { anchors: { 'surface-0': '#e6eef6', 'surface-1': '#edf3f9', 'surface-2': '#f5f9fc', 'text-primary': '#16263a', 'text-secondary': '#3a4d63', 'text-muted': '#55677c' } } },
    dark: { gray: { anchors: { 'surface-0': '#0e1726', 'surface-1': '#14203a', 'surface-2': '#1a2842', 'surface-3': '#1f2e4a', 'text-primary': '#eef4fb', 'text-secondary': '#c3d1e2', 'text-muted': '#9fb1c7' } } },
  }),
  christmas: look('christmas', '🎄 크리스마스', ['xmas', '크리스마스', '성탄'], CHRISTMAS, 'A sleigh crossing the moon above string lights, pine trees and gifts in the snow', {
    label: 'Christmas',
    roles: { accent: '#b8283a', danger: '#c0392b', success: '#2f7d4f', warning: '#c08a1e', pro: '#7a4fa0' },
    light: { gray: { anchors: { 'surface-0': '#f1ebe0', 'surface-1': '#f6f1e8', 'surface-2': '#fbf8f2', 'text-primary': '#1f2a22', 'text-secondary': '#43503f', 'text-muted': '#5b6656' } } },
    dark: { gray: { anchors: { 'surface-0': '#0d1a14', 'surface-1': '#13241b', 'surface-2': '#182c21', 'surface-3': '#1c3226', 'text-primary': '#f4efe4', 'text-secondary': '#d2cbbb', 'text-muted': '#aaa695' } } },
  }),
  sakura: look('sakura', '🌸 벚꽃', ['cherry', '벚꽃', '봄'], SAKURA, 'Cherry blossom branches with petals drifting down', {
    label: 'Sakura',
    roles: { accent: '#c2456e', danger: '#b8333a', success: '#4a8a5a', warning: '#b0791e', pro: '#7f55a8' },
    light: { gray: { anchors: { 'surface-0': '#f6e9ec', 'surface-1': '#f9eff1', 'surface-2': '#fcf6f7', 'text-primary': '#2e1f25', 'text-secondary': '#57434b', 'text-muted': '#6e5961' } } },
    dark: { gray: { anchors: { 'surface-0': '#1a1218', 'surface-1': '#22171f', 'surface-2': '#291c26', 'surface-3': '#2e202b', 'text-primary': '#f7ebef', 'text-secondary': '#dac7cf', 'text-muted': '#b5a0aa' } } },
  }),
  summer: look('summer', '🌙 여름밤 반딧불', ['firefly', '여름', '반딧불'], SUMMER, 'Fireflies drifting and glowing over a summer meadow', {
    label: 'Summer fireflies',
    roles: { accent: '#3f8a5a', danger: '#b8423a', success: '#4a8a3a', warning: '#c08a1e', pro: '#6e5ab0' },
    light: { gray: { anchors: { 'surface-0': '#f3ead6', 'surface-1': '#f7f0e0', 'surface-2': '#fbf7ee', 'text-primary': '#1f2a1c', 'text-secondary': '#43503c', 'text-muted': '#5b6652' } } },
    dark: { gray: { anchors: { 'surface-0': '#0b1714', 'surface-1': '#10201b', 'surface-2': '#142721', 'surface-3': '#182d26', 'text-primary': '#eef4e6', 'text-secondary': '#cbd6c2', 'text-muted': '#a3b09a' } } },
  }),
  autumn: look('autumn', '🍁 가을 낙엽', ['fall', 'leaves', '가을', '낙엽', '단풍'], AUTUMN, 'Maple leaves falling from red and gold branches', {
    label: 'Autumn leaves',
    roles: { accent: '#c0582b', danger: '#b3392f', success: '#5a7d3a', warning: '#b07a1e', pro: '#7a4f8a' },
    light: { gray: { anchors: { 'surface-0': '#f3e8d8', 'surface-1': '#f7efe3', 'surface-2': '#fbf6ee', 'text-primary': '#2b1f16', 'text-secondary': '#53433a', 'text-muted': '#6a5a4e' } } },
    dark: { gray: { anchors: { 'surface-0': '#1a120d', 'surface-1': '#221812', 'surface-2': '#291d16', 'surface-3': '#2e2119', 'text-primary': '#f6ece2', 'text-secondary': '#d6c7b8', 'text-muted': '#b2a291' } } },
  }),
  rain: look('rain', '🌧️ 비 오는 날', ['비', '장마', 'rainy'], RAIN, 'Rain falling under slow grey clouds, rings spreading on wet ground', {
    label: 'Rainy day',
    roles: { accent: '#3f7aa8', danger: '#b3423a', success: '#3f8a6a', warning: '#a8781e', pro: '#6e5ab0' },
    light: { gray: { anchors: { 'surface-0': '#e4e8ec', 'surface-1': '#ebeef1', 'surface-2': '#f3f5f7', 'text-primary': '#1a222b', 'text-secondary': '#3e4853', 'text-muted': '#56606b' } } },
    dark: { gray: { anchors: { 'surface-0': '#11161c', 'surface-1': '#171e26', 'surface-2': '#1c242d', 'surface-3': '#202933', 'text-primary': '#edf1f5', 'text-secondary': '#c6ced7', 'text-muted': '#a0aab5' } } },
  }),
  newyear: look('newyear', '🎆 새해 불꽃놀이', ['새해', '불꽃', '불꽃놀이', 'fireworks', 'new year'], NEWYEAR, 'Fireworks opening slowly above a lit city skyline', {
    label: 'New year fireworks',
    roles: { accent: '#5a5fc8', danger: '#c03a4a', success: '#2f8a6a', warning: '#c0901e', pro: '#9a4fc0' },
    light: { gray: { anchors: { 'surface-0': '#ebe8f2', 'surface-1': '#f1eff6', 'surface-2': '#f7f6fa', 'text-primary': '#1d1a2e', 'text-secondary': '#423e57', 'text-muted': '#5a556e' } } },
    dark: { gray: { anchors: { 'surface-0': '#0c0d1c', 'surface-1': '#121426', 'surface-2': '#171a2e', 'surface-3': '#1b1e34', 'text-primary': '#f1f0fa', 'text-secondary': '#cbc9e0', 'text-muted': '#a4a2bd' } } },
  }),
  beach: look('beach', '🏖️ 바닷가', ['바다', '해변', '바닷가', 'sea', 'ocean'], BEACH, 'Waves rolling onto a sandy beach beside a palm tree', {
    label: 'Beach',
    roles: { accent: '#1f86a8', danger: '#b8423a', success: '#3f8a5a', warning: '#b8801e', pro: '#6e5ab0' },
    light: { gray: { anchors: { 'surface-0': '#e9eeec', 'surface-1': '#eff3f1', 'surface-2': '#f6f9f8', 'text-primary': '#14262b', 'text-secondary': '#384b50', 'text-muted': '#506367' } } },
    dark: { gray: { anchors: { 'surface-0': '#0a1420', 'surface-1': '#0f1b29', 'surface-2': '#132131', 'surface-3': '#172637', 'text-primary': '#ebf3f8', 'text-secondary': '#c3d1db', 'text-muted': '#9dafbc' } } },
  }),
}

const DEFAULT = 'christmas'
const KEY = 'theme'

function find(word: string): string | undefined {
  const w = word.trim().toLowerCase()
  return Object.entries(LOOKS).find(([id, l]) => id === w || l.aliases.includes(w))?.[0]
}

// The saved id if it names a look, else the default.
function currentId(saved: unknown): string {
  return typeof saved === 'string' && saved in LOOKS ? saved : DEFAULT
}

function pick(id: string): Look {
  return LOOKS[id] ?? (LOOKS[DEFAULT] as Look)
}

const TOOL = 'mcp__seasons__set_season'

// Stored in place of a look id when the person turns the looks off.
const OFF = 'off'
const OFF_WORDS = ['off', 'none', 'default', '끄기', '꺼', '꺼줘', '끔', '해제', '기본']

function isOff(word: string): boolean {
  return OFF_WORDS.includes(word.trim().toLowerCase())
}

// Clears the look only on the person's ask, as $.theme.clear clears any mod's theme.
async function turnOff($: EngineInterface): Promise<string> {
  await $.store.set(KEY, OFF)
  await $.theme.clear()

  return '테마를 껐어요. 앱 기본 화면으로 돌아왔어요. 다시 켜려면 /season 눈 처럼 입력하거나 말로 부탁하세요.'
}

// Saves the choice and paints it; answers what the person is told.
async function apply($: EngineInterface, id: string): Promise<string> {
  const chosen = pick(id)
  await $.store.set(KEY, id)
  const set = await $.theme.set(chosen.set)

  return set.isDrawn ? `${chosen.label} 테마로 바꿨어요.` : `${chosen.label}로 저장했어요. 이 화면은 테마를 그리지 않아요: ${set.reason}`
}

function list(current: string): string {
  return Object.entries(LOOKS)
    .map(([id, l]) => `${id === current ? '▶' : ' '} ${l.label}  (/season ${id})`)
    .join('\n')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    // A refused tool must not stop the /season command or the look below.
    await $.tool.register({
      name: 'set_season',
      description:
        'Switch the look of the Claude app (colors and animated background) when the person asks for a theme in plain words, ' +
        'such as "눈 내리는 테마로 바꿔줘" or "switch to the beach look". Pass the look id: ' +
        Object.entries(LOOKS).map(([id, l]) => `${id} (${l.aliases.join(', ')})`).join('; ') +
        '. Pass "off" to turn the looks off and return to the app\'s own look. ' +
        'Pass an empty theme to read which look is on and which exist. The choice is remembered for later sessions.',
      inputSchema: {
        type: 'object',
        properties: { theme: { type: 'string', description: 'A look id or one of its Korean names, e.g. snowfall or 눈, or off' } },
        required: ['theme'],
      },
      isDeferred: false,
    }).catch(error => $.ui.log(`set_season not registered: ${String(error)}`))
    await $.command.register({
      name: 'season',
      description: 'Switch the look: sakura, summer, autumn, snowfall, christmas, rain, newyear, beach, or off',
    })
    const saved = await $.store.get(KEY)
    if (saved === OFF) {
      return next(e)
    }
    const l = pick(currentId(saved))
    const unpainted = l.problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(l.set)
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('command.run', { command: 'season' }, async ($, e) => {
    const saved = await $.store.get(KEY)
    const current = currentId(saved)
    if (e.args.trim() === '') {
      const now = saved === OFF ? '꺼짐' : pick(current).label
      return { text: `테마 목록 (지금: ${now})\n${list(saved === OFF ? OFF : current)}\n  끄기  (/season 끄기)` }
    }
    if (isOff(e.args)) {
      return { text: await turnOff($) }
    }
    const id = find(e.args)
    if (id === undefined) {
      return { text: `'${e.args.trim()}' 테마는 없어요.\n${list(current)}` }
    }

    return { text: await apply($, id) }
  })

  // Lets the person ask in plain words ("눈 오는 테마로 바꿔줘") and Claude switch for them.
  on('tool.run', { tool: TOOL }, async ($, e) => {
    // The tool's own arguments sit beside the envelope keys on the event.
    const theme = (e as { theme?: unknown }).theme
    const asked = typeof theme === 'string' ? theme : ''
    const saved = await $.store.get(KEY)
    if (asked.trim() === '') {
      const now = saved === OFF ? 'off' : currentId(saved)
      return { result: `Current look: ${now}. Available: ${Object.keys(LOOKS).join(', ')}, or off.` }
    }
    if (isOff(asked)) {
      return { result: await turnOff($) }
    }
    const id = find(asked)
    if (id === undefined) {
      return { result: `No look named '${asked}'. Available: ${Object.keys(LOOKS).join(', ')}.` }
    }

    return { result: await apply($, id) }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const scene = (e.props as { scene?: string }).scene
    const l = Object.values(LOOKS).find(one => one.scene === scene)
    if (l === undefined) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={l.svg} alt={l.alt} />
  })
}
