"use client";

import { useTheme } from "./ThemeProvider";
import { useI18n } from "./I18nProvider";
import { LOCALES, type Locale } from "../../lib/i18n";

/**
 * Language switcher + light/dark toggle, rendered in the navigation bar.
 */
export default function SiteControls({
  className = "",
}: {
  className?: string;
}) {
  const { toggleTheme } = useTheme();
  const { locale, setLocale, t } = useI18n();

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div
        role="group"
        aria-label={t("controls.language")}
        className="flex items-stretch border border-border"
      >
        {LOCALES.map((option) => {
          const active = locale === option.code;
          return (
            <button
              key={option.code}
              type="button"
              onClick={() => setLocale(option.code as Locale)}
              aria-pressed={active}
              title={option.label}
              className={`font-mono text-[10px] tracking-widest px-2 py-1.5 transition-colors ${
                active
                  ? "bg-lime/10 text-lime"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {option.short}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={t("controls.theme")}
        title={t("controls.theme")}
        className="p-1.5 border border-border text-muted-foreground hover:text-lime hover:border-lime/40 transition-colors"
      >
        {/* Sun in dark mode (switch to light), moon in light mode. Chosen in CSS
            so server and client markup always match. */}
        <span className="hidden dark:block">
          <SunIcon />
        </span>
        <span className="block dark:hidden">
          <MoonIcon />
        </span>
      </button>
    </div>
  );
}

function SunIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}
