import React from "react"
import Link from "next/link"
import { getAllPosts } from "@/lib/blog"
import { Calendar, ChevronRight } from "lucide-react"

export default function BlogListing() {
  const posts = getAllPosts()

  return (
    <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-16 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Technical <span className="gradient-text">Blog</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Sharing insights on JavaScript, React, Java, and Cloud Engineering.
        </p>
      </div>

      <div className="space-y-8">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group relative rounded-2xl border border-border bg-background p-6 shadow-sm transition-all hover:shadow-md"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <time>{post.date}</time>
                <span className="mx-1">•</span>
                <div className="flex gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-primary font-medium">#{tag}</span>
                  ))}
                </div>
              </div>

              <Link href={`/blog/${post.slug}`} className="block">
                <h2 className="text-2xl font-bold leading-tight group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {post.description}
                </p>
              </Link>

              <div className="mt-4 flex items-center gap-1 font-semibold text-primary group-hover:gap-2 transition-all">
                <Link href={`/blog/${post.slug}`}>Read full article</Link>
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
