import { useCallback, useEffect, useReducer, useRef } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import * as devicesService from '../services/devicesService.js'
import { DevicesContext } from './devicesContext.js'
import { devicesReducer, initialDevicesState } from './devicesReducer.js'

// Središnje stanje uređaja. Popis upotrebljavaju popis, detalj i obrazac, a izmjene ga mijenjaju,
// pa je ovdje, a ne u stranici. Dohvaćeni popis služi kao keš dok ga izmjena ne poništi.
function DevicesProvider({ children }) {
  const [state, dispatch] = useReducer(devicesReducer, initialDevicesState)
  const { status: authStatus } = useAuth()
  // broj zadnjeg dohvata: odgovor na stariji dohvat stiže prekasno i zanemaruje se
  const latestRequest = useRef(0)
  // zaštita od dvostruke predaje za sve izmjene na jednom mjestu: ref se postavlja odmah,
  // a stanje tek nakon iscrtavanja, pa i dva klika u istom trenutku pošalju samo jedan zahtjev
  const mutationPending = useRef(false)

  // useCallback: funkcija ostaje ista između iscrtavanja, pa može biti ovisnost efekta
  const loadDevices = useCallback(async () => {
    latestRequest.current += 1
    const requestId = latestRequest.current
    dispatch({ type: 'loadStarted' })
    try {
      const items = await devicesService.getDevices()
      if (requestId === latestRequest.current) dispatch({ type: 'loadSucceeded', items })
    } catch (err) {
      if (requestId === latestRequest.current) dispatch({ type: 'loadFailed', error: err.message })
    }
  }, [])

  // keš: popis se dohvaća samo kad ga nema (pri pokretanju i nakon izmjene), a ne pri svakom ulasku na zaslon.
  // Čeka se kraj provjere prijave, da zahtjev ne ode sa zastarjelim tokenom.
  useEffect(() => {
    if (authStatus !== 'checking' && state.status === 'idle') loadDevices()
  }, [authStatus, state.status, loadDevices])

  // izmjene prolaze kroz store, koji prati njihov tijek; vraća { ok, data }, a pogreška ostaje u stanju
  async function runMutation(request) {
    if (mutationPending.current) return { ok: false }
    mutationPending.current = true
    dispatch({ type: 'mutationStarted' })
    try {
      const data = await request()
      // dohvat popisa koji je možda još u tijeku vratio bi stanje od prije izmjene, pa se zanemaruje
      latestRequest.current += 1
      dispatch({ type: 'mutationSucceeded' })
      return { ok: true, data }
    } catch (err) {
      dispatch({ type: 'mutationFailed', error: { message: err.message, fields: err.fields } })
      return { ok: false }
    } finally {
      mutationPending.current = false
    }
  }

  const createDevice = (device) => runMutation(() => devicesService.createDevice(device))
  const updateDevice = (id, device) => runMutation(() => devicesService.updateDevice(id, device))
  const deleteDevice = (id) => runMutation(() => devicesService.deleteDevice(id))
  // stara pogreška izmjene briše se kad korisnik ispravlja unos ili napusti zaslon
  const resetMutation = useCallback(() => dispatch({ type: 'mutationReset' }), [])

  const value = { ...state, loadDevices, createDevice, updateDevice, deleteDevice, resetMutation }

  return <DevicesContext value={value}>{children}</DevicesContext>
}

export default DevicesProvider
