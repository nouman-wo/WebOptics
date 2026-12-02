import { Link } from 'react-router-dom'
import { LuHouse } from 'react-icons/lu'

export default function NotFound() {
  return (
    <>
      <title>Page Not Found | WebOptics</title>
      <h1>Page not found</h1>
      <Link to="/" className="action-motion type-action mt-4 inline-flex min-h-11 items-center gap-2 primary-button px-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
        <LuHouse aria-hidden="true" className="size-4" /> Back to home
      </Link>
    </>
  )
}
