"use client";

import { useState } from "react";

import type { Book } from "@/lib/books";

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

export function Bookshelf({ books }: { books: Book[] }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();

  const visibleBooks = books.filter((book) => {
    if (!term) {
      return true;
    }

    return `${book.title} ${book.author}`.toLowerCase().includes(term);
  });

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
          {visibleBooks.length} {visibleBooks.length === 1 ? "book" : "books"}
        </span>
      </div>
      <p className="disclosure">
        As an Amazon Associate I earn from qualifying purchases. Amazon links on
        this page are affiliate links.
      </p>

      <div className="book-list">
        {visibleBooks.map((book) => (
          <BookRow key={book.title} book={book} />
        ))}
      </div>

      {visibleBooks.length === 0 ? (
        <p className="no-results is-visible">No books match that search.</p>
      ) : null}
    </>
  );
}
