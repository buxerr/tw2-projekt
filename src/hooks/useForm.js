import { useState } from 'react'
import { hasErrors } from '../logic/validation.js'

// Unos i provjera na klijentu; upotrebljava se u obrascu za uređaj i u obrascu za prijavu.
// Tijek zahtjeva i pogreška poslužitelja (serverError) su u središnjem stanju, a hook ih samo
// povezuje s porukama uz polja, da isti podatak ne postoji i u storeu i u komponenti.
export function useForm({ initialValues, validate, onSubmit, serverError, onServerErrorReset }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    // poruka uz polje nestaje čim ga korisnik počne ispravljati, a stari odgovor poslužitelja više ne vrijedi
    setErrors((current) => ({ ...current, [name]: undefined }))
    if (serverError) onServerErrorReset()
  }

  function handleSubmit(event) {
    event.preventDefault()
    // najprije provjera na klijentu; zahtjev se šalje tek kad je unos ispravan
    const clientErrors = validate(values)
    setErrors(clientErrors)
    if (!hasErrors(clientErrors)) onSubmit(values)
  }

  // poruka uz polje: najprije ona s klijenta, zatim ona koju je poslužitelj vratio za to polje
  const fieldError = (name) => errors[name] ?? serverError?.fields?.[name]
  const formError = hasErrors(errors) ? 'Provjerite označena polja.' : serverError?.message

  return { values, handleChange, handleSubmit, fieldError, formError }
}
