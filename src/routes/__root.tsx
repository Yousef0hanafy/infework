import { organizationSchema, isPublicLocalePath } from "@/lib/site-schema";
import { safeJsonLd } from "@/lib/safe-json-ld";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";

import Logo from "@/components/infeworks/Logo";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const locale = isArabic ? "ar" : "en";

  return (
    <div
      className="iw-section-dark relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24"
      style={isArabic ? { fontFamily: "var(--font-arabic)" } : undefined}
    >
      <div className="iw-blueprint-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto w-full max-w-xl text-center">
        <div className="flex justify-center">
          <Logo variant="light" isAr={isArabic} />
        </div>
        <p
          className="display-xl mt-12 text-[clamp(4rem,10vw,7rem)]"
          style={{ color: "var(--iw-dark-accent)" }}
        >
          404
        </p>
        <h1 className="display-md mt-4 text-2xl md:text-3xl text-white">
          {isArabic ? "الصفحة المطلوبة غير موجودة" : "Page Not Found"}
        </h1>
        <p className="body-reading mt-4 text-base text-[var(--iw-dark-text-muted)]">
          {isArabic
            ? "الصفحة التي تبحث عنها قد تم نقلها أو لم تعد متوفرة."
            : "The page or engineering record you requested could not be located or has been relocated."}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/$locale"
            params={{ locale }}
            className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:bg-[var(--iw-accent-hover)] hover:-translate-y-0.5"
            style={{ backgroundColor: "var(--iw-accent)", color: "#ffffff" }}
          >
            {isArabic ? "الرئيسية" : "Return Home"}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
          <Link
            to="/$locale/work"
            params={{ locale }}
            className="iw-glass-dark inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:border-[var(--iw-dark-accent)] hover:-translate-y-0.5"
            style={{ color: "var(--iw-dark-text)" }}
          >
            {isArabic ? "استكشف أعمالنا" : "Explore Portfolio"}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const locale = isArabic ? "ar" : "en";

  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div
      className="iw-section-dark relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24"
      style={isArabic ? { fontFamily: "var(--font-arabic)" } : undefined}
    >
      <div className="iw-blueprint-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto w-full max-w-xl text-center">
        <div className="flex justify-center">
          <Logo variant="light" isAr={isArabic} />
        </div>
        <p className="label-mono mt-10" style={{ color: "var(--iw-error)" }}>
          {isArabic ? "خطأ في تحميل الصفحة" : "System Error"}
        </p>
        <h1 className="display-md mt-4 text-2xl md:text-3xl text-white">
          {isArabic ? "تعذر تحميل هذه الصفحة" : "This Page Didn't Load"}
        </h1>
        <p className="body-reading mt-4 text-sm text-[var(--iw-dark-text-muted)]">
          {isArabic
            ? "حدث خطأ غير متوقع أثناء معالجة الطلب. يمكنك إعادة المحاولة أو العودة للصفحة الرئيسية."
            : "An unexpected technical fault occurred while loading this view. You can reload or return to the main portal."}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:bg-[var(--iw-accent-hover)] hover:-translate-y-0.5"
            style={{ backgroundColor: "var(--iw-accent)", color: "#ffffff" }}
          >
            <RotateCcw className="h-4 w-4" />
            {isArabic ? "إعادة المحاولة" : "Try Again"}
          </button>
          <Link
            to="/$locale"
            params={{ locale }}
            className="iw-glass-dark inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:border-[var(--iw-dark-accent)] hover:-translate-y-0.5"
            style={{ color: "var(--iw-dark-text)" }}
          >
            {isArabic ? "الرئيسية" : "Home"}
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#070e1a" },
      { title: "Infeworks — International for Engineering Works" },
      {
        name: "description",
        content:
          "Infeworks (International for Engineering Works) — turnkey EPC contractor for water, wastewater, infrastructure networks, and turnkey civil works in Egypt since 2006.",
      },
      { name: "author", content: "Infeworks" },
      {
        name: "robots",
        content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
      },
      { property: "og:site_name", content: "Infeworks — International for Engineering Works" },
      { property: "og:title", content: "Infeworks — Water & Infrastructure Contractor Egypt" },
      {
        property: "og:description",
        content:
          "Turnkey engineering contractor delivering water treatment, desalination, municipal and industrial wastewater treatment, infrastructure networks, and turnkey civil works across Egypt.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.infeworks.com/logo.png" },
      { property: "og:image:alt", content: "Infeworks International for Engineering Works Logo" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Infeworks" },
      { name: "twitter:image", content: "https://www.infeworks.com/logo.png" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "Infeworks" },
      { name: "application-name", content: "Infeworks" },
    ],
    links: [
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "preconnect", href: "https://www.googletagmanager.com" },
      { rel: "preconnect", href: "https://www.clarity.ms" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const lang = isArabic ? "ar" : "en";
  const dir = isArabic ? "rtl" : "ltr";

  // Build canonical and alternate hreflang URLs
  const cleanPath = pathname.replace(/^\/(?:en|ar)(?=\/|$)/, "") || "/";
  const enUrl = `https://www.infeworks.com/en${cleanPath === "/" ? "" : cleanPath}`;
  const arUrl = `https://www.infeworks.com/ar${cleanPath === "/" ? "" : cleanPath}`;
  const currentCanonical = isArabic ? arUrl : enUrl;

  return (
    <html lang={lang} dir={dir}>
      <head>
        <HeadContent />
        {/* Meta Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1661023155617811');
fbq('track', 'PageView');`,
          }}
        />
        {/* Google Analytics 4 (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-DRLEBFMCSD" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', 'G-DRLEBFMCSD');`,
          }}
        />
        {/* Microsoft Clarity */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "yf8qn299e3");`,
          }}
        />
        <link rel="canonical" href={currentCanonical} />
        <link rel="alternate" hrefLang="en" href={enUrl} />
        <link rel="alternate" hrefLang="ar" href={arUrl} />
        <link rel="alternate" hrefLang="x-default" href={enUrl} />
        {isPublicLocalePath(pathname) ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: safeJsonLd(organizationSchema) }}
          />
        ) : null}
      </head>
      <body>
        <noscript>
          <img
            alt=""
            height={1}
            width={1}
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1661023155617811&ev=PageView&noscript=1"
          />
        </noscript>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}`,
          }}
        />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
