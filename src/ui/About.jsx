import { EMAIL, SOCIALS } from "../data/socials";

function About() {
  return (
    <section id="about" className="section-band section-band--roomy">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 lg:gap-16 items-center">
          <div className="flex flex-col gap-6 min-w-0" data-reveal>
            <h2 className="text-ink">Clear paths to excellence.</h2>
            <p className="text-ink-2 text-base md:text-lg leading-relaxed max-w-[62ch]">
              I am a software engineer with a background in web and mobile app
              development, based in Lagos, Nigeria. As a tech instructor, I
              teach and mentor aspiring developers to build solid foundations in
              programming and UI/UX thinking.
            </p>
            <p className="text-muted text-base md:text-lg leading-relaxed max-w-[62ch]">
              Outside client work and teaching, I spend time researching new
              tools, exploring AI and ML workflows, contributing to open source,
              and keeping up with reliable ways to ship clean software.
            </p>

            <dl className="panel-grid grid-cols-1 mt-4">
              <div className="panel-cell px-5 py-4 grid grid-cols-1 sm:grid-cols-[8rem_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
                <dt className="text-muted text-sm font-medium">Location</dt>
                <dd className="text-ink text-base">Lagos, Nigeria</dd>
              </div>
              <div className="panel-cell px-5 py-4 grid grid-cols-1 sm:grid-cols-[8rem_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
                <dt className="text-muted text-sm font-medium">Role</dt>
                <dd className="text-ink text-base">
                  Fullstack web and mobile developer
                </dd>
              </div>
              <div className="panel-cell px-5 py-4 grid grid-cols-1 sm:grid-cols-[8rem_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
                <dt className="text-muted text-sm font-medium">Focus</dt>
                <dd className="text-ink text-base">
                  Web applications, mobile apps, ERP
                </dd>
              </div>
              <div className="panel-cell px-5 py-4 grid grid-cols-1 sm:grid-cols-[8rem_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
                <dt className="text-muted text-sm font-medium">Email</dt>
                <dd>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-link text-sm whitespace-nowrap"
                  >
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div className="panel-cell px-5 py-4 grid grid-cols-1 sm:grid-cols-[8rem_minmax(0,1fr)] gap-2 sm:gap-4 items-baseline">
                <dt className="text-muted text-sm font-medium">Socials</dt>
                <dd>
                  <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5 list-none p-0 m-0">
                    {SOCIALS.map(
                      ({ id, label, ariaLabel, handle, href, icon: Icon }) => (
                        <li key={id} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${ariaLabel} (${handle})`}
                            className="text-link inline-flex items-center gap-1.5 text-sm"
                          >
                            <Icon aria-hidden="true" size={15} />
                            <span>{label}</span>
                          </a>
                          <span className="text-muted text-xs">{handle}</span>
                        </li>
                      )
                    )}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>

          <div
            className="min-w-0 w-full max-w-md lg:max-w-none lg:ml-auto"
            data-reveal
            style={{ "--i": 1 }}
          >
            <figure
              className="m-0 aspect-[4/5] w-full rounded-[var(--radius-card)] overflow-hidden"
              data-slot="portrait"
              data-kind="portrait"
              data-alt="Portrait of Okefolahan Olamide Israel"
            >
              <img
                src="/images/Picture.jpg"
                alt="Okefolahan Olamide Israel"
                width="1024"
                height="1280"
                style={{ objectPosition: "50% 20%" }}
                loading="lazy"
              />
            </figure>
            <p className="text-muted text-sm mt-3">
              Okefolahan Olamide Israel, Lagos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
