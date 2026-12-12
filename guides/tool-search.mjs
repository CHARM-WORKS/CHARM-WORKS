// Inspect a Claude JSONL file locally with Node.js 20+. No dependencies or network calls.
//   node tool-search.mjs --demo
//   node tool-search.mjs session.jsonl
// Report only counts. Do not share session files, which can contain private work.
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createInterface } from 'node:readline'
import { pathToFileURL } from 'node:url'

const named = value => typeof value === 'string' && value.length > 0
const count = n => Number.isSafeInteger(n) && n >= 0

function input(step) {
  if (step?.type !== 'message') return null
  const parts = [step.input_tokens, step.cache_creation_input_tokens, step.cache_read_input_tokens]
  if (!parts.every(count)) return null
  const total = parts[0] + parts[1] + parts[2]
  return count(total) ? total : null
}

// A reply can span several records with the same usage. Match one server-side
// search to each result, followed by a single ordinary tool call in that reply.
export function measure(records) {
  if (!records.length) return null
  const first = records[0]
  const msg = first.message
  const steps = msg?.usage?.iterations
  if (![first.sessionId, first.requestId, msg?.id, msg?.model].every(named) ||
      !msg.model.startsWith('claude-') || !Array.isArray(steps) || steps.length < 2) return null
  const sizes = steps.map(input)
  if (!sizes.every(count)) return null
  const blocks = []
  for (const row of records) {
    const m = row.message
    if (row.type !== 'assistant' || row.isSidechain || row.sessionId !== first.sessionId ||
        row.requestId !== first.requestId || m?.id !== msg.id || m.model !== msg.model ||
        !Array.isArray(m.content) || m.stop_reason !== 'tool_use' ||
        JSON.stringify(m.usage?.iterations) !== JSON.stringify(steps)) return null
    for (const part of m.content) {
      if (!part || !named(part.type)) return null
      if (!['text','thinking','redacted_thinking'].includes(part.type)) blocks.push(part)
    }
  }
  const call = blocks.pop()
  if (call?.type !== 'tool_use' || !named(call.name) || blocks.length !== 2 * (sizes.length - 1)) return null

  const searches = [], ids = new Set(), seen = new Set()
  for (let i = 0; i < sizes.length - 1; i++) {
    const request = blocks[2*i], result = blocks[2*i + 1]
    if (request.type !== 'server_tool_use' || request.name !== 'tool_search_tool_regex' ||
        !named(request.id) || ids.has(request.id) || result.type !== 'tool_search_tool_result' ||
        result.tool_use_id !== request.id || result.content?.type !== 'tool_search_tool_search_result') return null
    ids.add(request.id)
    const refs = result.content.tool_references
    if (!Array.isArray(refs) || !refs.every(r => r?.type === 'tool_reference' && named(r.tool_name))) return null
    const names = refs.map(r => r.tool_name)
    const before = seen.size
    names.forEach(name => seen.add(name))
    searches.push({
      references: names.length, newNames: seen.size - before, containsCalledTool: names.includes(call.name),
      inputAfter: sizes[i+1], change: sizes[i+1] - sizes[i],
    })
  }
  return { records: records.length, inputBefore: sizes[0], searches,
    distinctNames: seen.size, lastMinusFirst: sizes.at(-1) - sizes[0] }
}

// Names, request identifiers and other source text stay local. Discard groups
// as they end. A repeated group after another reply makes the ordering ambiguous.
export async function inspect(lines) {
  const reports = [], closed = new Set()
  let batch = [], key
  function finish() {
    if (!batch.length) return
    const result = measure(batch)
    if (result) reports.push(result)
    closed.add(key)
    batch = []
  }
  for await (const line of lines) {
    if (!line.trim()) continue
    const record = JSON.parse(line)
    if (record?.type !== 'assistant' || record.isSidechain) continue
    const ids = [record.sessionId, record.requestId, record.message?.id]
    if (!ids.every(named)) {
      finish()
      key = undefined
      continue
    }
    const next = JSON.stringify(ids)
    if (key !== next) finish()
    if (closed.has(next)) throw Error('Non-contiguous reply')
    key = next
    batch.push(record)
  }
  finish()
  return reports
}

// Nine fictional fragments. Only the iteration counts, result sizes, overlap
// and location of the next call reproduce the October 7 observation.
export function demo() {
  const iterations = [[2,120582,0], [103964,0,120582], [126117,0,120165]]
    .map(([input_tokens,cache_creation_input_tokens,cache_read_input_tokens]) =>
      ({type:'message', input_tokens, cache_creation_input_tokens, cache_read_input_tokens}))
  const names = Array.from({length:44}, (_,i) => 'sample_tool_' + (i+1))
  const search = id => ({type:'server_tool_use', id, name:'tool_search_tool_regex'})
  const result = (id, list) => ({type:'tool_search_tool_result', tool_use_id:id, content:{
    type:'tool_search_tool_search_result', tool_references:list.map(tool_name => ({type:'tool_reference',tool_name})),
  }})
  const text = {type:'text', text:'Example'}
  return [text, text, search('one'), result('one', names.slice(0,40)), text,
    search('two'), result('two', names.slice(36)), text, {type:'tool_use', name:names[43]}]
    .map(part => ({type:'assistant', sessionId:'sample', requestId:'request', message:{
      id:'reply',model:'claude-example',content:[part],usage:{iterations},stop_reason:'tool_use',
    }}))
}

async function main(args) {
  const [file] = args
  if (args.length !== 1) throw Error()
  if (file === '--demo') {
    console.log(JSON.stringify({example:measure(demo())},null,2))
    return
  }
  if (!file.endsWith('.jsonl') || !(await stat(file)).isFile()) throw Error()
  const source = createReadStream(file,{encoding:'utf8'})
  try {
    const reports = await inspect(createInterface({input:source,crlfDelay:Infinity}))
    if (!reports.length) {
      console.log('No matching complete replies. Input growth is unknown.')
      return
    }
    console.log(JSON.stringify({matchingReplies:reports.length, reports},null,2))
  } finally {
    source.destroy()
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch(() => {
    console.error('Cannot verify this input. Use --demo or one readable, ordered Claude .jsonl file.')
    process.exitCode = 1
  })
}
