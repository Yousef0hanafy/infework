import { trackMetaContact, trackMetaLead } from "@/lib/meta-pixel";
import { trackContactIntent, trackEnquiryResult } from "@/lib/public-analytics";
import { createContactFormSchema } from "@/lib/contact-schema";
import { buildEnquiryHandoff } from "@/lib/enquiry-handoff";
import {
  COMPANY_PHONE,
  COMPANY_PHONE_HREF,
  COMPANY_WHATSAPP_URL,
  WORKING_HOURS,
} from "@/lib/company-facts";
import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Handshake,
  Headset,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench,
} from "lucide-react";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { submitContact } from "@/lib/contact.functions";

const TITLE_EN = "Contact & Technical Enquiries — Infeworks";
const TITLE_AR = "التواصل والاستفسار الفني — إنفيوركس";
const DESC_EN =
  "Connect with Infeworks engineering team for water treatment, wastewater, pumping stations, networks, and turnkey EPC projects across Egypt.";
const DESC_AR =
  "تواصل مباشرة مع الفريق الهندسي لشركة إنفيوركس لمشروعات معالجة المياه، محطات الرفع، شبكات البنية التحتية، والمقاولات المتكاملة في مصر.";

const contactSearchSchema = z.object({
  type: z.enum(["technical", "general", "supplier"]).optional().catch(undefined),
});

export const Route = createFileRoute("/$locale/contact")({
  validateSearch: (search: Record<string, unknown>) => contactSearchSchema.parse(search),
  head: ({ params }) => {
    const isAr = params.locale === "ar";
    const title = isAr ? TITLE_AR : TITLE_EN;
    const desc = isAr ? DESC_AR : DESC_EN;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:image", content: "https://www.infeworks.com/logo.png" },
        { property: "og:image:alt", content: title },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: "https://www.infeworks.com/logo.png" },
      ],
    };
  },
  component: ContactPage,
});

const WHATSAPP_URL = COMPANY_WHATSAPP_URL;
const GOOGLE_MAPS_URL = "https://maps.google.com/?q=313+Zahraa+Nasr+City,+Cairo,+Egypt";

type InquiryType = "technical" | "general" | "supplier";

// --- Options dictionaries ---

const CLIENT_TYPES = [
  { value: "state", en: "Government / State Authority", ar: "جهة حكومية / جهاز سيادي" },
  { value: "industrial", en: "Industrial & Manufacturing", ar: "قطاع صناعي ومصانع" },
  { value: "agricultural", en: "Agricultural Reclamation", ar: "استصلاح زراعي ومزارع كبرى" },
  { value: "developer", en: "Real Estate & Commercial Developer", ar: "تطوير عقاري وتجمعات سكنية" },
  { value: "contractor", en: "Main EPC / Joint Venture", ar: "مقاول رئيسي / تحالف هندسي" },
  { value: "other", en: "Other Sector", ar: "قطاع آخر" },
] as const;

const SCOPE_TYPES = [
  { value: "turnkey", en: "Full Turnkey EPC Delivery", ar: "تسليم مفتاح متكامل (EPC)" },
  {
    value: "water-treatment",
    en: "Water Treatment & RO Desalination",
    ar: "معالجة مياه الشرب والتحلية",
  },
  {
    value: "wastewater",
    en: "Wastewater & Industrial Effluent",
    ar: "محطات معالجة الصرف الصحي والصناعي",
  },
  { value: "pumping", en: "Pumping Stations & Deep Wells", ar: "محطات الرفع والآبار العميقة" },
  {
    value: "networks",
    en: "Trunk Utility Infrastructure Networks",
    ar: "شبكات المرافق وخطوط الطرد والنقل",
  },
  {
    value: "mep",
    en: "Process Equipment, Panels & Controls",
    ar: "معدات المحطات واللوحات وأنظمة التحكم",
  },
  { value: "om", en: "Operation & Maintenance (O&M)", ar: "عقود التشغيل والصيانة المتخصصة" },
  {
    value: "design",
    en: "Hydraulic & Process Engineering Design",
    ar: "التصميم الهندسي والهيدروليكي",
  },
] as const;

