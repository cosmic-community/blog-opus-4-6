// app/categories/[slug]/page.tsx
import { getCategoryBySlug, getPostsByCategory, getCategories } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import PostCard from '@/components/PostCard'
import CategoryBadge from '@/components/CategoryBadge'
import Link from 'next/link'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    return { title: 'Category Not Found — Inkwell' }
  }

  return {
    title: `${category.title} — Inkwell`,
    description: category.metadata?.description || `Posts in ${category.title}`,
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params
  const [category, allCategories] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
  ])

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)

  return (
    <div>
      {/* Header */}
      <section className="bg-ink-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <Link
            href="/"
            className="text-ink-400 hover:text-white transition-colors text-sm mb-6 inline-block"
          >
            ← Back to home
          </Link>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            {category.metadata?.name || category.title}
          </h1>
          {category.metadata?.description && (
            <p className="text-ink-300 text-lg max-w-2xl">
              {category.metadata.description}
            </p>
          )}
        </div>
      </section>

      {/* Category Nav */}
      <section className="border-b border-ink-100">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-ink-500 text-sm font-medium uppercase tracking-wide">
              Categories:
            </span>
            {allCategories.map((cat) => (
              <CategoryBadge
                key={cat.id}
                category={cat}
                isActive={cat.slug === slug}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <p className="text-ink-500 mb-8">
          {posts.length} {posts.length === 1 ? 'article' : 'articles'} in{' '}
          <span className="font-medium text-ink-900">{category.title}</span>
        </p>
        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-ink-500 text-lg">No posts in this category yet.</p>
            <Link
              href="/"
              className="text-accent-600 hover:text-accent-700 font-medium mt-4 inline-block"
            >
              ← Browse all posts
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}