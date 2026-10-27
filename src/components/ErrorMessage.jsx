import Alert from './Alert.jsx'

function ErrorMessage({ message, onRetry }) {
  return (
    <Alert variant="danger">
      <p className="mb-3">{message}</p>
      {onRetry && (
        <button
          type="button"
          className="rounded-md border border-red-300 px-3 py-1 text-sm font-medium hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          onClick={onRetry}
        >
          Pokušaj ponovno
        </button>
      )}
    </Alert>
  )
}

export default ErrorMessage
