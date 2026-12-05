import type { Metadata } from "next";

import { Bookshelf } from "@/components/bookshelf";
import { bookGroups } from "@/lib/books";

export const metadata: Metadata = {
  title: "Bookshelf",
  description:
    "Books Chaitanya Gadodia has read, with short notes and links.",
};

export default function BookshelfPage() {
  return (
    <main id="main">
      <section className="page-head">
        <div className="wrap">
          <h1>Bookshelf</h1>
          <p className="page-lede">
            Books I’ve read, with a line on what stuck. Buying through these
            links supports the site at no extra cost to you.
          </p>
        </div>
      </section>

      <section className="page-body">
        <div className="wrap">
          <Bookshelf groups={bookGroups} />
        </div>
      </section>
    </main>
  );
}
