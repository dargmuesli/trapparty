// run with `node --test server/twin.test.ts`
import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  TWIN_CONFIG_DEFAULT as config,
  twinAssign,
  twinClueAdd,
  twinPairsOpen,
  twinPartner,
  twinScan,
  twinStateCreate,
  twinView,
} from './utils/twin.ts'

test('gives arrival clues and reveals the initial later', () => {
  const { assign, state } = setup(config.poolMin)
  for (const [i, p] of Object.values(state.players).entries()) p.arrivedAt = i
  assign(0)
  const pair = twinPairsOpen(state, 'p0')[0]!
  const partner = state.players[twinPartner(pair, 'p0')]!
  const twinFind = (now: number) =>
    twinView({ guestId: 'p0', now, state }).twins.find((t) => t.id === pair.id)!

  twinClueAdd({
    scanned: { arrivedAt: 0.5, name: 'X' },
    scannerId: 'p0',
    state,
  })
  assert.deepEqual(twinFind(0).clues[0], {
    name: 'X',
    relation: partner.arrivedAt! < 0.5 ? 'earlier' : 'later',
  })
  assert.equal(twinFind(0).initial, undefined)
  assert.equal(twinFind(config.initialAfterMs).initial, partner.name.charAt(0))
})

const setup = (count: number, now = 0) => {
  const state = twinStateCreate()
  for (let i = 0; i < count; i++)
    state.players[`p${i}`] = {
      guestId: `p${i}`,
      name: `P${i}`,
      arrivedAt: 0,
      searching: true,
      seenAt: now,
    }
  let id = 0
  const assign = (at: number) =>
    twinAssign({ idCreate: () => `t${id++}`, now: at, state })
  return { assign, state }
}

test('waits for the minimum pool', () => {
  const { assign, state } = setup(config.poolMin - 1)
  assert.equal(assign(0).length, 0)
  state.players.late = {
    guestId: 'late',
    name: 'Late',
    arrivedAt: 0,
    searching: true,
    seenAt: 0,
  }
  assert.ok(assign(0).length > 0)
  for (const guestId of Object.keys(state.players))
    assert.ok(twinPairsOpen(state, guestId).length >= 1, guestId)
})

test('never pairs players who scanned each other', () => {
  const { assign, state } = setup(config.poolMin)
  twinScan({ now: 0, scannedId: 'p0', scannerId: 'p1', state })
  assign(0)
  assert.ok(
    !twinPairsOpen(state, 'p0').some((p) => twinPartner(p, 'p0') === 'p1'),
  )
})

test('matches twins and stops their search', () => {
  const { assign, state } = setup(config.poolMin)
  assign(0)
  const pair = twinPairsOpen(state, 'p0')[0]!
  const partner = twinPartner(pair, 'p0')
  const other = Object.keys(state.players).find(
    (id) => id !== 'p0' && id !== partner,
  )!
  if (!twinPairsOpen(state, 'p0').some((p) => twinPartner(p, 'p0') === other))
    assert.equal(
      twinScan({ now: 1, scannedId: other, scannerId: 'p0', state }),
      undefined,
    )
  assert.equal(
    twinScan({ now: 2, scannedId: partner, scannerId: 'p0', state }),
    pair,
  )
  assert.equal(state.players.p0!.searching, false)
  assert.equal(state.players[partner]!.searching, false)
})

test('re-pairs after inactivity, keeps the old twin findable, caps the backlog', () => {
  const { assign, state } = setup(config.poolMin + 4)
  assign(0)
  const first = twinPairsOpen(state, 'p0')[0]!
  const dropped = twinPartner(first, 'p0')

  // everyone but the dropped twin keeps interacting
  const later = config.inactiveAfterMs + 1
  for (const p of Object.values(state.players))
    if (p.guestId !== dropped) p.seenAt = later
  assign(later)

  const open = twinPairsOpen(state, 'p0')
  assert.ok(open.length >= 2)
  assert.ok(open.includes(first))

  // the returning twin can still be found
  state.players[dropped]!.seenAt = later
  assert.equal(
    twinScan({ now: later, scannedId: 'p0', scannerId: dropped, state }),
    first,
  )

  for (const guestId of Object.keys(state.players))
    assert.ok(twinPairsOpen(state, guestId).length <= config.openMax)
})
