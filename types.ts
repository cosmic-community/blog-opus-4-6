export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  type: string
  created_at: string
  modified_at: string
  metadata: Record<string, unknown>
}

export interface Author extends CosmicObject {
  type: 'authors'
  metadata: {
    name: string
    bio?: string
    photo?: {
      url: string
      imgix_url: string
    }
  }
}

export interface Category extends CosmicObject {
  type: 'categories'
  metadata: {
    name: string
    description?: string
  }
}

export interface Post extends CosmicObject {
  type: 'posts'
  metadata: {
    content: string
    featured_image?: {
      url: string
      imgix_url: string
    }
    author?: Author
    category?: Category
  }
}

export interface CosmicResponse<T> {
  objects: T[]
  total: number
}