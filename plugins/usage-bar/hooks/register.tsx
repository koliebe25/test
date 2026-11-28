import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Counts, Usage } from '../types'

const usage = atom({ plugin: 'usage-bar', key: 'usage' } as const, null)
const counts = atom({ plugin: 'usage-bar', key: 'counts' } as const, { tokensIn: 0, tokensOut: 0, tools: 0 })
const isHidden = atom({ plugin: 'usage-bar', key: 'isHidden' } as const, false)

const COMMAND = 'usagebar'

// The status line's figures; the plain call costs nothing.
async function refresh($: EngineInterface): Promise<void> {
  const now = await $.session.usage()
  const fresh: Usage = {
    contextPercent: now.context.percent,
    contextTokens: now.context.tokens,
    contextWindow: now.context.window,
    usd: now.cost?.usd,
    limits: now.rateLimits.map(l => ({ kind: l.kind, percentUsed: l.percentUsed, resetsAt: l.resetsAt })),
  }
  await update($, usage, () => fresh)
}

// 1234 -> "1,234", 12345 -> "1.2만", 1234567 -> "123만"
function count(n: number): string {
  if (n < 10000) {
    return n.toLocaleString('en-US')
  }
  const man = n / 10000
  return `${man < 100 ? man.toFixed(1) : Math.round(man)}만`
}

const LIMIT_NAMES: Record<string, string> = { five_hour: '5시간 한도', seven_day: '주간 한도', spend_limit: '지출 한도' }

function level(percent: number): 'error' | 'warning' | undefined {
  if (percent >= 90) {
    return 'error'
  }
  return percent >= 75 ? 'warning' : undefined
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: COMMAND, description: 'Show or hide the usage line above the prompt' })
    await refresh($).catch(error => $.ui.log(`usage not read: ${String(error)}`))

    return next(e)
  })

  on('command.run', { command: COMMAND }, async $ => {
    const hidden = await read($, isHidden)
    await update($, isHidden, () => !hidden)

    return { text: hidden ? '사용량 줄을 다시 켰어요.' : '사용량 줄을 숨겼어요. /usagebar 로 다시 켤 수 있어요.' }
  })

  on('tool.call', async ($, e, next) => {
    await update($, counts, c => ({ ...c, tools: c.tools + 1 }))

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const used = 'usage' in e ? e.usage : undefined
    if (used !== undefined) {
      const tokensIn = used.input_tokens + used.cache_read_input_tokens + used.cache_creation_input_tokens
      await update($, counts, c => ({ ...c, tokensIn: c.tokensIn + tokensIn, tokensOut: c.tokensOut + used.output_tokens }))
    }
    await refresh($).catch(error => $.ui.log(`usage not read: ${String(error)}`))

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || (await read($, isHidden))) {
      return next(e)
    }
    const now: Usage | null = await read($, usage)
    const c: Counts = await read($, counts)
    const { Box, Button, Text } = $.ui.resolve(e)

    const parts: { label: string; color?: 'error' | 'warning' }[] = []
    if (now?.contextPercent !== undefined) {
      parts.push({ label: `메모리 ${now.contextPercent}%`, color: level(now.contextPercent) })
    }
    parts.push({ label: `토큰 ${count(c.tokensIn + c.tokensOut)} (입력 ${count(c.tokensIn)}, 출력 ${count(c.tokensOut)})` })
    if (now?.usd !== undefined) {
      parts.push({ label: `비용 약 $${now.usd.toFixed(2)}` })
    }
    parts.push({ label: `도구 ${c.tools}회` })
    for (const l of now?.limits ?? []) {
      parts.push({ label: `${LIMIT_NAMES[l.kind] ?? l.kind} ${l.percentUsed}%`, color: level(l.percentUsed) })
    }

    return (
      <Box flexDirection="row" flexWrap="wrap">
        {parts.map((p, i) => (
          <Text key={`p${i}`} dimColor={p.color === undefined} color={p.color} tabular>
            {i === 0 ? '' : ' · '}
            {p.label}
          </Text>
        ))}
        <Text> </Text>
        <Button key="hide" label="숨기기" onPress={() => update($, isHidden, () => true)} />
      </Box>
    )
  })
}
