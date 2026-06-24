import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="py-32 text-center container-page">
      <h1 className="font-display text-6xl font-bold mb-4">404</h1>
      <p className="text-ink/60 mb-8">This page could not be found.</p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-cream font-semibold hover:bg-accent-dark transition-colors"
      >
        Back home
      </Link>
    </div>
  )
}