import { useContext } from 'react'
import { DevicesContext } from '../store/devicesContext.js'

// popis uređaja iz središnjeg stanja i radnje nad njim; upotrebljava se na popisu, detalju, obrascu i u DeviceActions
export function useDevices() {
  const devices = useContext(DevicesContext)
  if (!devices) throw new Error('useDevices se može upotrijebiti samo unutar DevicesProvidera.')
  return devices
}
