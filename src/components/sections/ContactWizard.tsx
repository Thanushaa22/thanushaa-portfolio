"use client";

import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Send,
  X,
} from "lucide-react";
import {
  AREA_OPTIONS,
  INTENT_OPTIONS,
  contactSchema,
  type ContactFormValues,
} from "@/lib/contactSchema";
import { PROFILE } from "@/data/profile";
import { EASE_EDITORIAL } from "@/lib/motion";

const STEP_LABELS = [
  "Intent",
  "Focus Area",
  "Opportunity",
  "Contact Info",
  "Review",
];

function buildContactMailtoUrl(
  data: Partial<ContactFormValues>,
  targetEmail: string = PROFILE.email
) {
  const subject = `[Portfolio] ${data.intent || "Enquiry"} — ${data.area || ""}`;
  const body = [
    `Intent: ${data.intent || "-"}`,
    `Focus Area: ${data.area || "-"}`,
    `Name: ${data.name || "-"}`,
    `Company: ${data.company || "-"}`,
    `Email: ${data.email || "-"}`,
    `Phone: ${data.phone || "-"}`,
    "",
    data.opportunityDetails || "",
  ].join("\n");

  return `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

interface ContactWizardFormProps {
  onClose?: () => void;
}

export function ContactWizardForm({ onClose }: ContactWizardFormProps) {
  const [step, setStep] = useState(0);
  const [startedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [serverSuccess, setServerSuccess] = useState(false);
  const [mailtoHandoffUrl, setMailtoHandoffUrl] = useState<string | null>(null);
  const [serverError, setServerError] = useState<{
    message: string;
    unconfigured?: boolean;
    fallbackEmail?: string;
  } | null>(null);

  const formContainerRef = useRef<HTMLDivElement>(null);
  const restTilt = onClose ? { rx: 0, ry: 0 } : { rx: 2.5, ry: -4 };
  const [tilt, setTilt] = useState(restTilt);
  const [glare, setGlare] = useState({ x: 50, y: 25 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const isTextField = (target: EventTarget | null) =>
    target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (onClose || e.pointerType !== "mouse") return;
    const rect = formContainerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setGlare({ x: px * 100, y: py * 100 });
    if (!isTyping) {
      setTilt({
        rx: (0.5 - py) * 7,
        ry: (px - 0.5) * 9,
      });
    }
  };

  const handleStagePointerLeave = () => {
    setIsHovered(false);
    setGlare({ x: 50, y: 25 });
    setTilt(isTyping ? { rx: 0, ry: 0 } : restTilt);
  };

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema) as never,
    shouldUnregister: false,
    defaultValues: {
      intent: undefined,
      area: undefined,
      opportunityDetails: "",
      name: "",
      company: "",
      email: "",
      phone: "",
      website: "",
      startedAt,
    },
    mode: "onTouched",
  });

  const {
    register,
    watch,
    setValue,
    trigger,
    handleSubmit,
    getValues,
    formState: { errors },
  } = form;

  const values = watch();

  const handleNext = async () => {
    setServerError(null);
    let valid = false;
    if (step === 0) valid = await trigger("intent");
    else if (step === 1) valid = await trigger("area");
    else if (step === 2) valid = await trigger("opportunityDetails");
    else if (step === 3) valid = await trigger(["name", "email", "company", "phone"]);

    if (valid) {
      setStep((s) => Math.min(4, s + 1));
    }
  };

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt }),
      });
      const json = await res.json();

      if (res.ok && json.ok) {
        setMailtoHandoffUrl(null);
        setServerSuccess(true);
        return;
      }

      if (json?.configured === false) {
        const mailtoUrl = buildContactMailtoUrl(
          data,
          json.fallbackEmail || PROFILE.email
        );
        setMailtoHandoffUrl(mailtoUrl);
        setServerError(null);
        setServerSuccess(true);

        const mailAnchor = document.createElement("a");
        mailAnchor.href = mailtoUrl;
        mailAnchor.style.display = "none";
        document.body.appendChild(mailAnchor);
        mailAnchor.click();
        mailAnchor.remove();
        return;
      }

      setServerError({
        message: json.error || "Unable to send message.",
        unconfigured: false,
        fallbackEmail: json.fallbackEmail || PROFILE.email,
      });
    } catch {
      setServerError({
        message: "Network error while sending enquiry. Please try again.",
        fallbackEmail: PROFILE.email,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const onInvalid = (fieldErrors: Record<string, { message?: string }>) => {
    const firstKey = Object.keys(fieldErrors)[0];
    const msg =
      (firstKey && fieldErrors[firstKey]?.message) ||
      "Please review all required fields in the previous steps before submitting.";
    setServerError({
      message: msg,
      unconfigured: false,
      fallbackEmail: PROFILE.email,
    });
  };

  if (serverSuccess) {
    return (
      <div className="relative rounded-[24px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-8 text-center shadow-[var(--shadow-editorial)] sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A45D]/60 to-transparent"
        />
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C8A45D] text-[#141210]">
          {mailtoHandoffUrl ? (
            <Mail className="h-7 w-7" />
          ) : (
            <CheckCircle2 className="h-7 w-7" />
          )}
        </div>
        <h3 className="mt-5 font-display text-3xl font-semibold text-[var(--text-primary)]">
          {mailtoHandoffUrl ? "Opening Your Mail App" : "Enquiry Sent"}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
          {mailtoHandoffUrl ? (
            <>
              Thank you, {values.name}. Your enquiry regarding{" "}
              <strong>{values.area}</strong> is pre-filled for{" "}
              <span className="font-mono-tech text-[var(--text-primary)]">
                {PROFILE.email}
              </span>
              . Finish sending it in your mail app, or use the button below if
              it did not open automatically.
            </>
          ) : (
            <>
              Thank you, {values.name}. Your message regarding{" "}
              <strong>{values.area}</strong> has been delivered to{" "}
              <span className="font-mono-tech">{PROFILE.email}</span>.
            </>
          )}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {mailtoHandoffUrl && (
            <a
              href={mailtoHandoffUrl}
              className="inline-flex items-center gap-2 rounded-full bg-[#141210] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#C8A45D] hover:text-[#EDE6D8] dark:bg-[#C8A45D] dark:text-[#141210]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Open Email Client</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              form.reset();
              setStep(0);
              setMailtoHandoffUrl(null);
              setServerSuccess(false);
            }}
            className="rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
          >
            Send Another
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-[#141210] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#EDE6D8] dark:bg-[#C8A45D] dark:text-[#141210]"
            >
              Close
            </button>
          )}
        </div>
      </div>
    );
  }

  const progressPct = ((step + 1) / STEP_LABELS.length) * 100;

  return (
    <div
      ref={formContainerRef}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerMove={handleStagePointerMove}
      onPointerLeave={handleStagePointerLeave}
      onFocusCapture={(e) => {
        if (isTextField(e.target)) {
          setIsTyping(true);
          setTilt({ rx: 0, ry: 0 });
        }
      }}
      onBlurCapture={(e) => {
        if (!isTextField(e.relatedTarget)) {
          setIsTyping(false);
          if (!isHovered) setTilt(restTilt);
        }
      }}
      className="relative"
      style={{ perspective: "1300px" }}
    >
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
          transition:
            isHovered && !isTyping
              ? "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative"
      >
        {/* Grounded Architectural Floor Shadow (inline section only) */}
        {!onClose && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[28px] bg-black/25 blur-2xl dark:bg-black/60"
            style={{
              transform: "translateZ(-28px) translateY(20px) scale(0.95)",
            }}
          />
        )}

        {/* Extruded 3D Under-Plinth */}
        {!onClose && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[26px] border border-[#C8A45D]/35 bg-[#E2D9C8] dark:border-[#C8A45D]/30 dark:bg-[#0B0A08]"
            style={{
              transform: "translateZ(-14px) translateX(7px) translateY(9px)",
            }}
          />
        )}

        <form
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          noValidate
          style={{ transformStyle: "preserve-3d" }}
          className="relative rounded-[26px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-editorial)] sm:p-10"
        >
          {/* Dynamic Champagne Specular Glare Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[26px] transition-opacity duration-300"
            style={{
              opacity: isHovered && !onClose ? 1 : 0.35,
              background: `radial-gradient(560px circle at ${glare.x}% ${glare.y}%, rgba(200, 164, 93, 0.14), transparent 52%)`,
            }}
          />

          {/* Top Chamfer Edge Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A45D]/60 to-transparent"
          />

          {/* Hidden Honeypot Field for Spam Protection */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website-field">Website</label>
            <input
              id="website-field"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          {/* Wizard Header & 3D Animated Progress Track */}
          <div
            style={{ transform: "translateZ(10px)" }}
            className="relative"
          >
            <div className={`flex items-center justify-between gap-4 ${onClose ? "pr-12 sm:pr-0" : ""}`}>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  STEP 0{step + 1} / 0{STEP_LABELS.length} — {STEP_LABELS[step]}
                </p>
              </div>
              <span className="font-mono-tech text-xs font-semibold text-[#C8A45D] tabular-nums">
                {Math.round(progressPct)}%
              </span>
            </div>

            <div className="mt-3 grid grid-cols-5 gap-1.5" role="progressbar" aria-valuenow={Math.round(progressPct)} aria-valuemin={0} aria-valuemax={100}>
              {STEP_LABELS.map((label, idx) => {
                const active = idx <= step;
                return (
                  <div
                    key={label}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active
                        ? "bg-[#C8A45D] shadow-[0_0_10px_rgba(200,164,93,0.45)]"
                        : "bg-[var(--border-hairline)]"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Step Content */}
          <div className="relative mt-8 min-h-[260px]" style={{ transformStyle: "preserve-3d" }}>
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step-0"
                  initial={{ opacity: 0, x: 18, rotateY: 5 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -18, rotateY: -5 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                    What brings you here?
                  </h3>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2" style={{ transformStyle: "preserve-3d" }}>
                    {INTENT_OPTIONS.map((option) => {
                      const selected = values.intent === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            setValue("intent", option, { shouldValidate: true })
                          }
                          style={{
                            transform: selected ? "translateZ(18px)" : "translateZ(8px)",
                          }}
                          className={`flex items-center justify-between rounded-2xl border p-4 text-left text-sm font-medium transition-all duration-300 ${
                            selected
                              ? "border-[#C8A45D] bg-[#141210] text-[#EDE6D8] shadow-[0_14px_24px_-12px_rgba(200,164,93,0.45)] dark:bg-[#C8A45D] dark:text-[#141210]"
                              : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[#C8A45D]/60 hover:shadow-[0_10px_20px_-14px_rgba(0,0,0,0.4)]"
                          }`}
                        >
                          <span>{option}</span>
                          {selected && <Check className="h-4 w-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
              {errors.intent && (
                <p role="alert" className="mt-3 font-mono-tech text-xs text-red-500">
                  {errors.intent.message}
                </p>
              )}
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 18, rotateY: 5 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -18, rotateY: -5 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                What area are you interested in?
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2" style={{ transformStyle: "preserve-3d" }}>
                {AREA_OPTIONS.map((option) => {
                  const selected = values.area === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setValue("area", option, { shouldValidate: true })
                      }
                      style={{
                        transform: selected ? "translateZ(18px)" : "translateZ(8px)",
                      }}
                      className={`flex items-center justify-between rounded-2xl border p-4 text-left text-sm font-medium transition-all duration-300 ${
                        selected
                          ? "border-[#C8A45D] bg-[#141210] text-[#EDE6D8] shadow-[0_14px_24px_-12px_rgba(200,164,93,0.45)] dark:bg-[#C8A45D] dark:text-[#141210]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[#C8A45D]/60 hover:shadow-[0_10px_20px_-14px_rgba(0,0,0,0.4)]"
                      }`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
              {errors.area && (
                <p role="alert" className="mt-3 font-mono-tech text-xs text-red-500">
                  {errors.area.message}
                </p>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            >
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                Tell me about the opportunity.
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Share the role, project scope, target timeline, or technical
                stack involved.
              </p>
              <div className="mt-5">
                <label htmlFor="opportunity-details" className="sr-only">
                  Opportunity details
                </label>
                <textarea
                  id="opportunity-details"
                  rows={5}
                  placeholder="Example: We are hiring a Software Engineer / AI Builder for our Bengaluru team working on RAG workflows and full-stack TypeScript products..."
                  {...register("opportunityDetails")}
                  className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-primary)] p-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#C8A45D] focus:outline-none"
                />
                {errors.opportunityDetails && (
                  <p role="alert" className="mt-2 font-mono-tech text-xs text-red-500">
                    {errors.opportunityDetails.message}
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            >
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                Contact information
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Alex Morgan"
                    {...register("name")}
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 font-mono-tech text-xs text-red-500">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    placeholder="Acme Labs"
                    {...register("company")}
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="alex@company.com"
                    {...register("email")}
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 font-mono-tech text-xs text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                  >
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="+91 98xxx xxxxx"
                    {...register("phone")}
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            >
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                Review and submit
              </h3>
              <div className="mt-5 space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5 text-sm">
                <div className="flex flex-wrap justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    INTENT
                  </span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {values.intent}
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    AREA
                  </span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {values.area}
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    CONTACT
                  </span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {values.name}
                    {values.company ? ` · ${values.company}` : ""} ({values.email})
                  </span>
                </div>
                <div>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    OPPORTUNITY DETAILS
                  </span>
                  <p className="mt-1 whitespace-pre-wrap text-[var(--text-secondary)]">
                    {values.opportunityDetails}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Honest Server Error / Missing Email Credentials Banner */}
      {serverError && (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-[var(--text-primary)]"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
            <div className="space-y-2">
              <p className="font-semibold">
                {serverError.unconfigured
                  ? "Email Service Configuration Required"
                  : "Submission Failed"}
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {serverError.message}
              </p>
              {serverError.fallbackEmail && (
                <a
                  href={buildContactMailtoUrl(values, serverError.fallbackEmail)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#141210] px-4 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8A45D] hover:text-[#EDE6D8]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open Email Client Directly</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div
        style={{ transform: "translateZ(14px)" }}
        className="relative mt-8 flex items-center justify-between border-t border-[var(--border-hairline)] pt-5"
      >
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0 || submitting}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] transition-opacity disabled:opacity-35"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>

        {step < 4 ? (
          <button
            key="wizard-next-btn"
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 rounded-full bg-[#141210] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#EDE6D8] transition-transform hover:scale-[1.02] dark:bg-[#EDE6D8] dark:text-[#141210]"
          >
            <span>Next</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            key="wizard-submit-btn"
            type="button"
            disabled={submitting}
            onClick={() => {
              const raw = { ...getValues(), startedAt };
              const parsed = contactSchema.safeParse(raw);
              if (!parsed.success) {
                const first = parsed.error.issues[0];
                setServerError({
                  message: first?.message || "Please verify all required fields.",
                  unconfigured: false,
                  fallbackEmail: PROFILE.email,
                });
                return;
              }
              void onSubmit(parsed.data);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#C8A45D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#141210] shadow-md transition-transform hover:scale-[1.02] hover:bg-[#E4CA92] disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Submitting…</span>
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" />
                <span>Submit Enquiry</span>
              </>
            )}
          </button>
        )}
      </div>
        </form>
      </div>
    </div>
  );
}

function DirectChannelsCard3D() {
  const cardRef = useRef<HTMLDivElement>(null);
  const restRot = { rx: 3, ry: 4 };
  const [rot, setRot] = useState(restRot);
  const [glare, setGlare] = useState({ x: 35, y: 20 });
  const [hovered, setHovered] = useState(false);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setGlare({ x: px * 100, y: py * 100 });
    setRot({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        setHovered(false);
        setRot(restRot);
        setGlare({ x: 35, y: 20 });
      }}
      className="mt-8"
      style={{ perspective: "1100px" }}
    >
      <div
        style={{
          transform: `rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)`,
          transformStyle: "preserve-3d",
          transition: hovered
            ? "transform 150ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 550ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative"
      >
        {/* Floor Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-black/25 blur-xl dark:bg-black/55"
          style={{ transform: "translateZ(-20px) translateY(14px) scale(0.95)" }}
        />

        {/* Extruded Bronze Under-Plinth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl border border-[#C8A45D]/35 bg-[#E2D9C8] dark:border-[#C8A45D]/30 dark:bg-[#0B0A08]"
          style={{ transform: "translateZ(-11px) translateX(-5px) translateY(7px)" }}
        />

        {/* Main 3D Card Face */}
        <div
          style={{ transformStyle: "preserve-3d" }}
          className="relative space-y-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-editorial)]"
        >
          {/* Champagne Specular Glare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0.4,
              background: `radial-gradient(380px circle at ${glare.x}% ${glare.y}%, rgba(200, 164, 93, 0.18), transparent 55%)`,
            }}
          />

          {/* Top Edge Bevel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A45D]/65 to-transparent"
          />

          <div style={{ transform: "translateZ(12px)" }} className="relative space-y-3.5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C8A45D]">
              DIRECT CHANNELS
            </p>
            <div className="space-y-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2.5 font-mono-tech text-sm font-medium text-[var(--text-primary)] underline-offset-4 hover:text-[#C8A45D] hover:underline"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#C8A45D]" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-2.5 font-mono-tech text-sm font-medium text-[var(--text-primary)] underline-offset-4 hover:text-[#C8A45D] hover:underline"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#C8A45D]" />
                <span>{PROFILE.phone}</span>
              </a>
              <a
                href={
                  PROFILE.socials.find((s) => s.label === "LinkedIn")?.href ??
                  "https://www.linkedin.com/in/thanusha2233"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-mono-tech text-sm font-medium text-[var(--text-primary)] underline-offset-4 hover:text-[#C8A45D] hover:underline"
              >
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#C8A45D]" />
                <span className="truncate">linkedin.com/in/thanusha2233</span>
              </a>
            </div>
            <div className="flex items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
              <span className="h-2 w-2 rounded-full bg-[#C8A45D] shadow-[0_0_8px_rgba(200,164,93,0.7)]" />
              <p className="font-mono-tech text-xs text-[var(--text-secondary)]">
                {PROFILE.availabilityText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 pt-20 pb-28 sm:px-8 lg:px-12 lg:pt-28 lg:pb-36"
    >
      <div className="mx-auto grid max-w-[1380px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">
            07 // CONTACT WIZARD
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Start a{" "}
            <span className="text-luxury-gold">conversation.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Looking for a Software Engineer, Full-Stack Developer, or AI & GenAI
            builder? Walk through five quick steps to route your enquiry cleanly.
          </p>

          <DirectChannelsCard3D />
        </div>

        <div className="lg:col-span-7">
          <ContactWizardForm />
        </div>
      </div>
    </section>
  );
}

export function ContactModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Contact enquiry wizard"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[97] flex items-end justify-center overflow-y-auto bg-black/75 p-0 backdrop-blur-md sm:items-center sm:px-4 sm:py-8"
        >
          <motion.div
            initial={{ y: 28, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="relative w-full max-w-xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact modal"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] sm:-top-12 sm:right-0 sm:bg-[#111111] sm:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <ContactWizardForm onClose={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
