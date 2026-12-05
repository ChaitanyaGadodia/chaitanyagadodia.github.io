export type PlannedPost = {
  title: string;
  description: string;
};

export const plannedPosts: PlannedPost[] = [
  {
    title: "What a 90M-DAU frontend actually looks like",
    description:
      "Performance budgets, migrations, and the unglamorous work behind a large web product.",
  },
  {
    title: "Microfrontends without the conference talk",
    description:
      "What actually changed when we split a 300-route monolith — and what didn’t.",
  },
  {
    title: "Making CI 25% faster",
    description:
      "Parallel linting, build jobs, and the small fixes that compound.",
  },
];
