// Testovi provjere obrazaca za uređaj i za prijavu.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { EMPTY_DEVICE, toDevicePayload, toFormValues, validateDevice } from '../src/logic/deviceForm.js'
import { EMPTY_LOGIN, toCredentials, validateLogin } from '../src/logic/loginForm.js'
import { hasErrors } from '../src/logic/validation.js'

const VALID_DEVICE = Object.freeze({ clientId: '3', type: 'laptop', brand: ' Lenovo ', model: 'ThinkPad', serialNumber: 'AB12CD34' })

test('validateDevice za prazan obrazac vraća poruku za svako polje', () => {
  assert.deepEqual(Object.keys(validateDevice(EMPTY_DEVICE)), ['clientId', 'type', 'brand', 'model', 'serialNumber'])
})

test('validateDevice provjerava duljinu proizvođača i oblik serijskog broja', () => {
  const errors = validateDevice({ ...VALID_DEVICE, brand: 'A', serialNumber: 'abc123' })
  assert.equal(errors.brand, 'Proizvođač mora imati od 2 do 40 znakova.')
  assert.equal(errors.serialNumber, 'Serijski broj sadrži 8 do 14 velikih slova i znamenaka.')
  assert.deepEqual(validateDevice(VALID_DEVICE), {})
})

test('toDevicePayload pretvara clientId u broj i skraćuje tekst; toFormValues radi obrnuto', () => {
  assert.deepEqual(toDevicePayload(VALID_DEVICE), {
    clientId: 3,
    type: 'laptop',
    brand: 'Lenovo',
    model: 'ThinkPad',
    serialNumber: 'AB12CD34',
  })
  const device = { id: 7, clientId: 3, type: 'phone', brand: 'Apple', model: 'iPhone', serialNumber: 'X1234567', client: {} }
  assert.deepEqual(toFormValues(device), { clientId: '3', type: 'phone', brand: 'Apple', model: 'iPhone', serialNumber: 'X1234567' })
})

test('validateLogin traži ispravnu adresu e-pošte i lozinku', () => {
  assert.deepEqual(validateLogin(EMPTY_LOGIN), { email: 'Unesite adresu e-pošte.', password: 'Unesite lozinku.' })
  assert.deepEqual(validateLogin({ email: 'a@b', password: 'x' }), { email: 'Unesite ispravnu adresu e-pošte.' })
  assert.deepEqual(toCredentials({ email: ' test@servis.hr ', password: ' tajna' }), { email: 'test@servis.hr', password: ' tajna' })
})

test('hasErrors ne broji polja čija je poruka uklonjena', () => {
  assert.equal(hasErrors({}), false)
  assert.equal(hasErrors({ brand: undefined }), false)
  assert.equal(hasErrors({ brand: 'Unesite proizvođača.' }), true)
})
