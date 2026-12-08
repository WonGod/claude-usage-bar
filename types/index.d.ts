export type Limit = { kind: string; percentUsed: number }
export type Usage = {
tokens?: number
window: number
percent?: number
compactAt?: number
limits: Limit[]
}
declare module 'claude-code' {
interface PluginState {
'usage-bar-claude': { usage: Usage | null }
}
}
