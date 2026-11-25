import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, deleteSubject, addRecord, saveHospital } from '../lib/db.mjs'

test('SQLite 真实持久化 CRUD：新建档案、写入治疗事件与化验/影像、删除真实档案保护演示档案', () => {
  const db = openStore(':memory:')
  try {
    const seeded = seedDemoData(db)
    assert.equal(seeded.profiles, 2)

    const created = createSubject(db, { name: '测试组织细胞档案', ageYears: 46, meta: '多系统 ECD · 靶向随访' })
    assert.ok(created.profileKey.startsWith('local-'))
    assert.equal(created.isDemo, false)

    const labRes = addRecord(db, {
      kind: 'lab',
      profileKey: created.profileKey,
      payload: { metricKey: 'PET_SUVMAX', date: '2026-11-23', value: 3.4, unit: 'SUV', carePhase: '维莫非尼+考比替尼期', org: '核医学科' },
    })
    assert.equal(labRes.ok, true)

    const trRes = addRecord(db, {
      kind: 'treatment',
      profileKey: created.profileKey,
      payload: { courseKind: 'braf_mek_combo', title: '维莫非尼+考比替尼维持', startDate: '2026-11-24', regimenText: '480mg bid + 40mg qd', statusText: '长期维持中' },
    })
    assert.equal(trRes.ok, true)

    const hospRes = saveHospital(db, { profileKey: created.profileKey, name: '示例血液病医院', dept: '组织细胞专病门诊', contact: '4楼' })
    assert.equal(hospRes.ok, true)

    const boot = readBootstrap(db)
    const subj = boot.profiles.find((p) => p.id === created.profileKey)
    assert.ok(subj)
    assert.equal(subj.labs.length, 1)
    assert.equal(subj.labs[0].value, 3.4)
    assert.equal(subj.treatments.length, 1)
    assert.equal(subj.treatments[0].title, '维莫非尼+考比替尼维持')
    assert.equal(subj.hospitals.length, 1)

    const denyDemo = deleteSubject(db, 'profile-a')
    assert.equal(denyDemo.deleted, null)

    const delReal = deleteSubject(db, created.profileKey)
    assert.equal(delReal.deleted, created.profileKey)
  } finally {
    closeStore(db)
  }
})
