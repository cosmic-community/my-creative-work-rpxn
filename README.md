# My Creative Work

![App Preview](https://imgix.cosmicjs.com/9a2902b0-6fc7-11f1-9fe4-c3c0e360b7c2-autopilot-photo-1561070791-2526d30994b5-1782303850006.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, responsive creative portfolio website powered by [Cosmic](https://www.cosmicjs.com). Showcase your projects, share your story, and let people connect with you.

## Features

- 🎨 **Project Showcase** — Browse a portfolio of creative projects with galleries, descriptions, and external links
- 👤 **About Page** — Personal bio, headshot, skills, and a call-to-action
- 📬 **Contact Page** — Email, phone, location, social links, and a featured link
- 🌟 **Centered Featured Link** — A prominent centered call-to-action link on the homepage
- ⚡ **Server Components** — Fast, SEO-friendly rendering with Next.js App Router
- 📱 **Fully Responsive** — Looks great on every device

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a3bcc361cb6e88b74abfaf5&clone_repository=6a3bcced1cb6e88b74abfb19)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a creative portfolio website with projects, an about page, and contact information.
>
> User instructions: сайт в центре ссылка https://tropical-casino.com/"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Creative Work". The content is managed in Cosmic CMS with the following object types: projects, about, contact. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: сайт в центре ссылка https://tropical-casino.com/

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing `projects`, `about`, and `contact` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set the following environment variables (these are auto-configured when cloning in Cosmic):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all projects
const { objects: projects } = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch the about page
const { object: about } = await cosmic.objects
  .findOne({ type: 'about' })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with three Cosmic object types:

- **projects** — `title`, `description`, `featured_image`, `gallery`, `project_url`, `category`
- **about** — `name`, `bio`, `headshot`, `skills`, `cta_label`, `cta_url`
- **contact** — `email`, `phone`, `location`, `featured_link`, `social_links`

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel** — Connect your repo, set environment variables, and deploy
- **Netlify** — Configure the build command `bun run build` and set environment variables

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform's dashboard.

<!-- README_END -->