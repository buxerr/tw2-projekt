// Testovi čistih funkcija nad popisom uređaja; pokreću se naredbom npm test, bez iscrtavanja komponenata.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { filterByType, findDevice, searchDevices, sortDevices } from '../src/logic/devices.js'
import { paginate } from '../src/logic/pagination.js'
import { toggleSort } from '../src/logic/sorting.js'

// Object.freeze: pokušaj izmjene ulaznog popisa bacio bi pogrešku
const DEVICES = Object.freeze([
  { id: 1, type: 'phone', brand: 'Samsung', model: 'Galaxy S24', serialNumber: 'SAM00001', client: { name: 'Ana Horvat' } },
  { id: 2, type: 'laptop', brand: 'Apple', model: 'MacBook Air', serialNumber: 'APL00002', client: { name: 'Željko Babić' } },
  { id: 3, type: 'laptop', brand: 'Lenovo', model: 'ThinkPad', serialNumber: 'LEN00003', client: { name: 'Črnja d.o.o.' } },
])

test('searchDevices traži po proizvođaču, modelu, serijskom broju i klijentu, bez obzira na velika slova', () => {
  assert.deepEqual(searchDevices(DEVICES, 'thinkpad').map((d) => d.id), [3])
  assert.deepEqual(searchDevices(DEVICES, 'apl0').map((d) => d.id), [2])
  assert.deepEqual(searchDevices(DEVICES, 'horvat').map((d) => d.id), [1])
  assert.equal(searchDevices(DEVICES, '   '), DEVICES)
})

test('filterByType vraća samo odabranu vrstu, a bez vrste cijeli popis', () => {
  assert.deepEqual(filterByType(DEVICES, 'laptop').map((d) => d.id), [2, 3])
  assert.equal(filterByType(DEVICES, ''), DEVICES)
})

test('sortDevices sortira po hrvatskoj abecedi u oba smjera i vraća novi popis', () => {
  assert.deepEqual(sortDevices(DEVICES, { key: 'brand', direction: 'asc' }).map((d) => d.brand), ['Apple', 'Lenovo', 'Samsung'])
  assert.deepEqual(sortDevices(DEVICES, { key: 'brand', direction: 'desc' }).map((d) => d.brand), ['Samsung', 'Lenovo', 'Apple'])
  // Č dolazi iza C, a Ž na kraju abecede
  assert.deepEqual(sortDevices(DEVICES, { key: 'client', direction: 'asc' }).map((d) => d.id), [1, 3, 2])
  assert.notEqual(sortDevices(DEVICES, { key: 'brand', direction: 'asc' }), DEVICES)
})

test('findDevice pronalazi uređaj po id-u iz adrese (tekst) ili vraća undefined', () => {
  assert.equal(findDevice(DEVICES, '2').brand, 'Apple')
  assert.equal(findDevice(DEVICES, '99'), undefined)
})

test('paginate vraća traženu stranicu i stranicu izvan raspona svodi na zadnju', () => {
  const items = Array.from({ length: 25 }, (_, index) => index + 1)
  assert.deepEqual(paginate(items, 2, 10), { items: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], page: 2, totalPages: 3 })
  assert.deepEqual(paginate(items, 9, 10).page, 3)
  assert.deepEqual(paginate([], 1, 10), { items: [], page: 1, totalPages: 1 })
})

test('toggleSort mijenja smjer na istom stupcu, a novi stupac sortira uzlazno', () => {
  assert.deepEqual(toggleSort({ key: 'brand', direction: 'asc' }, 'brand'), { key: 'brand', direction: 'desc' })
  assert.deepEqual(toggleSort({ key: 'brand', direction: 'desc' }, 'model'), { key: 'model', direction: 'asc' })
})
