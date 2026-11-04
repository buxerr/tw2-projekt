import { useCallback, useReducer, useRef } from 'react'
import * as devicesService from '../services/devicesService.js'
import { DevicesContext } from './devicesContext.js'
import { devicesReducer, initialDevicesState } from './devicesReducer.js'

// Središnje stanje popisa uređaja. Popis dijele zasloni (popis, a izmjene na obrascu i detalju ga mijenjaju),
// pa je ovdje, a ne u stranici. Dohvaćeni popis služi kao keš dok ga izmjena ne poništi.
function DevicesProvider({ children }) {
  const [state, dispatch] = useReducer(devicesReducer, initialDevicesState)
  // broj zadnjeg dohvata: odgovor na stariji dohvat stiže prekasno i zanemaruje se
  const latestRequest = useRef(0)

  // useCallback: funkcija ostaje ista između iscrtavanja, pa je efekt na popisu može imati među ovisnostima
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

  // izmjene prolaze kroz store: nakon uspjeha keš se poništava, a pogreška ide do obrasca koji ju prikazuje
  async function createDevice(device) {
    const saved = await devicesService.createDevice(device)
    dispatch({ type: 'invalidated' })
    return saved
  }

  async function updateDevice(id, device) {
    const saved = await devicesService.updateDevice(id, device)
    dispatch({ type: 'invalidated' })
    return saved
  }

  async function deleteDevice(id) {
    await devicesService.deleteDevice(id)
    dispatch({ type: 'invalidated' })
  }

  const value = { ...state, loadDevices, createDevice, updateDevice, deleteDevice }

  return <DevicesContext value={value}>{children}</DevicesContext>
}

export default DevicesProvider
