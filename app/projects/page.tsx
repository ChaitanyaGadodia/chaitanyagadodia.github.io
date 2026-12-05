import type { Metadata } from "next";

import { selectedWork, sideProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected work and side projects by Chaitanya Gadodia.",
};

export default function ProjectsPage() {
  return (
    <main id="main">
      <section className="page-head">
        <div className="wrap">
          <h1>Projects</h1>
          <p className="page-lede">
            Selected work from the last few years, plus the occasional side
            project.
          </p>
        </div>
      </section>

      <section className="page-body">
        <div className="wrap">
          <div className="section-head">
            <h2>Selected work</h2>
          </div>
          <div className="work-list">
            {selectedWork.map((project) => (
              <article className="work" key={project.name}>
                <span className="work-year">{project.years}</span>
                <div>
                  <h3 className="work-name">{project.name}</h3>
                  <p className="work-desc">{project.description}</p>
                  <div className="work-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="section-head section-head--spaced">
            <h2>Side projects</h2>
          </div>
          <div className="work-list">
            {sideProjects.map((project) => (
              <article className="work" key={project.name}>
                <span className="work-year">{project.years}</span>
                <div>
                  <h3 className="work-name">{project.name}</h3>
                  <p className="work-desc">{project.description}</p>
                  <div className="work-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  {project.href ? (
                    <a
                      className="work-link"
                      href={project.href}
                      target="_blank"
                      rel="noopener"
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
          <p className="work-empty work-note">
            A few more experiments are in progress. Check back soon.
          </p>
        </div>
      </section>
    </main>
  );
}
