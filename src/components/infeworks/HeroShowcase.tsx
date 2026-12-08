// Infeworks — homepage hero showcase: real site photography from delivered projects,
// cross-fading with the project name and location, linking to its dossier when published.
import { useEffect, useState, useSyncExternalStore } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

import type { Bi } from "@/lib/sectors";

type Slide = {
  src: string;
  title: Bi;
  place: Bi;
  slug?: string;
};

const SLIDES: Slide[] = [
  {
    src: "/images/hero/booster-hall.webp",
    title: { en: "Booster & 16-Bar Fire Pump Hall", ar: "محطة الرفع وغرفة طلمبات الحريق 16 بار" },
    place: { en: "Qibli Qarun · Fayoum", ar: "قبلي قارون · الفيوم" },
  },
  {
    src: "/images/hero/sadat-ro-hall.webp",
    title: {
      en: "Food-Grade RO Desalination Plant",
      ar: "محطة تحلية بالتناضح العكسي للصناعات الغذائية",
    },
    place: { en: "Sadat City · Menoufia", ar: "مدينة السادات · المنوفية" },
    slug: "sadat-city-ro",
  },
  {
    src: "/images/hero/uf-hall.webp",
    title: {
      en: "Ultrafiltration & Groundwater Treatment",
      ar: "الترشيح الفائق ومعالجة المياه الجوفية",
    },
    place: { en: "El-Hamam · Matrouh", ar: "الحمام · مطروح" },
    slug: "multi-site-desalination-purification",
  },
  {
    src: "/images/hero/arish-pipeline.webp",
    title: { en: "9 km DN400 Water Transmission Main", ar: "خط نقل مياه DN400 بطول 9 كم" },
    place: { en: "El-Arish · North Sinai", ar: "العريش · شمال سيناء" },
    slug: "arish-water-supply",
  },
  {
    src: "/images/hero/toshka-station.webp",
    title: { en: "Desert Water & Wastewater Stations", ar: "محطات مياه وصرف صحي صحراوية" },
    place: { en: "Toshka & East Owinat", ar: "توشكى وشرق العوينات" },
    slug: "toshka-pumping-stations",
  },
];

const INTERVAL_MS = 5500;

// The hero backdrop follows the showcase: a tiny shared store, so only these two
// components re-render when the slide changes (not the whole homepage).
let currentSlide = 0;
const slideListeners = new Set<() => void>();
function publishSlide(i: number) {
  currentSlide = i;
  slideListeners.forEach((l) => l());
}
function subscribeSlide(l: () => void) {
  slideListeners.add(l);
  return () => {
    slideListeners.delete(l);
  };
}

const ambientSrc = (src: string) => src.replace(/\.webp$/, "-ambient.webp");

/**
 * Hero background tinted by the project photo currently in the showcase: a tiny,
 * pre-blurred copy of the same photo, cross-fading as the slide changes, under a
 * dark gradient that keeps the text side legible.
 */
export function HeroAmbientBackdrop({ isAr }: { isAr: boolean }) {
  const index = useSyncExternalStore(
    subscribeSlide,
    () => currentSlide,
    () => 0,
  );
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{ backgroundColor: "#070e1a" }}
    >
      {SLIDES.map((s, i) => (
        <img
          key={s.src}
          src={ambientSrc(s.src)}
          alt=""
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out"
          style={{
            opacity: i === index ? 1 : 0,
            transform: "scale(1.2)",
            filter: "blur(24px) saturate(2.1) contrast(1.15)",
          }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, rgba(7,14,26,0.55) 0%, rgba(7,14,26,0) 28%, rgba(7,14,26,0) 70%, rgba(7,14,26,0.9) 100%), linear-gradient(${isAr ? "to left" : "to right"}, rgba(7,14,26,0.92) 0%, rgba(7,14,26,0.7) 42%, rgba(7,14,26,0.12) 100%)`,
        }}
      />
    </div>
  );
}

export default function HeroShowcase({ locale, isAr }: { locale: string; isAr: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => publishSlide(index), [index]);
  useEffect(() => () => publishSlide(0), []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, reduceMotion]);

  const slide = SLIDES[index]!;
  const t = (en: string, ar: string) => (isAr ? ar : en);

  return (
    <figure
      className="relative overflow-hidden rounded-lg border shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]"
      style={{ borderColor: "var(--iw-dark-border)", backgroundColor: "var(--iw-dark-deep)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[4/3] w-full">
        {SLIDES.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={isAr ? s.title.ar : s.title.en}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={i === 0 ? "high" : "low"}
            aria-hidden={i !== index}
            className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] ease-out"
            style={{
              opacity: i === index ? 1 : 0,
              transform: i === index && !reduceMotion ? "scale(1.06)" : "scale(1)",
              transitionDuration: `1200ms, ${INTERVAL_MS + 1200}ms`,
            }}
          />
        ))}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(7,14,26,0.92) 0%, rgba(7,14,26,0.35) 45%, rgba(7,14,26,0.05) 70%)",
          }}
        />
        <span
          className="label-mono absolute start-4 top-4 rounded-sm px-2.5 py-1 text-[11px]"
          style={{ backgroundColor: "rgba(7,14,26,0.7)", color: "var(--iw-dark-text-muted)" }}
        >
          {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
        </span>
      </div>

      <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p
          className="label-mono inline-flex items-center gap-1.5 text-xs"
          style={{ color: "var(--iw-dark-accent)" }}
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {isAr ? slide.place.ar : slide.place.en}
        </p>
        <p
          className="display-md mt-2 text-lg leading-snug text-white sm:text-xl"
          aria-live="polite"
        >
          {isAr ? slide.title.ar : slide.title.en}
        </p>
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            {SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={t(`Show project ${i + 1}`, `عرض المشروع ${i + 1}`)}
                aria-current={i === index}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === index ? 28 : 10,
                  backgroundColor: i === index ? "var(--iw-dark-accent)" : "rgba(255,255,255,0.35)",
                }}
              />
            ))}
          </div>
          {slide.slug ? (
            <Link
              to="/$locale/work/$slug"
              params={{ locale, slug: slide.slug }}
              preload={false}
              className="label-mono inline-flex shrink-0 items-center gap-1.5 text-xs text-white transition-opacity hover:opacity-80"
            >
              {t("View project", "عرض المشروع")}
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          ) : null}
        </div>
      </figcaption>
    </figure>
  );
}
