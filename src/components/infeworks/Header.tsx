import { useEffect, useId, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";

import { catalogueLanguageHref } from "@/lib/catalogue-navigation";
import { trackMetaContact } from "@/lib/meta-pixel";

import Logo from "@/components/infeworks/Logo";

type Locale = "en" | "ar";

const NAV = [
  { to: "/$locale/what-we-do" as const, en: "What We Do", ar: "ما نقوم به" },
  { to: "/$locale/work" as const, en: "Our Work", ar: "أعمالنا" },
  { to: "/$locale/about" as const, en: "About", ar: "من نحن" },
  { to: "/$locale/contact" as const, en: "Contact", ar: "اتصل بنا" },
];

const PHONE_DISPLAY = "+20 104 479 4499";
const PHONE_DIGITS = "201044794499";

const arabicFont = { fontFamily: "var(--font-arabic)" } as const;

/** Two-state language switch: the current language is shown filled, the other is the link. */
function LanguageSwitch({ isAr, otherHref }: { isAr: boolean; otherHref: string }) {
  const options = [
    { code: "en" as const, label: "EN", font: undefined },
    { code: "ar" as const, label: "عربي", font: arabicFont },
  ];
  return (
    <div
      role="group"
      aria-label={isAr ? "اللغة" : "Language"}
      className="inline-flex items-center rounded-full border p-0.5"
      style={{ borderColor: "rgba(255,255,255,0.18)", backgroundColor: "rgba(255,255,255,0.04)" }}
    >
      {options.map((opt) => {
        const current = (opt.code === "ar") === isAr;
        const base =
          "inline-flex min-h-9 min-w-10 items-center justify-center rounded-full px-3 text-xs font-semibold transition-colors duration-200";
        return current ? (
          <span
            key={opt.code}
            aria-current="true"
            className={base}
            style={{ backgroundColor: "#ffffff", color: "#070e1a", ...opt.font }}
          >
            {opt.label}
          </span>
        ) : (
          <a
            key={opt.code}
            href={otherHref}
            aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
            className={`${base} text-white/75 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--iw-dark-accent)]`}
            style={opt.font}
          >
            {opt.label}
          </a>
        );
      })}
    </div>
  );
}

export function Header() {
  const { pathname, searchStr } = useRouterState({ select: (s) => s.location });
  const locale: Locale = pathname.startsWith("/ar") ? "ar" : "en";
  const isAr = locale === "ar";
  const otherHref = catalogueLanguageHref(pathname, searchStr);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => setOpen(false), [pathname, searchStr]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const t = (en: string, ar: string) => (isAr ? ar : en);

  return (
    <>
      <header
        className={`sticky top-0 border-b ${open ? "z-[65]" : "z-50"}`}
        style={{
          backgroundColor: "#08111f",
          borderColor: "rgba(255,255,255,0.08)",
          boxShadow: "0 12px 32px -24px rgba(0,0,0,0.9)",
        }}
      >
        <div className="mx-auto flex w-full max-w-[1400px] items-center gap-6 px-5 py-3 md:px-10">
          <Link
            to="/$locale"
            params={{ locale }}
            aria-label={isAr ? "إنفيوركس — الصفحة الرئيسية" : "Infeworks — home"}
            className="inline-flex min-h-11 min-w-11 items-center transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--iw-dark-accent)]"
          >
            <Logo variant="light" isAr={isAr} />
          </Link>

          <nav
            aria-label={isAr ? "التنقل الرئيسي" : "Primary navigation"}
            className="ms-auto hidden items-center gap-1 lg:flex"
          >
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                params={{ locale }}
                activeProps={{ "data-active": "true", "aria-current": "page" }}
                className="group relative px-4 py-3 text-[15px] font-medium text-white/75 transition-colors duration-200 hover:text-white data-[active=true]:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--iw-dark-accent)]"
                style={isAr ? arabicFont : undefined}
              >
                {isAr ? item.ar : item.en}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-1.5 h-0.5 origin-center scale-x-0 rounded-full transition-transform duration-300 group-hover:scale-x-100 group-data-[active=true]:scale-x-100"
                  style={{ backgroundColor: "var(--iw-dark-accent)" }}
                />
              </Link>
            ))}
          </nav>

          <div className="ms-auto flex items-center gap-2.5 lg:ms-2 lg:gap-4">
            <button
              type="button"
              ref={toggleRef}
              aria-label={
                isAr ? (open ? "إغلاق القائمة" : "فتح القائمة") : open ? "Close menu" : "Open menu"
              }
              aria-expanded={open}
              aria-controls={open ? menuId : undefined}
              onClick={() => setOpen((v) => !v)}
              className="order-last flex size-11 shrink-0 items-center justify-center rounded-md border text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--iw-dark-accent)] lg:hidden"
              style={{ borderColor: "rgba(255,255,255,0.18)" }}
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>

            <LanguageSwitch isAr={isAr} otherHref={otherHref} />

            <Link
              to="/$locale/contact"
              params={{ locale }}
              search={{ type: "technical" }}
              className="hidden items-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--iw-accent-hover)] hover:shadow-[0_10px_28px_-8px_color-mix(in_oklab,var(--iw-accent)_75%,transparent)] lg:inline-flex"
              style={{ backgroundColor: "var(--iw-accent)", ...(isAr ? arabicFont : {}) }}
            >
              {t("Technical Enquiry", "استفسار فني")}
              <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {open ? (
          <nav
            id={menuId}
            aria-label={isAr ? "التنقل على الهاتف" : "Mobile navigation"}
            className="iw-reveal absolute inset-x-0 top-full z-40 flex h-[calc(100dvh-100%)] flex-col overflow-y-auto border-t px-5 pt-4 pb-8 lg:hidden"
            style={{ backgroundColor: "#070e1a", borderColor: "rgba(255,255,255,0.08)" }}
          >
            <ul>
              {NAV.map((item) => (
                <li
                  key={item.to}
                  className="border-b"
                  style={{ borderColor: "rgba(255,255,255,0.08)" }}
                >
                  <Link
                    to={item.to}
                    params={{ locale }}
                    onClick={() => setOpen(false)}
                    activeProps={{ "data-active": "true", "aria-current": "page" }}
                    className="group flex min-h-16 items-center justify-between text-2xl font-semibold text-white/85 data-[active=true]:text-[var(--iw-dark-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--iw-dark-accent)]"
                    style={isAr ? arabicFont : undefined}
                  >
                    {isAr ? item.ar : item.en}
                    <ArrowRight
                      className="size-5 text-white/40 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/$locale/contact"
              params={{ locale }}
              search={{ type: "technical" }}
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-sm px-5 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[var(--iw-accent-hover)]"
              style={{ backgroundColor: "var(--iw-accent)", ...(isAr ? arabicFont : {}) }}
            >
              {t("Technical Enquiry", "استفسار فني")}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {[
                {
                  href: `https://wa.me/${PHONE_DIGITS}`,
                  icon: MessageCircle,
                  label: t("WhatsApp", "واتساب"),
                  kind: "whatsapp" as const,
                  external: true,
                },
                {
                  href: `tel:+${PHONE_DIGITS}`,
                  icon: Phone,
                  label: t("Call", "اتصال"),
                  kind: "phone" as const,
                  external: false,
                },
                {
                  href: "mailto:info@infeworks.com",
                  icon: Mail,
                  label: t("Email", "إيميل"),
                  kind: "email" as const,
                  external: false,
                },
              ].map((c) => (
                <a
                  key={c.kind}
                  href={c.href}
                  onClick={() => {
                    if (c.kind !== "phone") trackMetaContact(c.kind);
                  }}
                  {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="flex flex-col items-center gap-1.5 rounded-md border py-3 text-xs text-white/80 transition-colors hover:border-[var(--iw-dark-accent)] hover:text-white"
                  style={{ borderColor: "rgba(255,255,255,0.12)", ...(isAr ? arabicFont : {}) }}
                >
                  <c.icon
                    className="size-5"
                    style={{ color: "var(--iw-dark-accent)" }}
                    aria-hidden="true"
                  />
                  {c.label}
                </a>
              ))}
            </div>
            <p className="label-mono mt-4 text-center text-xs text-white/50" dir="ltr">
              {PHONE_DISPLAY}
            </p>
          </nav>
        ) : null}
      </header>
    </>
  );
}
