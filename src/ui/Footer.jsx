import { EMAIL } from "../data/socials";
import SocialMediaIcons from "./SocialMediaIcons";

function Footer({ setIsFormOpen }) {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="footer-band">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-rule">
          <div className="min-w-0">
            <h2 className="text-ink">Tell me about your next project</h2>
            <p className="lead text-muted mt-3">
              Available for web apps, mobile products, and technical teaching.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${EMAIL}`}
              className="btn btn--secondary"
            >
              Send me an email
            </a>
            <button
              type="button"
              onClick={() => setIsFormOpen(true)}
              className="btn btn--quiet"
            >
              Open form
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10">
          <div>
            <p className="text-ink font-medium text-sm mb-3">Sections</p>
            <ul className="flex flex-col gap-2 list-none p-0 m-0 text-sm">
              <li>
                <a href="#work" className="text-link">
                  Selected work
                </a>
              </li>
              <li>
                <a href="#about" className="text-link">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="text-link">
                  Tools and stack
                </a>
              </li>
              <li>
                <a
                  href="/resume/Okefolahan Olamide Resume.pdf"
                  download
                  className="text-link"
                >
                  Download CV
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-ink font-medium text-sm mb-3">Direct</p>
            <p className="text-sm text-muted leading-relaxed">
              Lagos, Nigeria
              <br />
              <a
                href={`mailto:${EMAIL}`}
                className="text-link"
              >
                {EMAIL}
              </a>
            </p>
          </div>

          <div className="sm:flex sm:flex-col sm:items-end">
            <p className="text-ink font-medium text-sm mb-3">Profiles</p>
            <SocialMediaIcons />
            <p className="measured text-muted text-xs mt-6">
              © {year} Okefolahan Olamide Israel
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
