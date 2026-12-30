import Button from "./Button";
import Logo from "./Logo";
import ModeSwitcher from "./ModeSwitcher";
import Time from "./Time";

function Header({ setIsFormOpen }) {
  return (
    <header
      className="sticky top-0 w-full bg-paper border-b border-rule"
      style={{ zIndex: "var(--z-sticky-nav)", height: "var(--nav-height)" }}
    >
      <div className="container h-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 min-w-0">
          <Logo />
          <nav aria-label="Primary" className="hidden sm:flex items-center gap-2">
            <a href="#work" className="nav-link">
              Work
            </a>
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#skills" className="nav-link">
              Skills
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Time />
          <ModeSwitcher />
          <Button setIsFormOpen={setIsFormOpen} variant="secondary">
            Hire me
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;
