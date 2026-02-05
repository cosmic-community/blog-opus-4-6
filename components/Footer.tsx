import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-ink-950 text-ink-400">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl">✒️</span>
            <span className="text-lg font-bold text-white">Inkwell</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="text-ink-400 hover:text-white transition-colors text-sm"
            >
              Home
            </Link>
          </nav>
          <p className="text-sm text-ink-500">
            © {currentYear} Inkwell. Powered by{' '}
            <a
              href="https://www.cosmicjs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-400 hover:text-accent-300 transition-colors"
            >
              Cosmic
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}