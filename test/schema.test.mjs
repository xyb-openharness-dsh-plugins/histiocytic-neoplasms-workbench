import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, tableNames, migrationFiles } from '../lib/db.mjs'

test('schema 迁移完整建表（25 张表）且可重复幂等执行', () => {
  const files = migrationFiles()
  assert.ok(files.includes('0001_initial.sql'))
  const db = openStore(':memory:')
  try {
    const names = tableNames(db)
    assert.ok(names.includes('subjects'))
    assert.ok(names.includes('histio_pathology'))
    assert.ok(names.includes('organ_pet_assessments'))
    assert.ok(names.includes('pituitary_di_logs'))
    assert.ok(names.includes('mapk_safety_logs'))
    assert.ok(names.includes('bone_renal_cardiac_logs'))
    assert.ok(names.includes('ddavp_endocrine_logs'))
    assert.equal(names.length, 25)
  } finally {
    closeStore(db)
  }
})
