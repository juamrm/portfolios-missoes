import { LANG_OPTIONS, type Lang } from "../../i18n/translations";
import { useLanguage } from "../../i18n/LanguageContext";

export function LanguageSwitcher({ inverted = false }: { inverted?: boolean }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="pointer-events-auto flex items-center gap-1.5 sm:gap-2"
      role="group"
      aria-label={lang === "pt" ? "Idioma" : "Language"}
    >
      {LANG_OPTIONS.map((option, index) => {
        const active = lang === option.code;
        return (
          <span key={option.code} className="flex items-center gap-2">
            {index > 0 && (
              <span
                className={`hidden text-[10px] sm:inline ${
                  inverted ? "text-white/25" : "text-foreground/20"
                }`}
                aria-hidden
              >
                /
              </span>
            )}
            <button
              type="button"
              onClick={() => setLang(option.code as Lang)}
              aria-pressed={active}
              className={`min-h-11 min-w-8 px-1 text-[10px] tracking-[0.25em] uppercase transition-colors duration-300 ${
                active
                  ? inverted
                    ? "text-white"
                    : "text-foreground"
                  : inverted
                    ? "text-white/40 hover:text-white/70"
                    : "text-muted-foreground hover:text-foreground"
              }`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {option.label}
            </button>
          </span>
        );
      })}
    </div>
  );
}
