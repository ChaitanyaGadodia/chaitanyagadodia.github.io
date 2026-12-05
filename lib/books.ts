export type Book = {
  title: string;
  author: string;
  initials: string;
  year: number;
  rating: 1 | 2 | 3 | 4 | 5;
  note: string;
  amazon: string;
};

export const books: Book[] = [
  {
    title: "The Timeless Way of Building",
    author: "Christopher Alexander",
    initials: "TW",
    year: 2026,
    rating: 5,
    note: "Software design as a living pattern language.",
    amazon: "https://www.amazon.in/s?k=the+timeless+way+of+building",
  },
  {
    title: "Thinking in Systems",
    author: "Donella Meadows",
    initials: "TS",
    year: 2026,
    rating: 4,
    note: "The primer I wish I’d read earlier.",
    amazon: "https://www.amazon.in/s?k=thinking+in+systems+donella+meadows",
  },
  {
    title: "Staff Engineer",
    author: "Will Larson",
    initials: "SE",
    year: 2026,
    rating: 4,
    note: "A useful map of the IC track beyond senior.",
    amazon: "https://www.amazon.in/s?k=staff+engineer+will+larson",
  },
  {
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    initials: "DD",
    year: 2025,
    rating: 5,
    note: "The systems book I keep coming back to.",
    amazon: "https://www.amazon.in/s?k=designing+data-intensive+applications",
  },
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    initials: "DO",
    year: 2025,
    rating: 4,
    note: "Affordances, feedback, and why doors are hard.",
    amazon: "https://www.amazon.in/s?k=the+design+of+everyday+things",
  },
  {
    title: "Shape Up",
    author: "Ryan Singer",
    initials: "SU",
    year: 2025,
    rating: 3,
    note: "Six-week cycles and appetite over estimates.",
    amazon: "https://www.amazon.in/s?k=shape+up+ryan+singer",
  },
  {
    title: "Refactoring",
    author: "Martin Fowler",
    initials: "RF",
    year: 2024,
    rating: 5,
    note: "Still the cleanest way to think about changing code safely.",
    amazon: "https://www.amazon.in/s?k=refactoring+martin+fowler",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    initials: "PM",
    year: 2024,
    rating: 3,
    note: "Short, memorable, occasionally repetitive.",
    amazon: "https://www.amazon.in/s?k=the+psychology+of+money",
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    initials: "SP",
    year: 2024,
    rating: 4,
    note: "Big history with a few axes to grind.",
    amazon: "https://www.amazon.in/s?k=sapiens+yuval+noah+harari",
  },
];

export type BookGroup = {
  year: number;
  books: Book[];
};

export const bookGroups: BookGroup[] = Array.from(
  new Set(books.map((book) => book.year)),
)
  .sort((a, b) => b - a)
  .map((year) => ({
    year,
    books: books.filter((book) => book.year === year),
  }));
