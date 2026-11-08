// Popis uređaja u središnjem stanju, ujedno i keš. status prati dohvat popisa:
// 'idle' (keša nema), 'loading' (u tijeku), 'succeeded' (uspjeh) ili 'failed' (neuspjeh).
// mutationStatus isto tako prati izmjenu (unos, izmjena ili brisanje), a mutationError je { message, fields }.

export const initialDevicesState = {
  items: [],
  status: 'idle',
  error: null,
  mutationStatus: 'idle',
  mutationError: null,
}

export function devicesReducer(state, action) {
  switch (action.type) {
    case 'loadStarted':
      return { ...state, status: 'loading', error: null }
    case 'loadSucceeded':
      return { ...state, items: action.items, status: 'succeeded', error: null }
    case 'loadFailed':
      return { ...state, status: 'failed', error: action.error }
    case 'mutationStarted':
      return { ...state, mutationStatus: 'pending', mutationError: null }
    // nakon izmjene keš više ne odgovara poslužitelju, pa se poništava (status 'idle') i popis se dohvaća ponovno
    case 'mutationSucceeded':
      return { ...state, items: [], status: 'idle', error: null, mutationStatus: 'succeeded', mutationError: null }
    case 'mutationFailed':
      return { ...state, mutationStatus: 'failed', mutationError: action.error }
    case 'mutationReset':
      return { ...state, mutationStatus: 'idle', mutationError: null }
    default:
      throw new Error(`Nepoznata radnja: ${action.type}`)
  }
}
