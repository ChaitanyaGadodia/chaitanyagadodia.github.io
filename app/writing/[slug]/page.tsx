import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { formatDate, getPost, posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main id="main">
      <article>
        <header className="page-head">
          <div className="wrap wrap--prose">
            <p className="eyebrow">
              <Link href="/writing">Writing</Link>
            </p>
            <h1 className="post-page-title">{post.title}</h1>
            <p className="post-meta">
              {formatDate(post.date)} · {post.readingTime}
            </p>
          </div>
        </header>
        <div className="page-body">
          <div className="wrap wrap--prose">
            <div className="prose">{post.content}</div>
            <p className="post-back">
              <Link href="/writing">← All writing</Link>
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}
