// app/posts/[slug]/page.tsx
import { getPostBySlug, getPosts } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return { title: 'Post Not Found — Inkwell' }
  }

  return {
    title: `${post.title} — Inkwell`,
    description: post.metadata?.content?.substring(0, 160) || '',
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const author = post.metadata?.author
  const category = post.metadata?.category

  return (
    <article>
      {/* Post Header */}
      <header className="bg-ink-950 text-white">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="flex items-center gap-3 mb-6">
            <Link
              href="/"
              className="text-ink-400 hover:text-white transition-colors text-sm"
            >
              ← Back to all posts
            </Link>
            {category && (
              <>
                <span className="text-ink-600">·</span>
                <Link
                  href={`/categories/${category.slug}`}
                  className="text-accent-400 text-sm font-medium uppercase tracking-wide hover:text-accent-300 transition-colors"
                >
                  {category.title}
                </Link>
              </>
            )}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
            {post.title}
          </h1>
          {author && (
            <div className="flex items-center gap-4">
              {author.metadata?.photo && (
                <Link href={`/authors/${author.slug}`}>
                  <img
                    src={`${author.metadata.photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                    alt={author.title}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover border-2 border-ink-700"
                  />
                </Link>
              )}
              <div>
                <Link
                  href={`/authors/${author.slug}`}
                  className="font-medium text-white hover:text-accent-400 transition-colors"
                >
                  {author.metadata?.name || author.title}
                </Link>
                <p className="text-ink-400 text-sm">
                  {new Date(post.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Featured Image */}
      {post.metadata?.featured_image && (
        <div className="max-w-5xl mx-auto px-6 -mt-2">
          <img
            src={`${post.metadata.featured_image.imgix_url}?w=2000&h=1000&fit=crop&auto=format,compress`}
            alt={post.title}
            width={1000}
            height={500}
            className="w-full h-64 md:h-[480px] object-cover rounded-xl shadow-lg"
          />
        </div>
      )}

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="post-content prose prose-lg max-w-none">
          <ReactMarkdown>{post.metadata?.content || ''}</ReactMarkdown>
        </div>
      </div>

      {/* Author Card */}
      {author && (
        <div className="max-w-3xl mx-auto px-6 pb-16">
          <div className="border-t border-ink-200 pt-10">
            <Link
              href={`/authors/${author.slug}`}
              className="flex items-start gap-5 group"
            >
              {author.metadata?.photo && (
                <img
                  src={`${author.metadata.photo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                  alt={author.title}
                  width={80}
                  height={80}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover flex-shrink-0"
                />
              )}
              <div>
                <p className="text-sm text-ink-500 uppercase tracking-wide font-medium mb-1">
                  Written by
                </p>
                <p className="text-xl font-bold text-ink-950 group-hover:text-accent-600 transition-colors">
                  {author.metadata?.name || author.title}
                </p>
                {author.metadata?.bio && (
                  <p className="text-ink-600 mt-2 leading-relaxed">
                    {author.metadata.bio}
                  </p>
                )}
              </div>
            </Link>
          </div>
        </div>
      )}
    </article>
  )
}