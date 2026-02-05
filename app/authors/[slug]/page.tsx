// app/authors/[slug]/page.tsx
import { getAuthorBySlug, getPostsByAuthor } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import PostCard from '@/components/PostCard'
import Link from 'next/link'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    return { title: 'Author Not Found — Inkwell' }
  }

  return {
    title: `${author.metadata?.name || author.title} — Inkwell`,
    description: author.metadata?.bio || `Articles by ${author.title}`,
  }
}

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)

  return (
    <div>
      {/* Author Header */}
      <section className="bg-ink-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <Link
            href="/"
            className="text-ink-400 hover:text-white transition-colors text-sm mb-8 inline-block"
          >
            ← Back to home
          </Link>
          <div className="flex flex-col md:flex-row items-start gap-8">
            {author.metadata?.photo && (
              <img
                src={`${author.metadata.photo.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
                alt={author.title}
                width={120}
                height={120}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-ink-700 flex-shrink-0"
              />
            )}
            <div>
              <p className="text-accent-400 text-sm font-medium uppercase tracking-wide mb-2">
                Author
              </p>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                {author.metadata?.name || author.title}
              </h1>
              {author.metadata?.bio && (
                <p className="text-ink-300 text-lg max-w-2xl leading-relaxed">
                  {author.metadata.bio}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Author Posts */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-ink-950 mb-2">
          Published Articles
        </h2>
        <p className="text-ink-500 mb-10">
          {posts.length} {posts.length === 1 ? 'article' : 'articles'} by{' '}
          <span className="font-medium text-ink-900">
            {author.metadata?.name || author.title}
          </span>
        </p>
        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-ink-500 text-lg">No published articles yet.</p>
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