# Inkwell Blog

![Inkwell Blog](https://imgix.cosmicjs.com/1d9c9450-02d0-11f1-8ff7-d371bf318bd0-photo-1555881400-74d7acaacd8b-1770322829650.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A beautifully designed blog platform powered by [Cosmic](https://www.cosmicjs.com) CMS. Built with Next.js 16, Tailwind CSS, and the Cosmic SDK, Inkwell features rich markdown rendering, category filtering, author profiles, and a refined editorial aesthetic.

## Features

- 📝 **Dynamic Blog Posts** — Fetched from Cosmic with full markdown content rendering
- 🏷️ **Category Filtering** — Browse posts by category with a clean filter UI
- ✍️ **Author Profiles** — Dedicated author pages with bios and published posts
- 📱 **Fully Responsive** — Elegant on desktop, tablet, and mobile
- ⚡ **Server Components** — Lightning-fast rendering with Next.js 16 App Router
- 🎨 **Editorial Design** — Clean typography, warm accents, and refined spacing

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6984fb5555f17531f420dc87&clone_repository=6984fc5955f17531f420de11)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "A blog with posts, authors, and categories"

### Code Generation Prompt

> "Based on the content model I created for 'A blog with posts, authors, and categories', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS for content management
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript
- [react-markdown](https://github.com/remarkjs/react-markdown) — Markdown rendering

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (or Node.js 18+)
- A Cosmic account with the blog content model

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd inkwell-blog

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Cosmic credentials

# Run the development server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to see your blog.

### Environment Variables

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

### Fetching all posts with related data

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata', 'created_at'])
  .depth(1)
```

### Fetching a single post by slug

```typescript
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post-slug' })
  .props(['id', 'title', 'slug', 'metadata', 'created_at'])
  .depth(1)
```

### Fetching posts by category

```typescript
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts', 'metadata.category': categoryId })
  .props(['id', 'title', 'slug', 'metadata', 'created_at'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses three content types:

| Content Type | Fields | Description |
|---|---|---|
| **Posts** | Content (markdown), Featured Image, Author, Category | Blog articles |
| **Authors** | Name, Bio, Photo | Content creators |
| **Categories** | Name, Description | Post organization |

Posts connect to Authors and Categories via object relationship metafields. Using `depth(1)` in queries automatically resolves these relationships.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Import in [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Set publish directory to `.next`
5. Add environment variables
6. Deploy!

<!-- README_END -->