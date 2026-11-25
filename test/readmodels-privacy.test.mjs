import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, bootstrapForExit, readDerivedStatus } from '../lib/db.mjs'

test('私密记录三出口隔离（dashboard / export / ai 全部剔除 is_private=1）', () => {
  const db = openStore(':memory:')
  try {
    seedDemoData(db)
    for (const exit of ['dashboard', 'export', 'ai']) {
      const b = bootstrapForExit(db, exit)
      for (const p of b.profiles) {
        assert.equal(p.feelings.length, 0, `${exit} 出口仍残留私密感受`)
        assert.ok(p.privateCount >= 1)
      }
    }
    const status = readDerivedStatus(db, 'profile-b', '2026-11-25')
    assert.equal(status.latestPetSuvmax, 2.3)
    assert.equal(status.latestCfdnaVaf, 0.12)
    assert.ok(status.privateCount >= 2)
  } finally {
    closeStore(db)
  }
})
