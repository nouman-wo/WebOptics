import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <title>Page Not Found | WebOptics</title>
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <Link to="/" className="mt-4 inline-block underline">Back to home</Link>
    </>
  )
}
