import type { ReactNode } from "react";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  content: ReactNode;
};

export const posts: Post[] = [
  {
    slug: "what-a-90m-dau-frontend-looks-like",
    title: "What a 90M-DAU frontend actually looks like",
    description:
      "Performance budgets, migrations, and the unglamorous work behind a large web product.",
    date: "2026-12-03",
    readingTime: "7 min read",
    content: (
      <>
        <p>
          At small scale, frontend work is mostly about features. At the scale of
          a product serving tens of millions of daily users, the job changes. Most
          of the engineering effort stops going into new screens and starts going
          into the things nobody demos: performance budgets, migrations, and
          keeping a hundred small decisions from compounding into a slow, brittle
          app.
        </p>
        <p>
          This is a short account of what that work actually looked like — not the
          conference-talk version, but the day-to-day version.
        </p>

        <h2>Performance is a budget, not a sprint</h2>
        <p>
          The most useful change we made was treating performance as a
          continuously enforced budget instead of a periodic cleanup. Every
          important route got a ceiling for JavaScript size and a target for
          interaction latency, checked in CI. A pull request that pushed a route
          over its budget failed the same way a broken test did.
        </p>
        <p>
          That single shift did more than any individual optimization. It made
          regressions visible to the person who caused them, while the context was
          fresh, instead of months later during a vague "make it faster" project.
          P99 on the main flows went from around 5.2s to roughly 1s over a few
          months, mostly through a thousand small cuts rather than one rewrite.
        </p>

        <h2>Default to static, render on the server, hydrate sparingly</h2>
        <p>
          The biggest wins came from doing less in the browser. Routes that could
          be rendered at build time were rendered at build time. Anything that
          depended on the user was rendered on the server and streamed. Only the
          genuinely interactive islands shipped JavaScript.
        </p>
        <ul>
          <li>Pre-render everything that does not depend on the request.</li>
          <li>Stream the parts that do, so the shell paints immediately.</li>
          <li>Keep client components small and at the edges of the tree.</li>
        </ul>
        <p>
          None of this is novel. The hard part is applying it consistently across
          hundreds of routes owned by dozens of people, which is why the budget
          and the tooling matter more than the technique.
        </p>

        <h2>Migrations are the real work</h2>
        <p>
          A large product is constantly mid-migration. We were moving a
          three-hundred-route monolith toward independently deployable pieces,
          replacing an old data layer, and upgrading a build system — often at the
          same time, often on a codebase where every file had an owner. The skill
          that mattered was sequencing: making changes small enough to review,
          reversible enough to ship safely, and boring enough that nobody had to
          think about them on a Friday.
        </p>
        <p>
          If you take one thing from this: at scale, the interesting problems are
          coordination problems wearing technical clothes. The code is the easy
          part once the sequencing is right.
        </p>
      </>
    ),
  },
  {
    slug: "microfrontends-without-the-conference-talk",
    title: "Microfrontends without the conference talk",
    description:
      "What actually changed when we split a 300-route monolith — and what didn’t.",
    date: "2026-11-28",
    readingTime: "6 min read",
    content: (
      <>
        <p>
          "Microfrontends" gets a lot of conference airtime and very little
          honesty about the costs. We split a large monolith into independently
          deployable pieces, and it helped — but not for the reasons the slides
          usually give. Here is the version I wish I had read first.
        </p>

        <h2>Split by domain, not by technology</h2>
        <p>
          The teams that struggled were the ones that split along technical seams —
          "the header team," "the data-fetching team." The teams that succeeded
          split along product domains, where one group owned a slice a user could
          name. Boundaries that follow the product are stable; boundaries that
          follow the stack move every time the stack does.
        </p>

        <h2>The shell is the product</h2>
        <p>
          Most of the difficulty lives in the shared shell: routing between apps,
          authentication, the design system, analytics, and error handling. If the
          shell is an afterthought, every app reimplements it slightly
          differently, and users feel the seams. We invested early in a thin,
          well-owned shell and a versioned component library, and that investment
          paid for itself repeatedly.
        </p>

        <h2>The hard parts nobody mentions</h2>
        <ul>
          <li>
            <strong>Version skew.</strong> Two apps shipping different versions of
            a shared dependency is a bug factory. Pin it, or own the upgrade
            centrally.
          </li>
          <li>
            <strong>Cross-app navigation.</strong> Full page loads between apps
            feel broken. Prefetching and a shared client router fixed most of it.
          </li>
          <li>
            <strong>Observability.</strong> One user action now touches three
            deploys. Without correlated traces and a shared error pipeline you
            cannot debug anything.
          </li>
          <li>
            <strong>Consistency.</strong> Independent deploys drift. Design tokens
            and lint rules are not bureaucracy; they are what keeps fifty people
            shipping one product.
          </li>
        </ul>

        <h2>What I would do differently</h2>
        <p>
          I would start with fewer, larger slices and only split when a team
          genuinely needed to deploy independently. Modular monoliths are
          underrated. The goal was never "many small apps" — it was "teams that
          can move without stepping on each other," and that is often achievable
          with good module boundaries and ownership before you reach for separate
          deployments.
        </p>
      </>
    ),
  },
  {
    slug: "making-ci-25-percent-faster",
    title: "Making CI 25% faster",
    description: "Parallel linting, build jobs, and the small fixes that compound.",
    date: "2026-11-20",
    readingTime: "5 min read",
    content: (
      <>
        <p>
          A slow pipeline quietly taxes every engineer, every day. Ours took long
          enough that people context-switched while waiting, and the cost showed
          up as stale branches and big, risky merges. We cut about a quarter off
          it without touching product code. Here is the playbook.
        </p>

        <h2>Measure before you optimize</h2>
        <p>
          We started by instrumenting the pipeline stage by stage. The intuition
          was wrong: the part everyone complained about was not the slowest part.
          Once each job had a duration, the target was obvious — and so were the
          jobs nobody needed to run on every push.
        </p>

        <h2>Parallelize the independent work</h2>
        <p>
          Linting, type-checking, unit tests, and the production build mostly did
          not depend on each other. Splitting them into parallel jobs meant the
          pipeline ran at the speed of its slowest stage instead of the sum of all
          stages. The key was making each job self-contained and caching its
          inputs.
        </p>

        <h2>Cache the things that rarely change</h2>
        <ul>
          <li>Dependency installs, keyed on the lockfile.</li>
          <li>Build artifacts, keyed on source hashes.</li>
          <li>Test results for unchanged packages in a monorepo.</li>
        </ul>
        <p>
          A cache that is correct is pure profit. A cache that is subtly wrong
          wastes hours of debugging, so we versioned the keys and treated cache
          invalidation as a first-class concern.
        </p>

        <h2>Fail fast, and stop doing unnecessary work</h2>
        <p>
          Cheap checks run first so obvious mistakes fail in seconds. Expensive
          jobs run only when relevant paths change. We deleted steps nobody could
          justify. The last 10% came from small things: smaller Docker layers,
          skipping redundant installs, and not rebuilding what we had already
          built.
        </p>
        <p>
          None of it was clever. It compounded because it was steady — which is
          the whole point of developer experience work. You are not looking for a
          heroic fix; you are removing friction a little at a time until the
          system feels fast.
        </p>
      </>
    ),
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export const sortedPosts: Post[] = [...posts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
