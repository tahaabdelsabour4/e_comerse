import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { useCartStore } from "../../store/cartStore";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/account", label: "Account" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isArabic, toggleLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const itemCount = useCartStore((state) => state.getItemCount());

  function toggleMenu() {
    setIsMenuOpen((open) => !open);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="container-page flex h-16 items-center justify-between">
        <NavLink
          to="/"
          className="text-xl font-black tracking-tight text-brand-700 dark:text-brand-500"
          aria-label="Souq home"
        >
          SOUQ<span className="text-accent">.</span>
        </NavLink>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors hover:text-brand-600 ${
                  isActive
                    ? "text-brand-700 dark:text-brand-500"
                    : "text-slate-600 dark:text-slate-300"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="icon-button"
            aria-label={isArabic ? "Switch to English" : "Switch to Arabic"}
          >
            {isArabic ? "EN" : "ع"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="icon-button"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? "☀" : "☾"}
          </button>
          <NavLink
            to="/cart"
            className="icon-button relative"
            aria-label={`Cart with ${itemCount} items`}
          >
            Bag
            {itemCount > 0 && (
              <span className="absolute -end-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[10px] text-white">
                {itemCount}
              </span>
            )}
          </NavLink>
          <button
            type="button"
            className="icon-button md:hidden"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-slate-200 px-5 py-4 dark:border-slate-800 md:hidden"
          aria-label="Mobile primary"
        >
          <div className="container-page flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
