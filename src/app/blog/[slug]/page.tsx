import React from "react"
import Link from "next/link"
import { getPostBySlug, getAllPosts } from "@/lib/blog"
import ReactMarkdown from "react-markdown"
import { ArrowLeft, Calendar, Tag } from "lucide-react"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>
      </div>

      <header className="mb-12">
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <time>{post.metadata.date}</time>
          </div>
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4" />
            <div className="flex gap-2">
              {post.metadata.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-primary">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          {post.metadata.title}
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          {post.metadata.description}
        </p>
      </header>

      <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary prose-strong:text-foreground">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <div className="mt-16 border-t border-border pt-10 text-center">
        <p className="text-muted-foreground mb-6">Enjoyed the article? Feel free to reach out or share it!</p>
        <Link
          href="/#contact"
          className="rounded-full bg-primary px-8 py-3 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
        >
          Get in Touch
        </Link>
      </div>
    </article>
  )
}
