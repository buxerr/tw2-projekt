import { useRef, useState } from 'react'
import { hasErrors } from '../logic/validation.js'

// Stanje obrasca, provjera na klijentu, pogreške poslužitelja uz polja i zaštita od dvostruke predaje.
// Upotrebljava se u obrascu za uređaj i u obrascu za prijavu.
export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  // stanje submitting osvježi se tek nakon iscrtavanja, a ref odmah,
  // pa i dva klika u istom trenutku pošalju samo jedan zahtjev
  const submittingRef = useRef(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    // poruka uz polje nestaje čim ga korisnik počne ispravljati
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    // zaštita od dvostruke predaje: dok zahtjev traje, gumb je onemogućen, a nova predaja se zanemaruje
    if (submittingRef.current) return

    // najprije provjera na klijentu, pa tek onda zahtjev
    const clientErrors = validate(values)
    if (hasErrors(clientErrors)) {
      setErrors(clientErrors)
      setFormError('Provjerite označena polja.')
      return
    }

    setErrors({})
    setFormError(null)
    submittingRef.current = true
    setSubmitting(true)
    try {
      // nakon uspjeha obrazac se zatvara (preusmjeravanje), pa se stanje ne vraća
      await onSubmit(values)
    } catch (err) {
      // pogreške poslužitelja (npr. zauzet serijski broj) prikazuju se uz odgovarajuće polje
      setErrors(err.fields ?? {})
      setFormError(err.message)
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  return { values, errors, formError, submitting, handleChange, handleSubmit }
}
