// Zajednička provjera obrazaca. rules je objekt { polje: (vrijednost) => poruka ili null }.

// vraća objekt { polje: poruka } samo za neispravna polja; prazan objekt znači da je obrazac ispravan
export function validate(values, rules) {
  return Object.entries(rules).reduce((errors, [field, check]) => {
    const message = check(values[field])
    return message ? { ...errors, [field]: message } : errors
  }, {})
}

// polje čija je poruka uklonjena (undefined) više se ne broji kao pogreška
export function hasErrors(errors) {
  return Object.values(errors).some(Boolean)
}
