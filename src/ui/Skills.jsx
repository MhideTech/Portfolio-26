import { skillGroups } from "../data/projects";

function Skills() {
  return (
    <section id="skills" className="section-band section-band--alt">
      <div className="container">
        <div
          className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-start mb-12"
          data-reveal
        >
          <div className="min-w-0">
            <h2 className="text-ink">Tools and stack</h2>
          </div>
          <p className="lead text-muted">
            Languages, frameworks, and databases I use to take projects from
            interface sketches to deployed software.
          </p>
        </div>

        <div className="panel-grid grid-cols-1 md:grid-cols-2" data-reveal>
          {skillGroups.map((group) => (
            <div key={group.title} className="panel-cell p-6 md:p-8 min-w-0">
              <h3 className="text-ink font-medium mb-6">{group.title}</h3>
              <ul
                className={`grid gap-4 list-none p-0 m-0 ${
                  group.items.length === 3
                    ? "grid-cols-1 sm:grid-cols-3"
                    : "grid-cols-2"
                }`}
              >
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-3 min-w-0 py-2 border-b border-rule"
                  >
                    <img
                      src={skill.icon}
                      alt=""
                      width="32"
                      height="32"
                      className={`w-8 h-8 object-contain shrink-0 ${
                        skill.tone === "invert"
                          ? "skill-icon--invert"
                          : skill.tone === "lift"
                          ? "skill-icon--lift"
                          : ""
                      }`.trim()}
                      loading="lazy"
                    />
                    <span className="text-ink-2 text-base truncate">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
