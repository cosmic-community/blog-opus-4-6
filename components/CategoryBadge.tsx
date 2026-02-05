import Link from 'next/link'
import type { Category } from '@/types'

interface CategoryBadgeProps {
  category: Category
  isActive?: boolean
}

export default function CategoryBadge({ category, isActive = false }: CategoryBadgeProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className={`
        inline-block px-4 py-1.5 rounded-full text-sm font-medium transition-colors
        ${
          isActive
            ? 'bg-accent-600 text-white'
            : 'bg-ink-100 text-ink-700 hover:bg-accent-100 hover:text-accent-700'
        }
      `}
    >
      {category.metadata?.name || category.title}
    </Link>
  )
}