const SUPPLIER_CATEGORIES = [
  { value: "pumps", en: "Pumps & Submersible Sets", ar: "مجموعات الضخ والطلمبات الغاطسة" },
  {
    value: "pipes",
    en: "Piping (Ductile Iron / HDPE / UPVC / GRP)",
    ar: "مواسير (زهر مرن / HDPE / UPVC / GRP)",
  },
  { value: "valves", en: "Valves, Flow Meters & Actuators", ar: "محابس وعدادات وأجهزة قياس تدفق" },
  {
    value: "membranes",
    en: "Membranes, Filters & RO Components",
    ar: "أغشية تناضح عكسي وفلاتر ومعدات تحلية",
  },
  {
    value: "electrical",
    en: "Electrical Panels, MCC & VFDs",
    ar: "لوحات كهربائية وMCC ومغيرات سرعة",
  },
  {
    value: "automation",
    en: "Instrumentation & Control Panels",
    ar: "أجهزة القياس ولوحات التحكم",
  },
  {
    value: "chemicals",
    en: "Water Treatment Chemicals & Dosing",
    ar: "كيماويات المعالجة ومضخات الحقن",
  },
  {
    value: "civil-subcontract",
    en: "Specialized Civil Works Subcontractor",
    ar: "مقاول باطن أعمال مدنية متخصصة",
  },
  { value: "other", en: "Other Equipment / Materials", ar: "توريدات ومعدات أخرى" },
] as const;

// --- Zod Form Schema ---

type ContactFormValues = z.infer<ReturnType<typeof createContactFormSchema>>;

const inputBaseClass =
  "w-full rounded-sm border bg-[var(--iw-surface)] px-4 py-3 text-sm transition-all duration-200 outline-none placeholder:text-[var(--iw-text-secondary)]/50 focus:border-[var(--iw-accent)] focus:ring-1 focus:ring-[var(--iw-accent)]";

