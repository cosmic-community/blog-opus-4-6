import { getPosts, getCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import CategoryBadge from '@/components/CategoryBadge'
import Link from 'next/link'

export default async function HomePage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()])

  const featuredPost = posts[0]
  const remainingPosts = posts.slice(1)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-ink-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <p className="text-accent-400 font-medium tracking-wide uppercase text-sm mb-4">
            Welcome to Inkwell
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Stories that inspire,
            <br />
            <span className="text-accent-400">ideas that matter.</span>
          </h1>
          <p className="text-ink-300 text-lg md:text-xl max-w-2xl mx-auto">
            Explore thoughtful articles on technology, travel, and everything in between — crafted by passionate writers.
          </p>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="border-b border-ink-100">
          <div className="max-w-6xl mx-auto px-6 py-6">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-ink-500 text-sm font-medium uppercase tracking-wide">
                Browse:
              </span>
              {categories.map((category) => (
                <CategoryBadge key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Post */}
      {featuredPost && (
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-8">
          <p className="text-accent-600 font-medium text-sm uppercase tracking-wide mb-6">
            Featured Article
          </p>
          <Link href={`/posts/${featuredPost.slug}`} className="group block">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {featuredPost.metadata?.featured_image && (
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={`${featuredPost.metadata.featured_image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                    alt={featuredPost.title}
                    width={600}
                    height={400}
                    className="w-full h-72 md:h-96 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div>
                {featuredPost.metadata?.category && (
                  <span className="text-accent-600 text-sm font-medium uppercase tracking-wide">
                    {featuredPost.metadata.category.title}
                  </span>
                )}
                <h2 className="text-3xl md:text-4xl font-bold text-ink-950 mt-2 mb-4 group-hover:text-accent-600 transition-colors">
                  {featuredPost.title}
                </h2>
                {featuredPost.metadata?.author && (
                  <div className="flex items-center gap-3">
                    {featuredPost.metadata.author.metadata?.photo && (
                      <img
                        src={`${featuredPost.metadata.author.metadata.photo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                        alt={featuredPost.metadata.author.title}
                        width={40}
                        height={40}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="font-medium text-ink-900">
                        {featuredPost.metadata.author.metadata?.name || featuredPost.metadata.author.title}
                      </p>
                      <p className="text-sm text-ink-500">
                        {new Date(featuredPost.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* All Posts */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-ink-950 mb-10">
          {featuredPost ? 'More Articles' : 'All Articles'}
        </h2>
        {remainingPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {remainingPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          !featuredPost && (
            <div className="text-center py-20">
              <p className="text-ink-500 text-lg">No posts yet. Add some content in Cosmic!</p>
            </div>
          )
        )}
      </section>
    </div>
  )
}