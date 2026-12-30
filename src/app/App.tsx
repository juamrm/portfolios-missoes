import { useState, useEffect, useRef, type ReactNode } from "react";
import { ChevronDown, X } from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";
import type { BioPart } from "../i18n/translations";
import imgTeaserMicelio from "../imports/teaser_micelio_.webp";
import imgCartazFestival from "../imports/cartazfestival.webp";
import imgLogoBranco from "../imports/labirintus_logo_branco.webp";
import imgLogoPreto from "../imports/labirintus_logo_preto.webp";
import imgCnpq from "../imports/cnpq_.webp";
import imgLogoCcm from "../imports/logo_ccm.webp";
import imgMicelioSinopse from "../imports/micelio_sinopse.webp";
import imgEvt1 from "../imports/conjugando1.webp";
import imgEvt2 from "../imports/conjugando2.webp";
import imgEvt3 from "../imports/conjugando3.webp";
import imgEvt4 from "../imports/conjugando4.webp";
import imgEvt5 from "../imports/conjugando5.webp";
import imgEvt6 from "../imports/conjugando6.webp";
import imgEvt7 from "../imports/conjugando7.webp";
import imgEvt8 from "../imports/conjugando8.webp";
import imgEvt9 from "../imports/conjugando9.webp";
import imgLivro1 from "../imports/livroCCM7.webp";
import imgLivro2 from "../imports/livroCCM6.webp";
import imgLivro3 from "../imports/livroCCM5.webp";
import imgLivro4 from "../imports/livroccm4.webp";
import imgLivro5 from "../imports/livro_CCM3.webp";
import imgLivro6 from "../imports/livroCCM2.webp";
import imgLivro7 from "../imports/livroCCM.webp";

const eventImages = [
  imgEvt1,
  imgEvt2,
  imgEvt3,
  imgEvt4,
  imgEvt5,
  imgEvt6,
  imgEvt7,
  imgEvt8,
  imgEvt9,
];

const bookImages = [
  imgLivro7,
  imgLivro6,
  imgLivro5,
  imgLivro4,
  imgLivro3,
  imgLivro2,
  imgLivro1,
];

const BioLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-accent underline underline-offset-[3px] decoration-accent/40 hover:decoration-accent hover:text-foreground transition-colors"
    onClick={(e) => e.stopPropagation()}
  >
    {children}
  </a>
);

function BioContent({ parts }: { parts: BioPart[] }) {
  return (
    <>
      {parts.map((part, index) => {
        if (part.type === "break") {
          return <span key={index} className="block mt-4" />;
        }
        if (part.type === "link") {
          return (
            <BioLink key={index} href={part.href}>
              {part.label}
            </BioLink>
          );
        }
        return <span key={index}>{part.value}</span>;
      })}
    </>
  );
}

const BIOS = {
  felipe: { name: "Felipe Raizer" },
  juliana: { name: "Juliana Amorim" },
} as const;

type BioKey = keyof typeof BIOS;

