import { expect, test } from 'claude-code/testing'

const BAND = {
  plugin: 'usage-bar-claude',
  component: 'AbovePrompt',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 10,
    bodyColumns: 80,
    scroll: { offset: 0, bodyRows: 10 },
    view: {},
  },
} as const

// 125,000 of a 400,000-token compaction window is 31.25%: a fractional percent
// that the bar's width must not pass through as is.
const STORED = {
  tokens: 125000,
  window: 1000000,
  percent: 13,
  compactAt: 400000,
  limits: [
    { kind: 'five_hour', percentUsed: 23.4 },
    { kind: 'seven_day', percentUsed: 8 },
  ],
}

test('the band draws with a fractional context percent, on every surface', async ($, on) => {
  on('state.get', () => ({ value: { value: STORED, version: 1 } }))

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })

    expect((await ui.find({ type: 'Text', text: /컨텍스트/ }))?.text).toBe('컨텍스트')
    expect((await ui.find({ type: 'Text', text: /^31%$/ }))?.text).toBe('31%')
    expect((await ui.find({ type: 'Text', text: /^23%$/ }))?.text).toBe('23%')
    expect((await ui.find({ type: 'Text', text: /^8%$/ }))?.text).toBe('8%')
    await ui.unmount()
  }
})

test('the band yields to a survey', async ($, on) => {
  on('state.get', () => ({ value: { value: STORED, version: 1 } }))

  const ui = await $.ui.mount({ ...BAND, surface: 'desktop', props: { ...BAND.props, hasSurvey: true } })

  expect(await ui.find({ type: 'Text', text: /컨텍스트/ })).toBeUndefined()
  await ui.unmount()
})
