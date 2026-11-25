import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { FILES, expected, OUT } from '../scripts/migrate-public.mjs'

test('public/ 10 件与 prototypes/v0.1 定点移植产物完全一致且包含 HISTIOCYTIC_APP', () => {
  assert.equal(FILES.length, 10)
  for (const f of FILES) {
    const pub = readFileSync(join(OUT, f), 'utf8')
    assert.equal(pub, expected(f), `public/${f} 与定点移植产物不一致`)
  }
  const pubApp = readFileSync(join(OUT, 'app.js'), 'utf8')
  assert.match(pubApp, /window\.HISTIOCYTIC_APP/)
  assert.match(pubApp, /\[histiopal\]/)
})
