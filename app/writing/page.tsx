import type { Metadata } from "next";
import Link from "next/link";

import { formatDate, sortedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on frontend architecture, performance at scale, and developer experience by Chaitanya Gadodia.",
};

export default function WritingPage() {
  return (
    <main id="main">
      <section className="page-head">
        <div className="wrap wrap--prose">
          <h1>Writing</h1>
          <p className="page-lede">
            Notes on frontend architecture, performance at scale, and developer
            experience — usually lessons from building large products.
          </p>
        </div>
      </section>

      <section className="page-body">
        <div className="wrap wrap--prose">
          <div className="post-list">
            {sortedPosts.map((post) => (
              <article className="post" key={post.slug}>
                <span className="post-label">{formatDate(post.date)}</span>
                <div>
                  <h2 className="post-title">
                    <Link href={`/writing/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="post-desc">{post.description}</p>
                </div>
                <span className="post-status">{post.readingTime}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
