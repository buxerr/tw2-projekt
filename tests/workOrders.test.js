// Testovi izračuna i grupiranja radnih naloga te oblikovanja datuma i cijena.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countByStatus, sortByReceivedDesc, totalPrice } from '../src/logic/workOrders.js'
import { formatDate, formatPrice } from '../src/logic/format.js'

const ORDERS = Object.freeze([
  { id: 1, status: 'done', receivedAt: '2026-01-10', service: { price: 60 } },
  { id: 2, status: 'cancelled', receivedAt: '2026-03-02', service: { price: 100 } },
  { id: 3, status: 'done', receivedAt: '2026-02-20', service: { price: 40 } },
  { id: 4, status: 'received', receivedAt: '2026-03-15', service: null },
])

test('totalPrice zbraja cijene bez otkazanih naloga i naloga bez usluge', () => {
  assert.equal(totalPrice(ORDERS), 100)
  assert.equal(totalPrice([]), 0)
})

test('countByStatus grupira naloge po statusu', () => {
  assert.deepEqual(countByStatus(ORDERS), { done: 2, cancelled: 1, received: 1 })
})

test('sortByReceivedDesc stavlja najnoviji nalog prvi i ne mijenja ulazni popis', () => {
  assert.deepEqual(sortByReceivedDesc(ORDERS).map((o) => o.id), [4, 2, 3, 1])
  assert.deepEqual(ORDERS.map((o) => o.id), [1, 2, 3, 4])
})

test('formatDate i formatPrice daju hrvatski oblik', () => {
  assert.equal(formatDate('2026-03-14'), '14. 3. 2026.')
  assert.equal(formatDate(null), '—')
  assert.match(formatPrice(60), /^60,00\s€$/)
})
