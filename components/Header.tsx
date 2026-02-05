import Link from 'next/link'
import { getCategories } from '@/lib/cosmic'

export default async function Header() {
  const categories = await getCategories()

  return (
    <header className="bg-white border-b border-ink-100 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">✒️</span>
            <span className="text-xl font-bold text-ink-950 group-hover:text-accent-600 transition-colors">
              Inkwell
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-ink-600 hover:text-ink-950 transition-colors text-sm font-medium"
            >
              Home
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="text-ink-600 hover:text-ink-950 transition-colors text-sm font-medium"
              >
                {category.title}
              </Link>
            ))}
          </nav>

          {/* Mobile menu hint */}
          <div className="md:hidden flex items-center gap-4">
            {categories.slice(0, 2).map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="text-ink-600 hover:text-ink-950 transition-colors text-xs font-medium"
              >
                {category.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}