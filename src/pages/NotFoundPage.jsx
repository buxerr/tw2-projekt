import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section className="py-10 text-center">
      <h1 className="mb-2 text-2xl font-semibold">Stranica ne postoji</h1>
      <p className="mb-6 text-gray-600">Adresa koju ste upisali ne postoji ili je promijenjena.</p>
      <Link
        to="/devices"
        className="rounded-md bg-sky-700 px-4 py-2 text-sm font-medium text-white hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        Natrag na popis uređaja
      </Link>
    </section>
  )
}

export default NotFoundPage
