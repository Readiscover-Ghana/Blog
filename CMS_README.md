# Readiscover Ghana Blog CMS

A complete blogging platform with CMS for managing blog posts about Ghana's culture, history, and traditions.

## Features

### CMS Admin Interface
- **Create Posts**: Easy-to-use form for creating new blog posts
- **Edit Posts**: Update existing posts with a simple interface
- **Delete Posts**: Remove posts with confirmation
- **Draft/Publish**: Control post visibility with draft and published status
- **Rich Content**: Support for markdown-style formatting
- **Categories**: Pre-defined categories (Cultural Stories, Historical Insights, Community Stories, Modern Ghana)
- **Tags**: Add custom tags to posts for better organization
- **Featured Images**: Add image URLs to make posts more engaging

### Public Blog
- **Home Page**: Modern landing page with featured posts
- **Blog Listing**: Browse all published posts with category filtering
- **Individual Posts**: Beautiful post detail pages
- **Responsive Design**: Works on all devices
- **Ghana-themed**: Beautiful design using Ghana national colors

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
   - Home: http://localhost:3000
   - Blog: http://localhost:3000/blog
   - Admin: http://localhost:3000/admin

## Using the CMS

### Accessing the Admin Dashboard

Navigate to `/admin` to access the CMS dashboard. Here you can:
- View all blog posts (drafts and published)
- Create new posts
- Edit existing posts
- Delete posts
- View published posts on the blog

### Creating a New Post

1. Click the "New Post" button on the admin dashboard
2. Fill in the post details:
   - **Title**: The main title of your post (required)
   - **Slug**: URL-friendly version (auto-generated from title, but editable)
   - **Excerpt**: Brief summary shown on listing pages (required)
   - **Content**: Main post content (required) - supports markdown-style formatting
   - **Author**: Your name (required)
   - **Category**: Choose from pre-defined categories (required)
   - **Tags**: Comma-separated tags (optional)
   - **Featured Image**: URL to an image (optional)
   - **Status**: Draft or Published

3. Click "Create Post" to save

### Editing a Post

1. From the admin dashboard, click the edit icon (pencil) on any post
2. Update the fields you want to change
3. Click "Update Post" to save changes

### Deleting a Post

1. From the admin dashboard, click the trash icon on any post
2. Confirm the deletion
3. The post will be permanently removed

## Content Formatting

The content field supports simple markdown-style formatting:

- `# Heading 1` - Large heading
- `## Heading 2` - Medium heading
- `### Heading 3` - Small heading
- Regular paragraphs - Just write text

## Categories

The blog comes with four pre-defined categories:

1. **Cultural Stories** - Ghana's rich cultural heritage and traditions
2. **Historical Insights** - Ghana's fascinating history
3. **Community Stories** - Real stories from Ghanaian communities
4. **Modern Ghana** - Contemporary life and innovation

## Data Storage

Blog posts are stored in JSON files in the `data/` directory:
- `data/posts.json` - All blog posts
- `data/categories.json` - Category definitions

**Important**: These files are committed to git, so your posts are version controlled and backed up.

## Deployment

### Production Build

```bash
npm run build
npm start
```

### Azure Static Web Apps

The site is configured for Azure Static Web Apps deployment. Push to the main branch to deploy automatically.

Note: Since we're using API routes, you may need to configure the Azure Static Web Apps properly for Node.js functions.

## Project Structure

```
/app
  /page.tsx                 - Home page
  /layout.tsx               - Root layout with Toaster
  /admin                    - CMS admin pages
    /page.tsx               - Admin dashboard
    /new/page.tsx           - Create new post
    /edit/[id]/page.tsx     - Edit post
  /blog                     - Public blog pages
    /page.tsx               - Blog listing
    /[slug]/page.tsx        - Individual post
  /api                      - API routes
    /posts                  - Posts CRUD endpoints
    /categories             - Categories endpoint
/components                 - Reusable components
/lib/blog.ts               - Blog utility functions
/types/blog.ts             - TypeScript interfaces
/data                      - JSON data storage
  /posts.json              - Blog posts
  /categories.json         - Categories
```

## Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible components
- **Lucide React** - Icons

## Tips

1. **Featured Images**: Use high-quality images from free stock photo sites like Unsplash or Pexels
2. **SEO**: Write compelling excerpts - they appear in search results
3. **Tags**: Use consistent tags across posts for better organization
4. **Drafts**: Use draft status while working on posts, then publish when ready
5. **Backup**: The data files are in git, but consider backing them up separately too

## Future Enhancements

Consider adding:
- Rich text editor (TinyMCE, Quill, or Tiptap)
- Image upload functionality
- Search functionality
- Comments system
- RSS feed
- Newsletter integration
- Analytics
- SEO metadata editor
- User authentication for admin pages

## Support

For issues or questions, check the codebase or consult the Next.js documentation at https://nextjs.org/docs
