import { useState } from "react";
import { LuArrowUpRight, LuPlus } from "react-icons/lu";
import { projectCategories, projects } from "../data/projects";
import { useReveal } from "../hooks/useReveal";
import ProjectCard from "./ProjectCard";

function Project() {
  const [category, setCategory] = useState("All");
  const [view, setView] = useState("editorial");

  const featuredProjects = projects.filter((p) => p.featured);
  const archiveProjects = projects.filter((p) => !p.featured);

  const [openId, setOpenId] = useState(archiveProjects[0]?.id || "");

  const visibleEditorial =
    category === "All"
      ? featuredProjects
      : projects.filter((p) => p.category === category);

  const visibleLedger =
    view === "index"
      ? category === "All"
        ? projects
        : projects.filter((p) => p.category === category)
      : archiveProjects;

  useReveal([category, view]);

  const handleToggleRow = (id) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    if (view === "index") {
      const nextList =
        nextCategory === "All"
          ? projects
          : projects.filter((p) => p.category === nextCategory);
      if (nextList.length > 0 && !nextList.some((p) => p.id === openId)) {
        setOpenId(nextList[0].id);
      }
    }
  };

  const handleViewChange = (nextView) => {
    setView(nextView);
    if (nextView === "index") {
      const nextList =
        category === "All"
          ? projects
          : projects.filter((p) => p.category === category);
      if (nextList.length > 0 && !nextList.some((p) => p.id === openId)) {
        setOpenId(nextList[0].id);
      }
    } else if (!archiveProjects.some((p) => p.id === openId)) {
      setOpenId(archiveProjects[0]?.id || "");
    }
  };

  return (
    <section id="work" className="proj-section">
      <div className="container">
        <header className="proj-header" data-reveal>
          <div className="proj-header__top">
            <h2 className="proj-heading">Built &amp; shipped</h2>

            <div
              className="proj-view-toggle"
              role="group"
              aria-label="Project layout view"
            >
              <button
                type="button"
                className="proj-view-btn"
                aria-pressed={view === "editorial"}
                onClick={() => handleViewChange("editorial")}
              >
                Editorial
              </button>
              <span className="proj-meta-sep" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                className="proj-view-btn"
                aria-pressed={view === "index"}
                onClick={() => handleViewChange("index")}
              >
                Index
              </button>
            </div>
          </div>

          <div className="proj-header__bar">
            <div
              className="proj-filters"
              role="group"
              aria-label="Filter projects by category"
            >
              {projectCategories.map((item) => {
                const count =
                  item === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === item).length;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleCategoryChange(item)}
                    aria-pressed={category === item}
                    className="proj-filter"
                  >
                    <span>{item}</span>
                    <sup className="proj-filter__count num">{count}</sup>
                  </button>
                );
              })}
            </div>

            <p className="proj-header__note">
              Web platforms, client sites, and browser tools crafted end to end.
            </p>
          </div>
        </header>

        {view === "editorial" && (
          <div key={`ed-${category}`} className="proj-spreads panel-swap">
            {visibleEditorial.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isLead={index === 0}
              />
            ))}
          </div>
        )}

        {(view === "index" || category === "All") && (
          <div
            id="more-projects"
            key={`idx-${view}-${category}`}
            className={`proj-ledger-wrap panel-swap ${
              view === "editorial" ? "proj-ledger-wrap--after" : ""
            }`}
            data-reveal
          >
            {view === "editorial" && (
              <div className="proj-ledger-head">
                <h3 className="proj-ledger-title">Archive</h3>
                <span className="proj-ledger-hint">
                  Select a row to inspect
                </span>
              </div>
            )}

            <div
              role="list"
              aria-label={
                view === "editorial" ? "Archived projects" : "All projects"
              }
              className="proj-ledger"
            >
              {visibleLedger.map((project) => {
                const isOpen = openId === project.id;
                return (
                  <div
                    key={project.id}
                    role="listitem"
                    className={`proj-row ${isOpen ? "is-open" : ""}`}
                    style={{ "--proj-hue": project.mat }}
                  >
                    <button
                      type="button"
                      className="proj-row__trigger"
                      aria-expanded={isOpen}
                      aria-controls={`drawer-${project.id}`}
                      onClick={() => handleToggleRow(project.id)}
                    >
                      <span className="proj-row__name">
                        <span className="proj-swatch" aria-hidden="true" />
                        <span>{project.name}</span>
                      </span>
                      <span className="proj-row__type">{project.type}</span>
                      <span className="proj-row__stack">
                        {project.technologies.slice(0, 2).join(" · ")}
                      </span>
                      <span className="proj-row__year num">{project.year}</span>
                      <span className="proj-row__icon" aria-hidden="true">
                        <LuPlus size={16} />
                      </span>
                    </button>

                    <div
                      id={`drawer-${project.id}`}
                      className="proj-drawer"
                      aria-hidden={!isOpen}
                    >
                      <div className="proj-drawer__inner">
                        <div className="proj-drawer__grid">
                          <div className="proj-stage proj-stage--compact">
                            <img
                              src={project.image}
                              alt={`${project.name} interface screenshot`}
                              width="1440"
                              height="900"
                              loading="lazy"
                              className="proj-stage__img"
                            />
                          </div>

                          <div className="proj-drawer__copy">
                            <p className="proj-summary">{project.summary}</p>
                            <ul
                              className="proj-tech"
                              aria-label="Technologies used"
                            >
                              {project.technologies.map((tech) => (
                                <li key={tech}>{tech}</li>
                              ))}
                            </ul>
                            <div className="proj-links">
                              {project.url && (
                                <a
                                  href={project.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  tabIndex={isOpen ? 0 : -1}
                                  className="proj-link proj-link--primary"
                                >
                                  <span>Live site</span>
                                  <LuArrowUpRight aria-hidden="true" size={14} />
                                </a>
                              )}
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                tabIndex={isOpen ? 0 : -1}
                                className="proj-link"
                              >
                                <span>Source</span>
                                <LuArrowUpRight aria-hidden="true" size={14} />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Project;
