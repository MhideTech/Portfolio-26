import { LuMail } from "react-icons/lu";
import { EMAIL, SOCIALS } from "../data/socials";

function SocialMediaIcons({ className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`.trim()}>
      {SOCIALS.map(({ id, ariaLabel, href, icon: Icon }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className="btn btn--quiet btn--icon"
        >
          <Icon aria-hidden="true" size={18} />
        </a>
      ))}
      <a
        href={`mailto:${EMAIL}`}
        aria-label="Email"
        className="btn btn--quiet btn--icon"
      >
        <LuMail aria-hidden="true" size={18} />
      </a>
    </div>
  );
}

export default SocialMediaIcons;
