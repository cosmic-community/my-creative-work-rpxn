import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-ink/10 bg-cream/80 backdrop-blur sticky top-0 z-40">
      <div className="container-page flex items-center justify-between h-16">
        <Link href="/" className="font-display text-xl font-bold tracking-tight">
          My Creative Work
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-accent transition-colors">
            Home
          </Link>
          <Link href="/projects" className="hover:text-accent transition-colors">
            Projects
          </Link>
          <Link href="/about" className="hover:text-accent transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-accent transition-colors">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}