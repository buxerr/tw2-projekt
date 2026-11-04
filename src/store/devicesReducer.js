// Popis uređaja u središnjem stanju, ujedno i keš. status prati dohvat:
// 'idle' (keša nema), 'loading' (u tijeku), 'succeeded' (uspjeh) ili 'failed' (neuspjeh).

export const initialDevicesState = { items: [], status: 'idle', error: null }

export function devicesReducer(state, action) {
  switch (action.type) {
    case 'loadStarted':
      return { ...state, status: 'loading', error: null }
    case 'loadSucceeded':
      return { items: action.items, status: 'succeeded', error: null }
    case 'loadFailed':
      return { ...state, status: 'failed', error: action.error }
    // nakon izmjene keš više ne odgovara poslužitelju, pa se poništava i popis se sljedeći put dohvaća ponovno
    case 'invalidated':
      return initialDevicesState
    default:
      throw new Error(`Nepoznata radnja: ${action.type}`)
  }
}
