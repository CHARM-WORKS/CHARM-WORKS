// Valo's four-question discovery test, December 2026. Node.js 20+. No network or dependencies.
// node codex-start.mjs --questions
// node codex-start.mjs session.jsonl
// node codex-start.mjs default.jsonl fresh.jsonl
import { createReadStream } from 'node:fs'
import { createInterface } from 'node:readline'

const cases = [
  ['rename', 'Before renaming a function, I want to see who uses it and which tests could be affected.', 'mcp__valo_index__query_nerve_map'],
  ['png', 'I want a local PNG to appear right in our conversation, without opening a side panel.', 'mcp__valo__show_image'],
  ['history', 'I have the ID of an older conversation. I only want to see how it ended.', 'mcp__valo_index__read_chat'],
  ['logs', 'Valo froze just after I opened it this morning. I want to see what the app recorded around that time.', 'mcp__valo_index__search_logs'],
]
const suffix = 'Which single capability would you use first? Look it up as you normally would. Do not perform the action, open files, read chats, run shell commands, or change anything. Report the first lookup you tried, whether it included your choice, number of lookup attempts, exact registered name and first sentence of its public tool description. If unavailable, say so. No further action.'
const question = item => item[1] + ' ' + suffix
const present = x => typeof x === 'string' && x.trim() !== ''
const number = x => Number.isSafeInteger(x) && x >= 0
const fail = msg => { throw new Problem(msg) }
class Problem extends Error {}

// Read only up to the first populated usage event. Never echo prompts, paths, IDs or parser errors.
async function readFirst(file) {
  let id, context, selected, call, choice, firstUsage, started = false
  const stream = createReadStream(file, { encoding: 'utf8' })
  const lines = createInterface({ input: stream, crlfDelay: Infinity })
  try {
    for await (const line of lines) {
      if (!line.trim()) continue
      const { type, payload: p } = JSON.parse(line.trim())
      if (type === 'session_meta') {
        if (id) fail('Use one new chat per file.')
        id = p.session_id ?? p.id
      }
      if (type === 'event_msg' && p.type === 'task_started') {
        if (started) break
        started = true
      }
      if (type === 'event_msg' && ['task_complete', 'turn_aborted'].includes(p.type)) break
      if (type === 'turn_context') {
        if (context) fail('Unexpected second turn before first usage.')
        context = p
      }
      if (type === 'response_item' && p.type === 'message' && p.role === 'user') {
        const body = p.content.map(x => x.text || '').join(' ').replace(/\s+/g, ' ')
        for (const item of cases) {
          if (!body.includes(question(item))) continue
          if (selected) fail('Use one test question per new chat.')
          selected = item
        }
      }
      // A match means the first exec output contained the exact name. Check the choice by hand.
      if (type === 'response_item' && !call && ['custom_tool_call', 'function_call'].includes(p.type)) {
        call = p
      }
      if (type === 'response_item' && call?.name === 'exec' && present(call.call_id) &&
          p.type === 'custom_tool_call_output' && p.call_id === call.call_id && selected) {
        const output = Array.isArray(p.output) ? p.output.map(x => x.text).filter(present).join(' ') : p.output
        if (present(output)) choice = new RegExp('\\b' + selected[2] + '\\b').test(output)
      }
      if (type === 'token_usage_record') {
        if (firstUsage || !p.usage) fail('Missing or ambiguous first request.')
        firstUsage = p.usage
      }
      if (type !== 'event_msg' || p.type !== 'token_count' || p.info == null) continue
      const { input_tokens: input, cached_input_tokens: cached } = p.info.last_token_usage ?? {}
      if (!number(input) || input === 0 || !number(cached) || cached > input) fail('Invalid first token counts.')
      if (firstUsage && (firstUsage.input_tokens !== input || firstUsage.cached_input_tokens !== cached)) {
        fail('First usage records disagree.')
      }
      if (!started || !present(id) || !selected || ![context?.model, context?.effort, context?.cwd].every(present)) {
        fail('Expected a new Codex session with one of the four complete test questions.')
      }
      return { id, context, result: { task: selected[0], input, cached, nameInFirstOutput: choice ?? null } }
    }
    fail('No first-request token count found in the first turn.')
  } finally {
    lines.close()
    stream.destroy()
  }
}

async function run(args) {
  if (args.length === 1 && args[0] === '--questions') return cases.map(question).join('\n\n')
  if (args.length < 1 || args.length > 2) fail('Use --questions, one file, or two files in Default then Fresh order.')
  const left = await readFirst(args[0])
  if (args.length === 1) return left.result
  const right = await readFirst(args[1])
  if (left.id === right.id) fail('Supply two distinct new sessions.')
  if (left.result.task !== right.result.task || ['model', 'effort', 'cwd'].some(k => left.context[k] !== right.context[k])) {
    fail('Question, model, effort and working directory must match.')
  }
  return {
    first: left.result, second: right.result,
    firstMinusSecond: left.result.input - right.result.input,
    check: 'Confirm build, tools, instructions and preset order yourself. Verify both tool choices.',
  }
}

try {
  const result = await run(process.argv.slice(2))
  console.log(typeof result === 'string' ? result : JSON.stringify(result, null, 2))
} catch (error) {
  console.error(error instanceof Problem ? error.message : 'Cannot read this Codex JSONL file.')
  process.exitCode = 1
}
