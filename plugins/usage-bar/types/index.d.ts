export type Limit = { kind: string; percentUsed: number; resetsAt?: string }

export type Usage = {
  contextPercent?: number
  contextTokens?: number
  contextWindow?: number
  usd?: number
  limits: Limit[]
}

export type Counts = { tokensIn: number; tokensOut: number; tools: number }

declare module 'claude-code' {
  interface PluginState {
    'usage-bar': { usage: Usage | null; counts: Counts; isHidden: boolean }
  }
}