export default function App() {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const [hoveredDot, setHoveredDot] = useState<number | null>(null);
  const [openBio, setOpenBio] = useState<BioKey | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const bioCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const slideCount = t.nav.slides.length;
  const isDarkSlide = activeSlide === 4 || activeSlide === 5;

  const openPersonBio = (key: BioKey) => {
    if (bioCloseTimer.current) {
      clearTimeout(bioCloseTimer.current);
      bioCloseTimer.current = null;
    }
    setOpenBio(key);
  };

  const scheduleCloseBio = () => {
    if (bioCloseTimer.current) clearTimeout(bioCloseTimer.current);
    bioCloseTimer.current = setTimeout(() => setOpenBio(null), 120);
  };

  useEffect(() => {
    return () => {
      if (bioCloseTimer.current) clearTimeout(bioCloseTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!openBio) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenBio(null);
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [openBio]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleScroll = () => {
      const h = container.clientHeight;
      const idx = Math.round(container.scrollTop / h);
      setActiveSlide(Math.min(idx, slideCount - 1));
      if (openBio) setOpenBio(null);
    };
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [openBio, slideCount]);

  const scrollToSlide = (i: number) => {
    const container = containerRef.current;
    if (!container) return;
    container.scrollTo({ top: i * container.clientHeight, behavior: "smooth" });
  };

  const PersonName = ({
    person,
    children,
  }: {
    person: BioKey;
    children: ReactNode;
  }) => (
    <button
      type="button"
      onMouseEnter={() => openPersonBio(person)}
      onMouseLeave={scheduleCloseBio}
      onClick={(e) => {
        e.preventDefault();
        setOpenBio((prev) => (prev === person ? null : person));
      }}
      className="inline font-medium text-foreground underline decoration-foreground/30 underline-offset-[5px] hover:decoration-accent hover:text-accent transition-colors duration-300 cursor-pointer"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
      aria-expanded={openBio === person}
      aria-haspopup="dialog"
      aria-controls="bio-dialog"
    >
      {children}
    </button>
  );

  return (
    <div className="relative h-dvh overflow-hidden bg-background">
      {/* Bio overlay + card */}
      {openBio && (
        <>
          <div
            className="fixed inset-0 z-[60] bg-[#1C1813]/25 backdrop-blur-[4px] transition-opacity duration-300"
            onClick={() => setOpenBio(null)}
            aria-hidden
          />
          <div
            id="bio-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bio-dialog-title"
            onMouseEnter={() => openPersonBio(openBio)}
            onMouseLeave={scheduleCloseBio}
            className="fixed z-[70] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,28rem)] max-h-[min(70dvh,32rem)] flex flex-col rounded-xl border border-foreground/10 bg-[#F7F3EA] shadow-[0_24px_80px_rgba(28,24,19,0.22)]"
          >
            <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-3 shrink-0">
              <div className="min-w-0 pt-0.5">
                <p
                  className="text-[9px] tracking-[0.35em] uppercase text-muted-foreground mb-2"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.bio.eyebrow}
                </p>
                <h3
                  id="bio-dialog-title"
                  className="text-xl text-foreground leading-snug"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {BIOS[openBio].name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenBio(null)}
                aria-label={t.bio.close}
                className="shrink-0 flex items-center justify-center w-11 h-11 -mr-1.5 -mt-1.5 rounded-full text-foreground/55 hover:text-foreground hover:bg-foreground/5 active:bg-foreground/10 transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>
            <div
              className="px-5 pb-6 overflow-y-auto overscroll-contain"
              style={{ scrollbarWidth: "thin" }}
            >
              <div
                className="text-sm text-foreground/75 leading-[1.75]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <BioContent parts={t.bio[openBio]} />
              </div>
            </div>
          </div>
        </>
      )}

      {/* Fixed header */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between gap-3 px-5 py-4 sm:px-8 sm:py-5 pointer-events-none"
        style={{ mixBlendMode: "normal" }}
      >
        <span
          className={`min-w-0 truncate text-[9px] tracking-[0.18em] uppercase transition-colors duration-500 sm:text-[10px] sm:tracking-[0.32em] ${
            isDarkSlide ? "text-white/50" : "text-muted-foreground"
          }`}
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {t.header.siteName}
        </span>
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <LanguageSwitcher inverted={isDarkSlide} />
          <span
            className={`whitespace-nowrap text-[10px] tracking-[0.25em] uppercase transition-colors duration-500 ${
              isDarkSlide ? "text-white/40" : "text-muted-foreground"
            }`}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {String(activeSlide + 1).padStart(2, "0")} /{" "}
            {String(slideCount).padStart(2, "0")}
          </span>
        </div>
      </header>

      {/* Dot navigation */}
      <nav className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 items-end">
        {t.nav.slides.map((label, i) => (
          <button
            key={i}
            onClick={() => scrollToSlide(i)}
            onMouseEnter={() => setHoveredDot(i)}
            onMouseLeave={() => setHoveredDot(null)}
            aria-label={label}
            className="group flex items-center gap-3"
          >
            <span
              className={`text-[10px] tracking-[0.15em] transition-all duration-200 whitespace-nowrap ${
                isDarkSlide ? "text-white/60" : "text-foreground/55"
              } ${hoveredDot === i ? "opacity-100" : "opacity-0"}`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                activeSlide === i
                  ? `w-2 h-2 ${isDarkSlide ? "bg-white" : "bg-foreground"}`
                  : `w-1.5 h-1.5 ${
                      isDarkSlide
                        ? "bg-white/30 group-hover:bg-white/60"
                        : "bg-foreground/25 group-hover:bg-foreground/55"
                    }`
              }`}
            />
          </button>
        ))}
      </nav>

      {/* Slides container */}
      <div
        ref={containerRef}
        className="h-dvh overflow-y-scroll snap-y snap-mandatory"
        style={{ scrollbarWidth: "none" }}
      >
        {/* ─── Slide 0: Cover ─── */}
        <section
          className="snap-start h-dvh flex flex-col items-center justify-center relative overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 50%, #EDE8DC 0%, #E3DAC8 50%, #D6CCBA 100%)",
          }}
        >
          {/* Subtle grid texture */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, #1C1813 0px, #1C1813 1px, transparent 1px, transparent 48px), repeating-linear-gradient(90deg, #1C1813 0px, #1C1813 1px, transparent 1px, transparent 48px)",
            }}
          />
          <div className="relative flex flex-col items-center">
            <div className="w-px h-14 bg-foreground/15 mb-10" />
            <a
              href="https://projetozonasdetransicao.figma.site"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-10 max-w-[13.5rem] px-2 text-center text-[10px] leading-relaxed tracking-[0.18em] text-muted-foreground uppercase hover:text-foreground transition-colors duration-300 sm:max-w-xl sm:tracking-[0.45em]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {t.cover.kicker}
            </a>
            <h1
              className="text-[clamp(3rem,10vw,7rem)] font-normal text-foreground text-center leading-[1.05] mb-1"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {t.cover.title}
            </h1>
            <h1
              className="text-[clamp(3rem,10vw,7rem)] font-normal text-foreground text-center leading-[1.05]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {t.cover.subtitle}
            </h1>
            <div className="flex items-center gap-6 mt-12 mb-14">
              <div className="w-16 h-px bg-foreground/15" />
              <span
                className="text-[9px] tracking-[0.35em] text-muted-foreground uppercase"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                2026
              </span>
              <div className="w-16 h-px bg-foreground/15" />
            </div>
            <button
              onClick={() => scrollToSlide(1)}
              className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              <span
                className="text-[10px] tracking-[0.3em] uppercase"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {t.cover.explore}
              </span>
              <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
            </button>
          </div>
        </section>

        {/* ─── Slide 1: A+R Produções Culturais ─── */}
        <section className="snap-start h-dvh flex items-center justify-center bg-background relative overflow-hidden">
          {/* Decorative large number */}
          <span
            className="absolute right-0 bottom-0 text-[18rem] font-normal text-foreground/[0.025] leading-none select-none pointer-events-none"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            01
          </span>
          <div
            className="relative max-w-5xl w-full px-8 md:px-16 overflow-y-auto max-h-[calc(100dvh-6rem)] py-4"
            style={{ scrollbarWidth: "none" }}
          >
            <div className="grid md:grid-cols-2 gap-16 items-center">
              {/* Left */}
              <div className="flex flex-col gap-7">
                <div>
                  <p
                    className="text-[10px] tracking-[0.4em] text-muted-foreground uppercase mb-5"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {t.ar.kicker}
                  </p>
                  <h2
                    className="text-[clamp(2rem,5vw,3.5rem)] font-normal text-foreground leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {t.ar.name}
                  </h2>
                  <h2
                    className="text-[clamp(1.2rem,3vw,2rem)] font-normal text-foreground leading-tight mt-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {t.ar.subtitleLine1}
                    <br />
                    {t.ar.subtitleLine2}
                  </h2>
                </div>
                <div className="w-10 h-px bg-foreground/15" />
                <div>
                  <p
                    className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-3"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {t.ar.direction}
                  </p>
                  <ul className="space-y-1.5">
                    {t.ar.directors.map((name) => (
                      <li
                        key={name}
                        className="text-sm text-foreground/75"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p
                    className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-2"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {t.ar.since}
                  </p>
                  <p
                    className="text-sm text-foreground/75"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {t.ar.sinceYear}
                  </p>
                </div>
                <a
                  href="https://amaisr.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-accent hover:text-foreground transition-colors duration-300 group"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span className="border-b border-accent/40 group-hover:border-foreground/40 pb-px transition-colors duration-300">
                    amaisr.com
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </a>
              </div>
              {/* Right — story + missão only (no Direção/Desde) */}
              <div className="flex flex-col gap-6">
                <p
                  className="text-base text-foreground/80 leading-[1.75]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.ar.story1}
                </p>
                <p
                  className="text-base text-foreground/80 leading-[1.75]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.ar.story2}
                </p>
                <p
                  className="text-base text-foreground/80 leading-[1.75]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.ar.story3Before}
                  <PersonName person="felipe">Felipe Raizer</PersonName>
                  {t.ar.story3Between}
                  <PersonName person="juliana">Juliana Amorim</PersonName>
                  {t.ar.story3After}
                </p>
                <blockquote className="border-l-2 border-foreground/15 pl-5 py-1">
                  <p
                    className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-2"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {t.ar.mission}
                  </p>
                  <p
                    className="text-base italic text-foreground/65 leading-relaxed"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {t.ar.missionText}
                  </p>
                </blockquote>
                <a
                  href="https://projetozonasdetransicao.figma.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-accent hover:text-foreground transition-colors duration-300 group"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span className="border-b border-accent/40 group-hover:border-foreground/40 pb-px transition-colors duration-300">
                    {t.ar.projectLink}
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Slide 2: Grupo Labirintus ─── */}
        <section className="snap-start h-dvh flex items-center justify-center bg-background relative overflow-hidden">
          {/* Decorative large number */}
          <span
            className="absolute right-0 bottom-0 text-[18rem] font-normal text-foreground/[0.025] leading-none select-none pointer-events-none"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            02
          </span>
          <div
            className="relative max-w-5xl w-full px-8 md:px-16 overflow-y-auto max-h-[calc(100dvh-6rem)] py-4"
            style={{ scrollbarWidth: "none" }}
          >
            <div className="grid md:grid-cols-2 gap-16 items-center">
              {/* Left */}
              <div className="flex flex-col gap-7">
                <div>
                  <p
                    className="text-[10px] tracking-[0.4em] text-muted-foreground uppercase mb-5"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {t.labirintus.kicker}
                  </p>
                  <ImageWithFallback
                    src={imgLogoPreto}
                    alt="Grupo Labirintus"
                    className="w-28 h-28 object-contain mb-6"
                    width={112}
                    height={112}
                  />
                  <h2
                    className="text-[clamp(2rem,5vw,3.5rem)] font-normal text-foreground leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {t.labirintus.nameLine1}
                    <br />
                    {t.labirintus.nameLine2}
                  </h2>
                </div>
                <div className="w-10 h-px bg-foreground/15" />
                <div>
                  <p
                    className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-3"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {t.labirintus.membersLabel}
                  </p>
                  <ul className="space-y-1.5">
                    {t.labirintus.members.map((name) => (
                      <li
                        key={name}
                        className="text-sm text-foreground/75"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* Right */}
              <div className="flex flex-col gap-6">
                <p
                  className="text-base text-foreground/80 leading-[1.75]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.labirintus.intro}
                </p>
                <p
                  className="text-base text-foreground/80 leading-[1.75]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.labirintus.practice}
                </p>
                <blockquote className="border-l-2 border-foreground/15 pl-5 py-1">
                  <p
                    className="text-base italic text-foreground/65 leading-relaxed"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {t.labirintus.quote}
                  </p>
                </blockquote>
                <button
                  onClick={() => scrollToSlide(3)}
                  className="self-start flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-accent hover:text-foreground transition-colors duration-300 group"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span className="border-b border-accent/40 group-hover:border-foreground/40 pb-px transition-colors duration-300">
                    {t.labirintus.manifestoCta}
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Slide 3: Manifesto ─── */}
        <section
          className="snap-start h-dvh flex flex-col relative overflow-hidden"
          style={{ background: "#EEE9DF" }}
        >
          {/* Scrollable text area */}
          <div
            className="flex-1 overflow-y-auto px-6 pt-24 pb-20"
            style={{ scrollbarWidth: "none" }}
          >
            <div className="max-w-xl mx-auto">
              <div className="flex flex-col items-center mb-10">
                <p
                  className="text-[9px] tracking-[0.45em] text-muted-foreground uppercase mb-4"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.manifesto.kicker}
                </p>
                <div className="w-6 h-px bg-foreground/20" />
              </div>

              <div className="space-y-5">
                {t.manifesto.paragraphs.map((para, i) => {
                  if (para.variant === "headline") {
                    return (
                      <p
                        key={i}
                        className="text-[clamp(1.5rem,3.5vw,2.2rem)] font-normal text-foreground text-center leading-snug"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {para.text}
                      </p>
                    );
                  }
                  if (para.variant === "headline-italic") {
                    return (
                      <p
                        key={i}
                        className="text-[clamp(1.5rem,3.5vw,2.2rem)] font-normal italic text-foreground text-center leading-snug mb-8"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {para.text}
                      </p>
                    );
                  }
                  if (para.variant === "lyric") {
                    return (
                      <p
                        key={i}
                        className="text-lg md:text-xl font-normal italic text-foreground/85 text-center leading-relaxed"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {para.text}
                      </p>
                    );
                  }
                  return (
                    <p
                      key={i}
                      className="text-base md:text-[1.05rem] font-normal text-foreground/75 leading-[1.85]"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {para.text}
                    </p>
                  );
                })}
              </div>

              <div className="mt-12 pt-7 border-t border-foreground/10">
                <p
                  className="text-xs text-muted-foreground leading-relaxed italic"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.manifesto.footnote}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom fade */}
          <div
            className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
            style={{
              background: "linear-gradient(to top, #EEE9DF 0%, transparent 100%)",
            }}
          />
          {/* Scroll hint */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none">
            <span
              className="text-[9px] tracking-[0.3em] text-muted-foreground/60 uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {t.manifesto.scrollHint}
            </span>
            <ChevronDown className="w-3 h-3 text-muted-foreground/50 animate-bounce" />
          </div>
        </section>

        {/* ─── Slide 4: FILE 2026 / Micélio ─── */}
        <section className="snap-start h-dvh flex items-center justify-center relative overflow-hidden bg-black">
          {/* Background image */}
          <div className="absolute inset-0">
            <ImageWithFallback
              src={imgTeaserMicelio}
              alt={t.file.teaserAlt}
              className="w-full h-full object-cover opacity-45"
              width={1600}
              height={900}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-6xl w-full px-8 md:px-16 grid md:grid-cols-[1fr_320px] gap-10 items-center">
            {/* Left: info */}
            <div className="flex flex-col gap-5">
              <p
                className="text-[9px] tracking-[0.45em] text-white/50 uppercase"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {t.file.kicker}
              </p>
              <h2
                className="text-[clamp(3rem,8vw,5.5rem)] font-normal text-white leading-[0.95] tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t.file.title}
              </h2>
              <div className="w-10 h-px bg-white/25" />
              <p
                className="text-base text-white/75 leading-[1.75] max-w-md"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {t.file.selectedBefore}
                <strong className="text-white font-medium">
                  {t.file.selectedCount}
                </strong>
                {t.file.selectedMid}
                <strong className="text-white font-medium">
                  {t.file.selectedCategory}
                </strong>
                {t.file.selectedAfter}
              </p>
              <p
                className="text-base text-white/75 leading-[1.75] max-w-md"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <em
                  className="text-white"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t.file.workTitle}
                </em>
                {t.file.displayBefore}
                <strong className="text-white font-medium">
                  {t.file.displayArtists}
                </strong>
                {t.file.displayMid}
                <strong className="text-white font-medium">
                  {t.file.displayDates}
                </strong>
              </p>
              <div className="flex items-center gap-3 pt-1">
                <ImageWithFallback
                  src={imgLogoBranco}
                  alt="Labirintus"
                  className="w-9 h-9 object-contain opacity-80"
                  width={36}
                  height={36}
                />
                <span
                  className="text-[10px] text-white/45 tracking-[0.3em] uppercase"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.file.groupName}
                </span>
              </div>
            </div>

            {/* Right: festival poster — prominent */}
            <div className="hidden md:flex justify-end items-center">
              <div className="relative">
                {/* Glow behind poster */}
                <div className="absolute inset-0 scale-95 blur-2xl opacity-30 bg-gradient-to-b from-blue-400 via-purple-500 to-pink-500 rounded-xl" />
                <ImageWithFallback
                  src={imgCartazFestival}
                  alt={t.file.posterAlt}
                  className="relative w-72 object-contain rounded-lg shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
                  width={288}
                  height={470}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ─── Slide 5: Micélio · Sinopse ─── */}
        <section className="snap-start h-dvh flex items-center justify-center relative overflow-hidden bg-black">
          {/* Background */}
          <div className="absolute inset-0">
            <ImageWithFallback
              src={imgMicelioSinopse}
              alt={t.synopsis.imageAlt}
              className="w-full h-full object-cover opacity-35"
              width={1600}
              height={900}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
          </div>

          {/* Content */}
          <div
            className="relative z-10 max-w-3xl w-full px-8 md:px-16 overflow-y-auto max-h-[calc(100dvh-6rem)] py-4"
            style={{ scrollbarWidth: "none" }}
          >
            <div className="flex flex-col gap-6">
              <div>
                <p
                  className="text-[9px] tracking-[0.45em] text-white/40 uppercase mb-4"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.synopsis.kicker}
                </p>
                <h2
                  className="text-[clamp(2.2rem,6vw,4rem)] font-normal italic text-white leading-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t.synopsis.title}
                </h2>
              </div>

              <div className="w-10 h-px bg-white/20" />

              <p
                className="text-base md:text-lg text-white/80 leading-[1.85]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t.synopsis.p1Before}
                <em className="text-white">{t.synopsis.p1Hyphae}</em>
                {t.synopsis.p1After}
              </p>
              <p
                className="text-base md:text-lg text-white/80 leading-[1.85]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t.synopsis.p2Before}
                <em className="text-white">{t.synopsis.p2Title}</em>
                {t.synopsis.p2After}
              </p>
              <p
                className="text-base md:text-lg text-white/80 leading-[1.85]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t.synopsis.p3}
              </p>

              <blockquote className="border-l-2 border-white/20 pl-5 py-1 mt-2">
                <p
                  className="text-lg md:text-xl italic text-white/70 leading-relaxed"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t.synopsis.quote}
                </p>
              </blockquote>
            </div>
          </div>

          {/* Bottom fade */}
          <div
            className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
            style={{
              background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
            }}
          />
        </section>

        {/* ─── Slide 6: InterLab21CCM ─── */}
        <section className="snap-start h-dvh flex items-center justify-center bg-background relative overflow-hidden">
          {/* Decorative large number */}
          <span
            className="absolute left-0 top-0 text-[18rem] font-normal text-foreground/[0.025] leading-none select-none pointer-events-none"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            03
          </span>

          <div
            className="relative max-w-5xl w-full px-8 md:px-16 overflow-y-auto max-h-[calc(100dvh-6rem)] py-4"
            style={{ scrollbarWidth: "none" }}
          >
            {/* Header row */}
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-8">
              <div>
                <p
                  className="text-[9px] tracking-[0.4em] text-muted-foreground uppercase mb-4"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.interlab.kicker}
                </p>
                <h2
                  className="text-[clamp(2rem,5vw,3.5rem)] font-normal text-foreground leading-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t.interlab.name}
                </h2>
                <p
                  className="text-sm text-muted-foreground mt-2"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.interlab.program}
                </p>
              </div>
              <div className="flex items-center gap-5 pb-1">
                <ImageWithFallback
                  src={imgCnpq}
                  alt="CNPq"
                  className="h-8 object-contain opacity-80"
                  width={160}
                  height={32}
                />
                <div className="w-px h-8 bg-foreground/10" />
                <ImageWithFallback
                  src={imgLogoCcm}
                  alt="CCM PUC-SP"
                  className="h-8 object-contain opacity-80"
                  width={40}
                  height={32}
                />
              </div>
            </div>

            <div className="w-full h-px bg-foreground/10 mb-10" />

            <div className="grid md:grid-cols-2 gap-12">
              {/* Left: description */}
              <div className="space-y-5">
                <p
                  className="text-base text-foreground/78 leading-[1.8]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.interlab.p1Before}
                  <strong className="text-foreground font-medium">
                    {t.interlab.p1Lead}
                  </strong>
                  {t.interlab.p1After}
                </p>
                <p
                  className="text-base text-foreground/78 leading-[1.8]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.interlab.p2Before}
                  <em style={{ fontFamily: "'Playfair Display', serif" }}>
                    {t.interlab.p2Title}
                  </em>
                  {t.interlab.p2After}
                </p>
                <p
                  className="text-base text-foreground/78 leading-[1.8]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.interlab.p3}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {t.interlab.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-3 py-1 border border-foreground/15 text-muted-foreground rounded-full"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: publications */}
              <div className="space-y-5">
                <p
                  className="text-[9px] tracking-[0.35em] uppercase text-muted-foreground"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.interlab.publications}
                </p>

                {/* Book covers grid — 2 rows */}
                <div className="grid grid-cols-4 gap-4 items-start">
                  {t.interlab.books.map((title, i) => (
                    <div key={title} className="group flex flex-col gap-2">
                      <div className="overflow-hidden rounded shadow-md transition-shadow duration-300 group-hover:shadow-lg bg-muted">
                        <ImageWithFallback
                          src={bookImages[i]}
                          alt={title}
                          className="w-full h-auto object-contain transition-transform duration-400 group-hover:scale-105"
                          width={240}
                          height={336}
                        />
                      </div>
                      <p
                        className="text-[10px] text-muted-foreground leading-snug line-clamp-2 italic"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {title}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-1 border-t border-foreground/8">
                  <a
                    href="https://sites.google.com/view/interlab21ccm/p%C3%A1gina-inicial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] tracking-[0.2em] uppercase text-accent hover:text-foreground transition-colors duration-300 border-b border-accent/30 hover:border-foreground/30 pb-px"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    InterLab21CCM →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Slide 7: Eventos InterLab21CCM ─── */}
        <section className="snap-start h-dvh flex flex-col bg-card relative overflow-hidden">
          <div
            className="flex-1 overflow-y-auto px-8 md:px-14 pt-24 pb-10"
            style={{ scrollbarWidth: "none" }}
          >
            <div className="max-w-6xl mx-auto">
              {/* Header */}
              <div className="flex items-end justify-between mb-8">
                <div>
                  <p
                    className="text-[9px] tracking-[0.4em] text-muted-foreground uppercase mb-3"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {t.events.kicker}
                  </p>
                  <h2
                    className="text-[clamp(1.8rem,4vw,3rem)] font-normal text-foreground leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {t.events.title}
                  </h2>
                </div>
                <span
                  className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase pb-1"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.events.years}
                </span>
              </div>

              <div className="w-full h-px bg-foreground/10 mb-8" />

              {/* Mosaic — CSS columns for organic flow */}
              <div className="columns-2 md:columns-4 gap-3">
                {t.events.photos.map((label, i) => (
                  <div
                    key={label}
                    className="break-inside-avoid mb-3 overflow-hidden rounded group relative bg-muted"
                  >
                    <ImageWithFallback
                      src={eventImages[i]}
                      alt={label}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                      width={400}
                      height={400}
                    />
                    {/* Label on hover */}
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-colors duration-300 flex items-end">
                      <p
                        className="w-full px-3 py-2 text-[10px] text-white translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 leading-snug"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom fade */}
          <div
            className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
            style={{
              background: "linear-gradient(to top, var(--card), transparent)",
            }}
          />
        </section>
      </div>
    </div>
  );
}
