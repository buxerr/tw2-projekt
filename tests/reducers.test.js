// Testovi reducera središnjeg stanja; reducer je čista funkcija (stanje, radnja) -> novo stanje.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { authReducer, initialAuthState } from '../src/store/authReducer.js'
import { devicesReducer, initialDevicesState } from '../src/store/devicesReducer.js'

test('devicesReducer prati dohvat popisa: u tijeku, uspjeh, neuspjeh', () => {
  const loading = devicesReducer(initialDevicesState, { type: 'loadStarted' })
  assert.equal(loading.status, 'loading')
  const loaded = devicesReducer(loading, { type: 'loadSucceeded', items: [{ id: 1 }] })
  assert.deepEqual([loaded.status, loaded.items], ['succeeded', [{ id: 1 }]])
  const failed = devicesReducer(loading, { type: 'loadFailed', error: 'Poslužitelj nije dostupan.' })
  assert.deepEqual([failed.status, failed.error], ['failed', 'Poslužitelj nije dostupan.'])
})

test('devicesReducer prati izmjenu, a uspješna izmjena poništava keš', () => {
  const loaded = Object.freeze({ ...initialDevicesState, items: [{ id: 1 }], status: 'succeeded' })
  const pending = devicesReducer(loaded, { type: 'mutationStarted' })
  assert.equal(pending.mutationStatus, 'pending')
  const done = devicesReducer(pending, { type: 'mutationSucceeded' })
  assert.deepEqual([done.items, done.status, done.mutationStatus], [[], 'idle', 'succeeded'])
  const error = { message: 'Podaci nisu ispravni.', fields: { serialNumber: 'Uređaj s tim serijskim brojem već postoji.' } }
  const failed = devicesReducer(pending, { type: 'mutationFailed', error })
  assert.deepEqual([failed.mutationStatus, failed.mutationError, failed.items], ['failed', error, [{ id: 1 }]])
  assert.deepEqual(devicesReducer(failed, { type: 'mutationReset' }).mutationStatus, 'idle')
})

test('authReducer prati provjeru i zahtjev za prijavu te istek', () => {
  assert.equal(initialAuthState(true).status, 'checking')
  assert.equal(initialAuthState(false).status, 'guest')
  const guest = Object.freeze(initialAuthState(false))
  const pending = authReducer(guest, { type: 'loginStarted' })
  assert.equal(pending.loginStatus, 'pending')
  const failed = authReducer(pending, { type: 'loginFailed', error: { message: 'Neispravna adresa e-pošte ili lozinka.' } })
  assert.deepEqual([failed.status, failed.loginStatus], ['guest', 'failed'])
  const user = { id: 3, name: 'Ispitni korisnik' }
  const loggedIn = authReducer(pending, { type: 'loggedIn', user })
  assert.deepEqual([loggedIn.status, loggedIn.user, loggedIn.loginStatus], ['authenticated', user, 'succeeded'])
  const expired = authReducer(loggedIn, { type: 'expired' })
  assert.deepEqual([expired.status, expired.user, expired.expired], ['guest', null, true])
})

test('nepoznata radnja baca pogrešku', () => {
  assert.throws(() => devicesReducer(initialDevicesState, { type: 'nepostojeca' }))
  assert.throws(() => authReducer(initialAuthState(false), { type: 'nepostojeca' }))
})
