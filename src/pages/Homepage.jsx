import { useState } from "react";
import { projects } from "../data/projects";
import { useReveal } from "../hooks/useReveal";
import About from "../ui/About";
import ContactForm from "../ui/ContactForm";
import Footer from "../ui/Footer";
import Header from "../ui/Header";
import Project from "../ui/Project";
import Skills from "../ui/Skills";

function Homepage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const featuredProjects = projects.filter((p) => p.featured);
  const [activeId, setActiveId] = useState(featuredProjects[0].id);

  useReveal([]);

  const activeProject =
    featuredProjects.find((p) => p.id === activeId) || featuredProjects[0];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header setIsFormOpen={setIsFormOpen} />

      <main id="main">
        <section id="hero" className="hero-section">
          <div className="container">
            <div className="hero-grid">
              <div className="flex flex-col items-start min-w-0">
                <h1
                  className="hero-enter text-ink"
                  style={{ "--i": 0 }}
                >
                  Fullstack web and mobile developer.
                </h1>
                <p
                  className="lead hero-enter text-ink-2 mt-6"
                  style={{ "--i": 1 }}
                >
                  Professeur builds web apps, portals, and mobile products.
                </p>
                <div
                  className="hero-enter flex flex-wrap items-center gap-3 mt-8"
                  style={{ "--i": 2 }}
                >
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(true)}
                    className="btn btn--primary"
                  >
                    Hire me
                  </button>
                  <a
                    href="/resume/Okefolahan Olamide Resume.pdf"
                    download
                    className="btn btn--quiet"
                  >
                    Download CV
                  </a>
                </div>
              </div>

              <div
                className="hero-enter panel-grid min-w-0"
                style={{ "--i": 3 }}
                aria-label="Featured work preview"
              >
                <div className="panel-cell p-4 md:p-5">
                  <div
                    key={activeProject.id}
                    className="panel-swap"
                  >
                    <figure
                      className="rounded-md overflow-hidden m-0 aspect-[16/9] w-full"
                      data-slot="hero"
                      data-kind="product"
                      data-alt={`${activeProject.name} application screenshot`}
                    >
                      <img
                        src={activeProject.image}
                        alt={`${activeProject.name} interface preview`}
                        width="1440"
                        height="900"
                        fetchpriority="high"
                      />
                    </figure>
                    <div className="flex flex-wrap items-baseline justify-between gap-3 mt-4">
                      <div className="min-w-0">
                        <p className="text-ink font-medium text-lg">
                          {activeProject.name}
                        </p>
                        <p className="text-muted text-sm mt-1">
                          {activeProject.technologies.slice(0, 3).join(", ")}
                        </p>
                      </div>
                      <a
                        href={activeProject.url || activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link text-sm whitespace-nowrap"
                      >
                        {activeProject.url ? "Visit site" : "View source"}
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="Select a featured project"
                  className="panel-cell"
                >
                  {featuredProjects.map((project) => {
                    const selected = project.id === activeProject.id;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveId(project.id)}
                        onMouseEnter={() => setActiveId(project.id)}
                        className="hero-index-row"
                      >
                        <span className="font-medium text-sm truncate">
                          {project.name}
                        </span>
                        <span className="measured text-muted text-xs whitespace-nowrap">
                          {project.year}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Project />

        <About />

        <Skills />
      </main>

      <Footer setIsFormOpen={setIsFormOpen} />

      {isFormOpen && (
        <ContactForm isFormOpen={isFormOpen} setIsFormOpen={setIsFormOpen} />
      )}
    </>
  );
}

export default Homepage;
