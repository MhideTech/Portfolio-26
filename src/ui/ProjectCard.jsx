import { LuArrowUpRight } from "react-icons/lu";

export function ProjectLinks({ project }) {
  return (
    <div className="proj-links">
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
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
        className="proj-link"
      >
        <span>Source</span>
        <LuArrowUpRight aria-hidden="true" size={14} />
      </a>
    </div>
  );
}

function ProjectCard({ project, index = 0, isLead = false }) {
  const reversed = !isLead && index % 2 === 1;

  return (
    <article
      className={`proj-spread ${isLead ? "proj-spread--lead" : ""} ${
        reversed ? "proj-spread--reverse" : ""
      }`}
      data-reveal
      style={{
        "--i": Math.min(index, 2),
        "--proj-hue": project.mat,
      }}
    >
      <div className="proj-spread__stage">
        <div className="proj-stage">
          <img
            src={project.image}
            alt={`${project.name} interface screenshot`}
            width="1440"
            height="900"
            loading={isLead ? "eager" : "lazy"}
            className="proj-stage__img"
          />
        </div>
      </div>

      <div className="proj-spread__body">
        <div className="proj-spread__meta">
          <span className="proj-swatch" aria-hidden="true" />
          <span>{project.type}</span>
          <span className="proj-meta-sep" aria-hidden="true">
            /
          </span>
          <span className="num">{project.year}</span>
        </div>

        <h3 className={isLead ? "proj-title proj-title--lead" : "proj-title"}>
          {project.name}
        </h3>

        <p className="proj-summary">{project.summary}</p>

        <ul className="proj-tech" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export default ProjectCard;
