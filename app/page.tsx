import Link from "next/link";

import { formatDate, sortedPosts } from "@/lib/posts";
import { site, timeline } from "@/lib/site";

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">{site.location}</p>
          <h1 className="wordmark">
            Chaitanya
            <br />
            Gadodia
          </h1>
          <div className="hero-body">
            <p className="lede">
              Software engineer building fast, reliable interfaces at scale.
              Currently at <strong>Lyric</strong>, previously{" "}
              <strong>Wayground</strong> and <strong>ZebPay</strong>.
            </p>
            <div className="hero-meta">
              <p>
                <span className="meta-label">Now</span>
                Software Engineer III at Lyric
              </p>
              <p>
                <span className="meta-label">Focus</span>
                Frontend platforms, performance, developer experience
              </p>
              <p>
                <span className="meta-label">Email</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap wrap--prose">
        <section className="section">
          <div className="section-head">
            <h2>A short timeline</h2>
          </div>
          <ol className="timeline">
            {timeline.map((item) => (
              <li key={`${item.company}-${item.when}`}>
                <span className="when">{item.when}</span>
                <div>
                  <h3>
                    {item.role} · {item.company}
                  </h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Writing</h2>
            <Link href="/writing">All writing →</Link>
          </div>
          <div className="post-list">
            {sortedPosts.slice(0, 3).map((post) => (
              <article className="post" key={post.slug}>
                <span className="post-label">{formatDate(post.date)}</span>
                <div>
                  <h3 className="post-title">
                    <Link href={`/writing/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="post-desc">{post.description}</p>
                </div>
                <span className="post-status">{post.readingTime}</span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
