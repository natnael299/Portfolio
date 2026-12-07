import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useTheme } from "../context/theme";
import { Moon, Sun } from "lucide-react";

function Header() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  // handles language change
  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
  };

  const navItems = [
    { to: "/", key: "home" },
    { to: "/projects", key: "projects" },
    { to: "/about", key: "about" },
    { to: "/contact", key: "contact" },
  ];
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink className="wordmark" to="/" aria-label="Your Name — home">
          <span>Natnael Beyene</span>
        </NavLink>

        <nav className="primary-nav" aria-label="Main navigation">
          {navItems.map(({ to, key }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `nav-link${isActive ? " is-active" : ""}`
              }
            >
              {t(`nav.${key}`)}
            </NavLink>
          ))}
        </nav>

        <div
          className="language-switch"
          role="group"
          aria-label={t("nav.language")}
        >
          {["fi", "en", "sv"].map((language) => (
            <button
              className={`language-button${
                i18n.resolvedLanguage === language ? " is-selected" : ""
              }`}
              key={language}
              type="button"
              lang={language}
              aria-pressed={i18n.resolvedLanguage === language}
              onClick={() => changeLanguage(language)}
            >
              {language.toUpperCase()}
            </button>
          ))}
        </div>

        {/** Theme toggle button */}
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={
            theme === "light" ? "Switch to dark mode" : "Switch to light mode"
          }
          title={
            theme === "light" ? "Switch to dark mode" : "Switch to light mode"
          }
        >
          {theme === "light" ? (
            <Moon aria-hidden="true" />
          ) : (
            <Sun aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
