// Čiste funkcije nad popisom uređaja. Nijedna ne mijenja popis koji primi, nego vraća novi.

export function searchDevices(devices, term) {
  const needle = term.trim().toLowerCase()
  if (!needle) return devices
  return devices.filter((device) =>
    [device.brand, device.model, device.serialNumber, device.client?.name].some((value) =>
      (value ?? '').toLowerCase().includes(needle),
    ),
  )
}

export function filterByType(devices, type) {
  return type ? devices.filter((device) => device.type === type) : devices
}
