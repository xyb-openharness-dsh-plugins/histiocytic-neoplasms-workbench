import test from 'node:test'
import assert from 'node:assert/strict'
import { version, displayVersion, build } from '../lib/version.js'
import { PANEL, AGENT_PANE, assertPanelConfig } from '../lib/layout.js'

test('版本单一真源与面板布局互补契约（0.65 + 0.35 = 1）', () => {
  assert.equal(version, '0.1.0')
  assert.equal(displayVersion, 'v0.1.0')
  assert.match(build, /^\d{4}-\d{2}-\d{2}$/)
  assert.equal(PANEL.businessWidth, 0.65)
  assert.equal(AGENT_PANE.default, 0.35)
  assert.equal(assertPanelConfig(PANEL), true)
})
