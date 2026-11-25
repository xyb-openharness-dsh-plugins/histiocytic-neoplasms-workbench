import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeApiBase, validateApiBase, buildApiUrl, guardStartupApiBase, detectForm } from '../lib/api-base.js'

test('apiBase 规范化与双形态路由校验', () => {
  assert.equal(normalizeApiBase(''), '')
  assert.equal(normalizeApiBase('/'), '')
  assert.equal(normalizeApiBase('/api/histiocytic/'), '/api/histiocytic')
  assert.equal(validateApiBase('/api/histiocytic').ok, true)
  assert.equal(validateApiBase('/api').ok, false)
  assert.equal(validateApiBase('https://example.com').ok, false)
  assert.equal(buildApiUrl('/api/histiocytic', '/api/bootstrap'), '/api/histiocytic/api/bootstrap')
  assert.equal(buildApiUrl('', '/api/bootstrap'), '/api/bootstrap')
  assert.equal(detectForm(''), 'standalone')
  assert.equal(detectForm('/api/histiocytic'), 'hosted')
  assert.equal(guardStartupApiBase('/api').ok, false)
})
