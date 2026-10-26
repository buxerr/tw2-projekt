import { http } from './http.js'

// svi uređaji odjednom; pretraga, filtriranje, sortiranje i stranicanje rade se na klijentu
export const getDevices = () => http.get('/devices?_embed=client')

export const getDevice = (id) => http.get(`/devices/${id}?_embed=client`)

// uz svaki nalog dolazi i usluga, zbog cijene
export const getDeviceWorkOrders = (id) => http.get(`/devices/${id}/work-orders?_embed=service`)

export const createDevice = (device) => http.post('/devices', device)

export const updateDevice = (id, device) => http.put(`/devices/${id}`, device)

export const deleteDevice = (id) => http.delete(`/devices/${id}`)
