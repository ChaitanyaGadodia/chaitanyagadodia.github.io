"use client";

import { useState } from "react";

import type { Book, BookGroup } from "@/lib/books";

function BookRow({ book }: { book: Book }) {
  const stars =
    "★★★★★".slice(0, book.rating) + "☆☆☆☆☆".slice(0, 5 - book.rating);

  return (
    <article className="book">
      <span className="book-cover" aria-hidden="true">
        {book.initials}
      </span>
      <div>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
        <p className="book-note">{book.note}</p>
      </div>
      <div className="book-side">
        <span className="rating" aria-label={`${book.rating} out of 5`}>
          {stars}
        </span>
        <a
          className="book-link"
          href={book.amazon}
          target="_blank"
          rel="sponsored nofollow noopener"
        >
          Amazon ↗
        </a>
      </div>
    </article>
  );
}

export function Bookshelf({ groups }: { groups: BookGroup[] }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();

  const filteredGroups = groups
    .map((group) => ({
      ...group,
      books: group.books.filter((book) => {
        if (!term) {
          return true;
        }

        return `${book.title} ${book.author}`.toLowerCase().includes(term);
      }),
    }))
    .filter((group) => group.books.length > 0);

  const visibleCount = filteredGroups.reduce(
    (count, group) => count + group.books.length,
    0,
  );

  return (
    <>
      <div className="shelf-tools">
        <label className="search">
          <span className="visually-hidden">Search books</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            placeholder="Search by title or author"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <span className="shelf-count">
          {visibleCount} {visibleCount === 1 ? "book" : "books"}
        </span>
      </div>
      <p className="disclosure">
        As an Amazon Associate I earn from qualifying purchases. Amazon links on
        this page are affiliate links.
      </p>

      {filteredGroups.map((group) => (
        <section className="shelf-group" key={group.year}>
          <div className="shelf-year">
            <h2>{group.year}</h2>
            <span>
              {group.books.length}{" "}
              {group.books.length === 1 ? "book" : "books"}
            </span>
          </div>
          <div className="book-list">
            {group.books.map((book) => (
              <BookRow key={book.title} book={book} />
            ))}
          </div>
        </section>
      ))}

      {visibleCount === 0 ? (
        <p className="no-results is-visible">No books match that search.</p>
      ) : null}
    </>
  );
}
