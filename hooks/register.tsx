import type { Register } from 'claude-code'

const RED = '#e0383e'
const GREEN = '#2fa84f'
const GOLD = '#f2c14e'
const SNOW = '#e8f1ff'

const DOING = [
  'Wrapping', 'Jingling', 'Tinselling', 'Mulling', 'Sleighing', 'Roasting chestnuts',
  'Decking the halls', 'Stuffing stockings', 'Baking mince pies', 'Carolling',
  'Checking the list twice', 'Untangling fairy lights', 'Feeding the reindeer',
  'Pulling crackers', 'Building a snowman', 'Hanging baubles', 'Sprouting',
]

const DONE = [
  'Wrapped', 'Jingled', 'Tinselled', 'Mulled', 'Sleighed', 'Carolled',
  'Gift-wrapped', 'Decked', 'Stuffed', 'Unwrapped', 'Baked', 'Crackered',
]

const PLACEHOLDERS = [
  "What would you like from Santa's workshop?",
  'Dear Clause, this year I would like…',
  'Ho ho ho — what are we building?',
  'Naughty bug or nice feature?',
]

const pick = <T,>(list: readonly T[], seed: string): T => {
  let hash = 0
  for (const char of seed) {
    hash = (hash * 31 + char.charCodeAt(0)) | 0
  }
  return list[Math.abs(hash) % list.length] as T
}

const sleepsUntilChristmas = (now: Date): number => {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  let christmas = Date.UTC(now.getFullYear(), 11, 25)
  if (christmas < today) {
    christmas = Date.UTC(now.getFullYear() + 1, 11, 25)
  }
  return Math.round((christmas - today) / 86_400_000)
}

const countdown = (now: Date): string => {
  const sleeps = sleepsUntilChristmas(now)
  if (sleeps === 0) {
    return 'Merry Christmas!'
  }
  return `${sleeps} sleep${sleeps === 1 ? '' : 's'} till Christmas`
}

const sgr = (hex: string, text: string): string => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
  return `\x1b[38;2;${r};${g};${b}m${text}\x1b[39m`
}

const LIGHTS = [RED, GOLD, GREEN, SNOW]

const festiveLine = (now: Date): string => {
  const bulbs = LIGHTS.map(colour => sgr(colour, '●')).join(' ')
  return `${bulbs}  ${sgr(GOLD, '🎄 ' + countdown(now))}  ${sgr(SNOW, '❄')}`
}

export const register: Register = on => {
  on('ui.render', { component: 'Welcome' }, ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const { version, model, cwd } = e.props

    return (
      <Box flexDirection="row" gap={2} paddingX={1} borderStyle="round" borderColor={RED}>
        <Box flexDirection="column">
          <Text color={GOLD}>    ★</Text>
          <Text color={GREEN}>   /<Text color={RED}>o</Text>\</Text>
          <Text color={GREEN}>  /<Text color={GOLD}>*</Text>  \</Text>
          <Text color={GREEN}> /  <Text color={RED}>o</Text> \</Text>
          <Text color={GREEN}>/<Text color={GOLD}>*</Text>  <Text color={SNOW}>o</Text>  \</Text>
          <Text color="#8b5a2b">   ||</Text>
        </Box>
        <Box flexDirection="column">
          <Text color={RED} weight="bold">Clause Code <Text dimColor>v{version}</Text></Text>
          <Text color={SNOW}>Merry coding, and a bug-free new year</Text>
          <Text color={GOLD}>🎁 {countdown(new Date())}</Text>
          <Text dimColor>{model}</Text>
          {cwd === '' ? null : <Text dimColor>{cwd}</Text>}
        </Box>
      </Box>
    )
  })

  on('ui.render', { component: 'Spinner' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, word: pick(DOING, e.props.word) } }))

  on('ui.render', { component: 'TurnDuration' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, word: pick(DONE, e.props.word) } }))

  on('ui.render', { component: 'Placeholder' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, text: pick(PLACEHOLDERS, e.props.sessionId) } }))

  on('ui.render', { component: 'StatusLine' }, ($, e, next) => {
    const line = festiveLine(new Date())
    const text = e.props.text === null ? line : `${e.props.text}\n${line}`
    return next({ ...e, props: { ...e.props, text } })
  })
}
