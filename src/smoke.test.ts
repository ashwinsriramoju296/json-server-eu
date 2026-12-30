import assert from 'node:assert/strict'
import test from 'node:test'

import { Low, Memory } from 'lowdb'
import type { Data } from './service.ts'

import { createApp } from './app.ts'

test('json-server-eu smoke', () => {
  const db = new Low<Data>(new Memory<Data>(), {})
  db.data = { posts: [{ id: '1', title: 'EU' }] }
  const app = createApp(db, {})
  console.log('json-server-eu smoke: OK')
  assert.ok(app)
})
