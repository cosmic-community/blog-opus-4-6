import Link from 'next/link'
import type { Post } from '@/types'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const author = post.metadata?.author
  const category = post.metadata?.category
  const featuredImage = post.metadata?.featured_image

  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article className="h-full flex flex-col">
        {/* Image */}
        {featuredImage && (
          <div className="overflow-hidden rounded-xl mb-4">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
              alt={post.title}
              width={400}
              height={250}
              className="w-full h-52 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}

        {/* Content */}
        <div className="flex-1 flex flex-col">
          {category && (
            <span className="text-accent-600 text-xs font-semibold uppercase tracking-wider mb-2">
              {category.title}
            </span>
          )}
          <h3 className="text-lg font-bold text-ink-950 mb-3 group-hover:text-accent-600 transition-colors leading-snug">
            {post.title}
          </h3>

          {/* Author & Date */}
          <div className="mt-auto flex items-center gap-3 pt-4">
            {author?.metadata?.photo && (
              <img
                src={`${author.metadata.photo.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                alt={author.title}
                width={32}
                height={32}
                className="w-8 h-8 rounded-full object-cover"
              />
            )}
            <div className="text-sm">
              {author && (
                <p className="font-medium text-ink-800">
                  {author.metadata?.name || author.title}
                </p>
              )}
              <p className="text-ink-500">
                {new Date(post.created_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}