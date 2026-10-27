// puni nazivi klasa moraju biti u kodu da bi ih Tailwind uključio u CSS
const VARIANTS = {
  info: 'border-sky-200 bg-sky-50 text-sky-900',
  danger: 'border-red-200 bg-red-50 text-red-900',
}

function Alert({ variant = 'info', children }) {
  return (
    <div
      className={`rounded-md border p-4 ${VARIANTS[variant]}`}
      role={variant === 'danger' ? 'alert' : 'status'}
    >
      {children}
    </div>
  )
}

export default Alert
