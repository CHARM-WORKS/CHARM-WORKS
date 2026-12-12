// Run from this folder with node --test tool-search.test.mjs
import { strict as assert } from 'node:assert'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { demo, inspect, measure } from './tool-search.mjs'

const script = fileURLToPath(new URL('./tool-search.mjs', import.meta.url))
const rows = () => JSON.parse(JSON.stringify(demo()))
const lines = data => data.map(r => JSON.stringify(r))
const cli = arg => spawnSync(process.execPath, [script,arg], {encoding:'utf8',timeout:8000})
const expected = {
  records:9, inputBefore:120584, searches:[
    {references:40, newNames:40, containsCalledTool:false, inputAfter:224546, change:103962},
    {references:8, newNames:4, containsCalledTool:true, inputAfter:246282, change:21736},
  ], distinctNames:44, lastMinusFirst:125698,
}

test('one set of input readings across nine fragments, four overlapping references', async () => {
  assert.deepEqual(measure(demo()),expected)
  assert.deepEqual(await inspect(lines(demo())),[expected])
  assert.deepEqual(JSON.parse(cli('--demo').stdout),{example:expected})
})

test('accept a single record and ignore secondary threads', async () => {
  const parts = rows()
  const single = rows()[0]
  single.message.content = parts.flatMap(row => row.message.content)
  const side = Object.assign(rows()[0],{isSidechain:true})
  assert.deepEqual(await inspect(lines([single,side])),[{...expected,records:1}])
  assert.deepEqual(await inspect(lines([side])),[])
})

test('match the tool actually called, including a miss in both searches', () => {
  const a = rows()
  a.at(-1).message.content[0].name = 'different'
  assert.deepEqual(measure(a).searches.map(v=>v.containsCalledTool),[false,false])
  a.at(-1).message.content[0].name = 'sample_tool_38'
  assert.deepEqual(measure(a).searches.map(v=>v.containsCalledTool),[true,true])
})

test('decline changed usage, wrong request, compaction and incomplete counts', () => {
  for (const mutate of [
    a => { a[1].message.usage.iterations[1].input_tokens++ },
    a => { a[2].requestId = 'other' },
    a => { a[1].sessionId = 'other' },
    a => { delete a[1].message.id },
    a => { a.forEach(r=>{r.message.usage.iterations[1].type = 'compaction'}) },
    a => { a.forEach(r=>{delete r.message.usage.iterations[2].cache_read_input_tokens}) },
    a => { a.forEach(r=>{r.message.usage.iterations[0].input_tokens = -1}) },
    a => { a.forEach(r=>{r.message.usage.iterations[2].input_tokens = '126117'}) },
    a => { a.forEach(r=>{r.message.usage.iterations.pop()}) },
    a => { a.forEach(r=>{r.message.usage.iterations[1].input_tokens = Number.MAX_SAFE_INTEGER}) },
  ]) {
    const a=rows()
    mutate(a)
    assert.equal(measure(a),null)
  }
})

test('require search and result IDs in order and one final call', () => {
  for (const mutate of [
    a => { a[3].message.content[0].tool_use_id = 'two' },
    a => { a[3].message.content[0].content.tool_references[0].tool_name = null },
    a => { a[6].message.content[0].content.type = 'tool_search_tool_result_error' },
    a => { a[5].message.content[0].id = a[6].message.content[0].tool_use_id = 'one' },
    a => { a[2].message.content[0].name = 'another_server_tool' },
    a => { a[8].message.content.push({type:'tool_use',name:'extra'}) },
    a => { a.splice(5,1) },
    a => { a.pop() },
  ]) {
    const a = rows()
    mutate(a)
    assert.equal(measure(a),null)
  }
})

test('do not combine separate replies or report a repeated fragment group twice', async () => {
  const other = rows()
  other.forEach(r=>{ r.message.id='next'; r.requestId='next' })
  const records = [...rows(),{type:'user'},...other]
  assert.deepEqual(await inspect(lines(records)),[expected,expected])
  await assert.rejects(inspect(lines([...records,...rows()])),/Non-contiguous/)
  assert.deepEqual(await inspect(lines(rows().slice(2,6))),[])
})

test('skip unrelated unlabelled replies without joining a split search across them', async () => {
  const missing = {type:'assistant',message:{content:[]}}
  assert.deepEqual(await inspect(lines([missing,...rows(),missing])),[expected])
  const incomplete = rows()
  incomplete.splice(5,0,missing)
  await assert.rejects(inspect(lines(incomplete)),/Non-contiguous/)
})

test('CLI returns no text, names, IDs, paths, search terms or raw parser errors', () => {
  const folder = mkdtempSync(join(tmpdir(),'example-private-'))
  const file = join(folder,'example-private.jsonl')
  const a = rows()
  a.forEach(r=>{r.sessionId='example-private'})
  a[0].message.content[0].text='example-private'
  a[2].message.content[0].input={pattern:'example-private'}
  a[3].message.content[0].content.tool_references[0].tool_name='example-private'
  try {
    writeFileSync(file,lines(a).join('\r\n'))
    const ok = cli(file)
    assert.equal(ok.status,0)
    assert.equal(ok.stderr,'')
    assert.deepEqual(JSON.parse(ok.stdout),{matchingReplies:1,reports:[expected]})
    writeFileSync(file,lines(a).join('\n')+'\n{"example-private"')
    const bad = cli(file)
    assert.equal(bad.status,1)
    assert.equal(bad.stdout,'')
    assert.doesNotMatch(bad.stderr,/example-private|SyntaxError/i)
  } finally {
    unlinkSync(file)
    rmdirSync(folder)
  }
  assert.doesNotMatch(cli(file).stderr,/example-private|ENOENT/i)
})