function ContactPage() {
  const { locale } = Route.useParams();
  const search = Route.useSearch();
  const isAr = locale === "ar";
  const t = (en: string, ar: string) => (isAr ? ar : en);

  const initialType: InquiryType =
    search.type === "general" || search.type === "supplier" ? search.type : "technical";

  const [activeType, setActiveType] = useState<InquiryType>(initialType);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [handoff, setHandoff] = useState<ReturnType<typeof buildEnquiryHandoff> | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<z.input<ReturnType<typeof createContactFormSchema>>, unknown, ContactFormValues>({
    resolver: zodResolver(createContactFormSchema(isAr)),
    defaultValues: {
      inquiry_type: initialType,
      name: "",
      email: "",
      phone: "",
      organization: "",
      audience_type: "",
      need_type: "",
      location_text: "",
      capacity: "",
      supplier_category: "",
      website: "",
      message: "",
      honeypot: "",
    },
  });

  const handleTabChange = (newType: InquiryType) => {
    setActiveType(newType);
    setValue("inquiry_type", newType);
    setStatus("idle");
  };

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("idle");
    try {
      const res = await submitContact({ data: values });
      if (res && res.success) {
        if (!values.honeypot) trackMetaLead();
        trackEnquiryResult({
          success: res.success,
          inquiryType: values.inquiry_type,
          locale,
          honeypot: Boolean(values.honeypot),
        });
        setStatus("success");
        reset({
          inquiry_type: activeType,
          name: "",
          email: "",
          phone: "",
          organization: "",
          audience_type: "",
          need_type: "",
          location_text: "",
          capacity: "",
          supplier_category: "",
          website: "",
          message: "",
          honeypot: "",
        });
      } else {
        showHandoff(values);
      }
    } catch {
      showHandoff(values);
    }
  };

  // Saving failed: keep the visitor's work and offer to send the same enquiry directly.
  const showHandoff = (values: ContactFormValues) => {
    const label = (
      options: ReadonlyArray<{ value: string; en: string; ar: string }>,
      value: string,
    ) => {
      const option = options.find((o) => o.value === value);
      return option ? (isAr ? option.ar : option.en) : "";
    };
    setHandoff(
      buildEnquiryHandoff({
        locale: isAr ? "ar" : "en",
        inquiryType: values.inquiry_type,
        name: values.name,
        organization: values.organization,
        email: values.email,
        phone: values.phone,
        audience: label(CLIENT_TYPES, values.audience_type),
        scope: label(SCOPE_TYPES, values.need_type),
        supplierCategory: label(SUPPLIER_CATEGORIES, values.supplier_category),
        location: values.location_text,
        capacity: values.capacity,
        website: values.website,
        message: values.message,
      }),
    );
    setStatus("error");
  };

  // Opened from handlers, not link hrefs: these URLs contain the visitor's details and
  // analytics outbound-click tracking would otherwise record them.
  const sendViaWhatsApp = () => {
    if (!handoff) return;
    trackMetaContact("whatsapp");
    trackContactIntent("whatsapp", locale);
    window.open(handoff.whatsappUrl, "_blank", "noopener,noreferrer");
  };
  const sendViaEmail = () => {
    if (!handoff) return;
    trackMetaContact("email");
    trackContactIntent("email", locale);
    window.location.href = handoff.mailtoUrl;
  };

  const renderError = (msg?: string, id?: string) =>
    msg ? (
      <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-[var(--iw-error)]">
        {msg}
      </p>
    ) : null;

  return (
    <div style={isAr ? { fontFamily: "var(--font-arabic)" } : undefined}>
      {/* 1. Header Hero Section */}
      <section className="iw-section-dark relative overflow-hidden border-b border-[var(--iw-dark-border)]">
        {/* Subtle grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(var(--iw-dark-accent) 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative mx-auto w-full max-w-[1400px] px-6 pt-28 pb-10 md:px-10 md:pt-32 md:pb-14">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--iw-dark-accent)]/30 bg-[var(--iw-dark-accent)]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--iw-dark-accent)]">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {t("Direct Engineering Response", "استجابة هندسية مباشرة")}
            </span>
            <span className="text-xs text-[var(--iw-dark-text-muted)]">
              • {t("Fast-Track Review within 24h", "مراجعة ودراسة فنية خلال 24 ساعة")}
            </span>
          </div>

          <h1 className="display-xl mt-6 max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1.15] text-[var(--iw-dark-text)]">
            {t(
              "Start your infrastructure project with confidence.",
              "ابنِ مشروعك مع شريك بنية تحتية متكامل.",
            )}
          </h1>

          <p className="body-reading mt-6 max-w-3xl text-base text-[var(--iw-dark-text-muted)] md:text-lg">
            {t(
              "Connect directly with our engineering team for technical studies, EPC turnkey contracting, pump station fit-outs, or supplier registration across Egypt.",
              "تواصل مباشرة مع مهندسينا لدراسة المشروعات، المقاولات المتكاملة (EPC)، محطات الرفع والمعالجة، أو تسجيل الموردين ومقاولي الباطن.",
            )}
          </p>
        </div>
      </section>

      {/* 2. Main Content Grid */}
      <section className="iw-section-light relative">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-10 md:px-10 md:py-14">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-14">
            {/* LEFT COLUMN: Executive Contact Information & Office Card */}
            <div className="order-2 space-y-8 lg:order-none">
              {/* Direct Quick Desk Card */}
              <div
                className="rounded-sm border bg-[var(--iw-surface)] p-6 md:p-8 shadow-sm"
                style={{ borderColor: "var(--iw-border)" }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex size-10 items-center justify-center rounded-sm text-white"
                    style={{ backgroundColor: "var(--iw-accent)" }}
                  >
                    <Headset className="size-5" />
                  </div>
                  <div>
                    <h2 className="display-sm text-lg font-bold text-[var(--iw-text-primary)]">
                      {t("Direct Contact Channels", "قنوات التواصل المباشر")}
                    </h2>
                    <p className="text-xs text-[var(--iw-text-secondary)]">
                      {t("Official Engineering & Tender Desk", "مكتب المناقصات والتواصل الفني")}
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--iw-accent)]/10 text-[var(--iw-accent)]">
                      <Phone className="size-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold tracking-wider text-[var(--iw-text-secondary)] uppercase">
                        {t("Direct Line", "الهاتف المباشر")}
                      </span>
                      <a
                        href={COMPANY_PHONE_HREF}
                        dir="ltr"
                        className="mt-0.5 inline-block text-base font-semibold text-[var(--iw-text-primary)] transition-colors hover:text-[var(--iw-accent)]"
                      >
                        {COMPANY_PHONE.display}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--iw-accent)]/10 text-[var(--iw-accent)]">
                      <Mail className="size-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold tracking-wider text-[var(--iw-text-secondary)] uppercase">
                        {t("Official Inquiries", "البريد الإلكتروني")}
                      </span>
                      <a
                        href="mailto:info@infeworks.com"
                        onClick={() => trackMetaContact("email")}
                        className="mt-0.5 block text-base font-medium text-[var(--iw-text-primary)] transition-colors hover:text-[var(--iw-accent)]"
                      >
                        info@infeworks.com
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp Instant Desk */}
                  <div className="pt-2">
                    <a
                      href={WHATSAPP_URL}
                      onClick={() => trackMetaContact("whatsapp")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex w-full items-center justify-center gap-3 rounded-sm px-5 py-3.5 text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
                      style={{
                        backgroundColor: "var(--iw-accent)",
                        color: "#ffffff",
                      }}
                    >
                      <MessageCircle className="size-4 transition-transform group-hover:scale-110" />
                      {t("Live WhatsApp Engineering Desk", "محادثة واتساب فورية مع الإدارة")}
                    </a>
                  </div>
                </div>
              </div>

              {/* Head Office & Map Card */}
              <div
                className="rounded-sm border bg-[var(--iw-surface)] p-6 md:p-8 shadow-sm"
                style={{ borderColor: "var(--iw-border)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-sm bg-slate-900 text-[var(--iw-dark-accent)]">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <h3 className="display-sm text-lg font-bold text-[var(--iw-text-primary)]">
                      {t("Cairo Headquarters", "المقر الرئيسي — القاهرة")}
                    </h3>
                    <p className="text-xs text-[var(--iw-text-secondary)]">
                      {t(
                        "Central Operations & Engineering Office",
                        "إدارة العمليات والمشروعات المركزية",
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4 text-sm text-[var(--iw-text-secondary)]">
                  <p className="leading-relaxed font-medium text-[var(--iw-text-primary)]">
                    {t(
                      "313 Zahraa Nasr City, Cairo Governorate, Arab Republic of Egypt.",
                      "313 زهراء مدينة نصر، محافظة القاهرة، جمهورية مصر العربية.",
                    )}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-[var(--iw-text-secondary)]">
                    <Clock className="size-4 shrink-0 text-[var(--iw-accent)]" />
                    <span>{t(WORKING_HOURS.en, WORKING_HOURS.ar)}</span>
                  </div>

                  <div className="pt-2">
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--iw-accent)] hover:underline"
                    >
                      <ExternalLink className="size-3.5" />
                      {t("Open Location in Google Maps", "عرض الموقع على خرائط جوجل")}
                    </a>
                  </div>
                </div>
              </div>

              {/* SLA & Reliability Guarantees */}
              <div
                className="rounded-sm border bg-[color-mix(in_oklab,var(--iw-surface)_50%,transparent)] p-6"
                style={{ borderColor: "var(--iw-border)" }}
              >
                <h4 className="label-mono text-xs text-[var(--iw-text-secondary)] uppercase">
                  {t("Service Commitments", "التزامات الجودة والسرية")}
                </h4>
                <div className="mt-4 space-y-3.5 text-xs text-[var(--iw-text-secondary)]">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="size-4 shrink-0 text-[var(--iw-accent)] mt-0.5" />
                    <span>
                      {t(
                        "Full NDA protection for tender documents and process flow diagrams.",
                        "حفظ كامل لسرية مستندات المناقصات ومخططات المشروعات.",
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Layers className="size-4 shrink-0 text-[var(--iw-accent)] mt-0.5" />
                    <span>
                      {t(
                        "Direct engagement with technical directors, not sales representatives.",
                        "تواصل هندسي مع مهندس مشروع مسؤول وليس موظفي مبيعات.",
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Interactive Segmented Form Hub */}
            <div
              className="order-1 rounded-sm border bg-[var(--iw-surface)] p-6 md:p-10 shadow-sm lg:order-none"
              style={{ borderColor: "var(--iw-border)" }}
            >
              {/* Type Switcher Tabs */}
              <div>
                <span className="label-mono block text-xs text-[var(--iw-text-secondary)] uppercase">
                  {t("Select Inquiry Category", "حدد نوع الطلب للتوجيه السريع")}
                </span>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => handleTabChange("technical")}
                    className={`flex items-center justify-center gap-2.5 rounded-sm border p-3.5 text-xs font-semibold transition-all duration-200 ${
                      activeType === "technical"
                        ? "border-[var(--iw-accent)] bg-[var(--iw-accent)] text-white shadow-sm"
                        : "border-[var(--iw-border)] bg-[var(--iw-surface)] text-[var(--iw-text-secondary)] hover:border-[var(--iw-accent)]/50 hover:text-[var(--iw-text-primary)]"
                    }`}
                  >
                    <Wrench className="size-4 shrink-0" />
                    <span>{t("Technical / Projects", "استفسار فني ومشاريع")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTabChange("general")}
                    className={`flex items-center justify-center gap-2.5 rounded-sm border p-3.5 text-xs font-semibold transition-all duration-200 ${
                      activeType === "general"
                        ? "border-[var(--iw-accent)] bg-[var(--iw-accent)] text-white shadow-sm"
                        : "border-[var(--iw-border)] bg-[var(--iw-surface)] text-[var(--iw-text-secondary)] hover:border-[var(--iw-accent)]/50 hover:text-[var(--iw-text-primary)]"
                    }`}
                  >
                    <Handshake className="size-4 shrink-0" />
                    <span>{t("General & Inquiries", "استفسار عام وشراكات")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTabChange("supplier")}
                    className={`flex items-center justify-center gap-2.5 rounded-sm border p-3.5 text-xs font-semibold transition-all duration-200 ${
                      activeType === "supplier"
                        ? "border-[var(--iw-accent)] bg-[var(--iw-accent)] text-white shadow-sm"
                        : "border-[var(--iw-border)] bg-[var(--iw-surface)] text-[var(--iw-text-secondary)] hover:border-[var(--iw-accent)]/50 hover:text-[var(--iw-text-primary)]"
                    }`}
                  >
                    <Truck className="size-4 shrink-0" />
                    <span>{t("Suppliers & Vendors", "تسجيل الموردين والمقاولين")}</span>
                  </button>
                </div>
              </div>

              {/* Form Content */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                data-clarity-mask="true"
                className="mt-8"
              >
                {/* 1. TECHNICAL / PROJECT SCOPE FIELDS */}
                {activeType === "technical" && (
                  <div className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="audience_type"
                          className="label-mono block text-xs text-[var(--iw-text-secondary)]"
                        >
                          {t("Client / Entity Type", "نوع الجهة المالكة")} *
                        </label>
                        <select
                          id="audience_type"
                          aria-invalid={!!errors.audience_type}
                          aria-describedby={
                            errors.audience_type ? "audience_type-error" : undefined
                          }
                          className={`${inputBaseClass} mt-2`}
                          style={{ borderColor: "var(--iw-border)" }}
                          defaultValue=""
                          {...register("audience_type")}
                        >
                          <option value="" disabled>
                            {t("Select client type…", "اختر نوع الجهة…")}
                          </option>
                          {CLIENT_TYPES.map((o) => (
                            <option key={o.value} value={o.value}>
                              {isAr ? o.ar : o.en}
                            </option>
                          ))}
                        </select>
                        {renderError(errors.audience_type?.message, "audience_type-error")}
                      </div>

                      <div>
                        <label
                          htmlFor="need_type"
                          className="label-mono block text-xs text-[var(--iw-text-secondary)]"
                        >
                          {t("Scope of Works Required", "نطاق الأعمال المطلوب")} *
                        </label>
                        <select
                          id="need_type"
                          aria-invalid={!!errors.need_type}
                          aria-describedby={errors.need_type ? "need_type-error" : undefined}
                          className={`${inputBaseClass} mt-2`}
                          style={{ borderColor: "var(--iw-border)" }}
                          defaultValue=""
                          {...register("need_type")}
                        >
                          <option value="" disabled>
                            {t("Select scope…", "اختر مجال العمل…")}
                          </option>
                          {SCOPE_TYPES.map((o) => (
                            <option key={o.value} value={o.value}>
                              {isAr ? o.ar : o.en}
                            </option>
                          ))}
                        </select>
                        {renderError(errors.need_type?.message, "need_type-error")}
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="location_text"
                          className="label-mono block text-xs text-[var(--iw-text-secondary)]"
                        >
                          {t(
                            "Project Location (Governorate / City)",
                            "موقع المشروع (المحافظة / المدينة)",
                          )}
                        </label>
                        <input
                          id="location_text"
                          type="text"
                          placeholder={t(
                            "e.g. New Cairo, Menoufia, Aswan",
                            "مثال: السادات، توشكى، العريش، 6 أكتوبر",
                          )}
                          className={`${inputBaseClass} mt-2`}
                          style={{ borderColor: "var(--iw-border)" }}
                          {...register("location_text")}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="capacity"
                          className="label-mono block text-xs text-[var(--iw-text-secondary)]"
                        >
                          {t(
                            "Estimated Capacity / Flow (Optional)",
                            "الطاقة أو التدفق التقديري (اختياري)",
                          )}
                        </label>
                        <input
                          id="capacity"
                          type="text"
                          placeholder={t(
                            "e.g. 5,000 m³/day, 120 l/s, DN 800mm",
                            "مثال: 5,000 م³/يوم، أو قطر 600 مم",
                          )}
                          className={`${inputBaseClass} mt-2`}
                          style={{ borderColor: "var(--iw-border)" }}
                          {...register("capacity")}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. SUPPLIER / VENDOR FIELDS */}
                {activeType === "supplier" && (
                  <div className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="supplier_category"
                          className="label-mono block text-xs text-[var(--iw-text-secondary)]"
                        >
                          {t("Supply Category / Material", "تصنيف التوريد / التخصص")} *
                        </label>
                        <select
                          id="supplier_category"
                          aria-invalid={!!errors.supplier_category}
                          aria-describedby={
                            errors.supplier_category ? "supplier_category-error" : undefined
                          }
                          className={`${inputBaseClass} mt-2`}
                          style={{ borderColor: "var(--iw-border)" }}
                          defaultValue=""
                          {...register("supplier_category")}
                        >
                          <option value="" disabled>
                            {t("Select supply category…", "اختر تصنيف التوريدات…")}
                          </option>
                          {SUPPLIER_CATEGORIES.map((o) => (
                            <option key={o.value} value={o.value}>
                              {isAr ? o.ar : o.en}
                            </option>
                          ))}
                        </select>
                        {renderError(errors.supplier_category?.message, "supplier_category-error")}
                      </div>

                      <div>
                        <label
                          htmlFor="website"
                          className="label-mono block text-xs text-[var(--iw-text-secondary)]"
                        >
                          {t(
                            "Website / Catalog Link (Optional)",
                            "موقع الشركة أو رابط الكتالوج (اختياري)",
                          )}
                        </label>
                        <input
                          id="website"
                          type="url"
                          dir="ltr"
                          placeholder="https://..."
                          className={`${inputBaseClass} mt-2`}
                          style={{ borderColor: "var(--iw-border)" }}
                          {...register("website")}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. COMMON CONTACT PERSON & CONTACT INFO (All Tabs) */}
                <div className="mt-6 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="label-mono block text-xs text-[var(--iw-text-secondary)]"
                      >
                        {t("Contact Person / Engineer Name", "اسم المسؤول أو المهندس")} *
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder={t("Full Name", "الاسم بالكامل")}
                        className={`${inputBaseClass} mt-2`}
                        style={{ borderColor: "var(--iw-border)" }}
                        {...register("name")}
                      />
                      {renderError(errors.name?.message)}
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="label-mono block text-xs text-[var(--iw-text-secondary)]"
                      >
                        {activeType === "supplier"
                          ? t("Company / Factory Name", "اسم الشركة أو المصنع")
                          : t("Organization / Authority", "اسم الجهة أو الشركة")}
                      </label>
                      <input
                        id="organization"
                        type="text"
                        placeholder={t("Entity Name", "الاسم الرسمي")}
                        className={`${inputBaseClass} mt-2`}
                        style={{ borderColor: "var(--iw-border)" }}
                        {...register("organization")}
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="label-mono block text-xs text-[var(--iw-text-secondary)]"
                      >
                        {t("Official Email Address", "البريد الإلكتروني الرسمي")} *
                      </label>
                      <input
                        id="email"
                        type="email"
                        dir="ltr"
                        placeholder="name@company.com"
                        className={`${inputBaseClass} mt-2`}
                        style={{ borderColor: "var(--iw-border)" }}
                        {...register("email")}
                      />
                      {renderError(errors.email?.message)}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="label-mono block text-xs text-[var(--iw-text-secondary)]"
                      >
                        {t("Phone Number / WhatsApp", "رقم الهاتف / واتساب")} *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        dir="ltr"
                        placeholder="+20 1..."
                        className={`${inputBaseClass} mt-2`}
                        style={{ borderColor: "var(--iw-border)" }}
                        {...register("phone")}
                      />
                      {renderError(errors.phone?.message)}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label
                      htmlFor="message"
                      className="label-mono block text-xs text-[var(--iw-text-secondary)]"
                    >
                      {activeType === "technical"
                        ? t(
                            "Project Specifications & Scope Summary",
                            "ملخص مواصفات المشروع ونطاق العمل",
                          )
                        : activeType === "supplier"
                          ? t(
                              "Available Materials, Certifications & Pre-qualifications",
                              "المواصفات والاعتمادات السابقة وسابقة التوريد",
                            )
                          : t("Inquiry Details & Message", "تفاصيل الرسالة أو الاستفسار")}{" "}
                      *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className={`${inputBaseClass} mt-2 resize-y`}
                      style={{ borderColor: "var(--iw-border)" }}
                      placeholder={
                        activeType === "technical"
                          ? t(
                              "Describe capacity requirements, timeline, project consultant if any, tender status...",
                              "اكتب تفاصيل المشروع، الطاقة، المخططات المتاحة، الاستشاري المشرف، والجدول الزمني المستهدف...",
                            )
                          : activeType === "supplier"
                            ? t(
                                "List materials, manufacturing origins, factory ISO certifications, previous project approvals...",
                                "اذكر أنواع المنتجات، بلاد المنشأ، شهادات الجودة، وسوابق التوريد لمشروعات مماثلة...",
                              )
                            : t(
                                "How can Infeworks team assist your organization?",
                                "كيف يمكن لفريق إنفيوركس مساعدتك؟",
                              )
                      }
                      {...register("message")}
                    />
                    {renderError(errors.message?.message)}
                  </div>
                </div>

                {/* Honeypot field for bot protection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="bot_field">Leave this field blank</label>
                  <input
                    id="bot_field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("honeypot")}
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="mt-6 flex items-start gap-3">
                  <input
                    id="consent"
                    type="checkbox"
                    className="mt-1 size-4 rounded-sm"
                    style={{ accentColor: "var(--iw-accent)" }}
                    {...register("consent")}
                  />
                  <div>
                    <label
                      htmlFor="consent"
                      className="body-reading text-xs text-[var(--iw-text-secondary)] leading-relaxed"
                    >
                      {t(
                        "I confirm the accuracy of information provided and agree to communication in accordance with the",
                        "أؤكد صحة البيانات وأوافق على التواصل بخصوص هذا الطلب وفق",
                      )}{" "}
                      <Link
                        to="/$locale/privacy"
                        params={{ locale }}
                        className="underline font-semibold"
                        style={{ color: "var(--iw-accent)" }}
                      >
                        {t("Privacy Policy", "سياسة الخصوصية")}
                      </Link>
                      .
                    </label>
                    {renderError(errors.consent?.message)}
                  </div>
                </div>

                {/* Submit Action */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-3 rounded-sm px-8 py-4 text-xs font-semibold tracking-wider uppercase text-white transition-all duration-300 hover:bg-[var(--iw-accent-hover)] hover:-translate-y-0.5 disabled:opacity-60"
                    style={{ backgroundColor: "var(--iw-accent)" }}
                  >
                    <Send className="size-4" />
                    {isSubmitting
                      ? t("Submitting Enquiry…", "جارٍ إرسال الطلب…")
                      : activeType === "technical"
                        ? t("Submit Technical Request", "إرسال الطلب الفني")
                        : activeType === "supplier"
                          ? t("Submit Supplier Profile", "تسجيل بيانات المورد")
                          : t("Send Message", "إرسال الرسالة")}
                  </button>

                  <span className="text-xs text-[var(--iw-text-secondary)]">
                    {t(
                      "Directly routed to the engineering operations desk.",
                      "يصل الطلب مباشرة لإدارة المشروعات والعمليات الهندسية.",
                    )}
                  </span>
                </div>

                {/* Feedback Alerts */}
                <div aria-live="polite" className="mt-6">
                  {status === "success" && (
                    <div
                      className="flex items-start gap-3 rounded-sm border p-4"
                      style={{
                        borderColor: "var(--iw-success)",
                        backgroundColor: "color-mix(in oklab, var(--iw-success) 8%, transparent)",
                      }}
                    >
                      <CheckCircle2 className="size-5 shrink-0 text-[var(--iw-success)] mt-0.5" />
                      <div className="text-xs text-[var(--iw-text-primary)]">
                        <p className="font-bold">
                          {t("Enquiry Successfully Received", "تم استلام طلبك بنجاح")}
                        </p>
                        <p className="mt-1 text-[var(--iw-text-secondary)] leading-relaxed">
                          {t(
                            "Thank you. Your enquiry has been saved for our engineering team to review.",
                            "شكراً لتواصلك. تم حفظ استفسارك لمراجعته بواسطة فريقنا الهندسي.",
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  {status === "error" && handoff && (
                    <div
                      className="rounded-sm border p-5"
                      style={{
                        borderColor: "var(--iw-accent)",
                        backgroundColor: "color-mix(in oklab, var(--iw-accent) 6%, transparent)",
                      }}
                    >
                      <p className="text-sm font-bold text-[var(--iw-text-primary)]">
                        {t(
                          "We couldn't save your enquiry online",
                          "تعذّر حفظ طلبك عبر الموقع الآن",
                        )}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--iw-text-secondary)]">
                        {t(
                          "Your details are still in the form. Send them straight to our engineering desk; the message is already written for you.",
                          "بياناتك ما زالت في النموذج. أرسلها مباشرة إلى مكتبنا الهندسي؛ نص الرسالة مكتوب وجاهز.",
                        )}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={sendViaWhatsApp}
                          className="inline-flex min-h-11 items-center gap-2.5 rounded-sm px-5 py-3 text-xs font-semibold tracking-wide uppercase text-white transition-colors hover:bg-[var(--iw-accent-hover)]"
                          style={{ backgroundColor: "var(--iw-accent)" }}
                        >
                          <MessageCircle className="size-4" aria-hidden="true" />
                          {t("Send via WhatsApp", "أرسل عبر واتساب")}
                        </button>
                        <button
                          type="button"
                          onClick={sendViaEmail}
                          className="inline-flex min-h-11 items-center gap-2.5 rounded-sm border px-5 py-3 text-xs font-semibold tracking-wide uppercase text-[var(--iw-text-primary)] transition-colors hover:border-[var(--iw-accent)] hover:text-[var(--iw-accent)]"
                          style={{ borderColor: "var(--iw-border)" }}
                        >
                          <Mail className="size-4" aria-hidden="true" />
                          {t("Send by email", "أرسل بالبريد الإلكتروني")}
                        </button>
                        <a
                          href={COMPANY_PHONE_HREF}
                          className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[var(--iw-text-primary)] underline underline-offset-4 hover:text-[var(--iw-accent)]"
                        >
                          <Phone className="size-4" aria-hidden="true" />
                          <span>{t("Call", "اتصل")}</span>
                          <span dir="ltr">{COMPANY_PHONE.display}</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
