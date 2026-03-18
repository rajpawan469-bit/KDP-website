"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { CheckCircle, ChevronLeft, Loader2, Building2, Monitor, Layers, MapPin, Mic, Video, MoreHorizontal } from "lucide-react";

// ─── Schema ────────────────────────────────────────────────────────────────

const wizardSchema = z.object({
  eventType: z.enum(["on-site", "virtual", "hybrid", "roadshow", "seminar", "webinar", "other"]),
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  companyName: z.string().min(2, "Company name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  country: z.string().min(1, "Please select a country"),
  estimatedAttendees: z.string().min(1, "Please select an attendee range"),
  goals: z.string().min(10, "Please briefly describe your goals (10+ characters)").max(500),
  budgetRange: z.string().optional(),
  preferredDate: z.string().min(1, "Please indicate a preferred timeframe"),
  message: z.string().optional(),
});

type WizardData = z.infer<typeof wizardSchema>;

// ─── Event Type Options ─────────────────────────────────────────────────────

const eventTypes = [
  { value: "on-site", label: "On-site Event", icon: Building2, desc: "In-person conferences, galas, seminars" },
  { value: "virtual", label: "Virtual Event", icon: Monitor, desc: "Online summits, webinars, broadcasts" },
  { value: "hybrid", label: "Hybrid Summit", icon: Layers, desc: "Combined in-person + virtual format" },
  { value: "roadshow", label: "Multi-city Roadshow", icon: MapPin, desc: "Sequential events across cities" },
  { value: "seminar", label: "Seminar / Workshop", icon: Mic, desc: "Focused training or thought-leadership" },
  { value: "webinar", label: "Webinar Series", icon: Video, desc: "Recurring digital event programs" },
  { value: "other", label: "Something Else", icon: MoreHorizontal, desc: "Tell us more about your vision" },
] as const;

const budgetOptions = ["< $10K", "$10K – $30K", "$30K – $75K", "$75K – $150K", "$150K – $300K", "$300K+"];
const attendeeOptions = ["1–50", "51–200", "201–500", "501–1,000", "1,001–5,000", "5,000+"];
const countryOptions = ["India", "UAE", "Thailand", "Canada", "United States", "United Kingdom", "Singapore", "Australia", "Other"];

// ─── Slide variants ─────────────────────────────────────────────────────────

const slideVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -48 : 48, transition: { duration: 0.25 } }),
};

// ─── Component ──────────────────────────────────────────────────────────────

export default function ContactWizard() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<WizardData>({
    resolver: zodResolver(wizardSchema),
    defaultValues: { eventType: undefined, budgetRange: "" },
    mode: "onBlur",
  });

  const selectedEventType = watch("eventType");
  const selectedBudget = watch("budgetRange");

  const goNext = async (fieldsToValidate: (keyof WizardData)[]) => {
    const valid = await trigger(fieldsToValidate);
    if (valid) {
      setDirection(1);
      setStep((s) => s + 1);
    }
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };

  const onSubmit = async (data: WizardData) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          message: data.goals + (data.message ? `\n\n${data.message}` : ""),
          preferredDate: data.preferredDate,
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
    } catch {
      setServerError("Something went wrong. Please try again or email us directly.");
    }
  };

  const inputCls = (field: keyof WizardData) =>
    `w-full bg-white border ${errors[field] ? "border-red-400" : "border-border-color"} px-4 py-3 font-body text-sm text-primary placeholder-muted focus:outline-none focus:border-accent transition-colors duration-200`;

  const labelCls = "block font-body text-xs font-medium text-muted uppercase tracking-widest mb-2";
  const errCls = "mt-1.5 font-body text-xs text-red-500";

  if (submitted) {
    return (
      <motion.div
        key="success"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-accent/10 border border-accent/25 p-12 flex flex-col items-center text-center min-h-[400px] justify-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
        >
          <CheckCircle size={56} strokeWidth={1.25} className="text-accent mb-6" />
        </motion.div>
        <h3 className="font-heading text-3xl font-light text-primary mb-3">
          Proposal Request Received
        </h3>
        <p className="font-body text-base text-muted max-w-sm leading-relaxed mb-2">
          Thank you! A senior member of our team will send you a tailored proposal within 4 business hours.
        </p>
        <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.15em]">
          ⚡ Response within 4 business hours
        </p>
      </motion.div>
    );
  }

  return (
    <div className="relative">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono-accent text-xs text-accent uppercase tracking-[0.15em]">
            Step {step} of 3
          </span>
          <span className="font-body text-xs text-muted">
            {step === 1 && "Tell us about your event"}
            {step === 2 && "Your contact details"}
            {step === 3 && "Budget & timeline"}
          </span>
        </div>
        <div className="h-[2px] bg-border-color rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent"
            animate={{ width: `${(step / 3) * 100}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>

          {/* ── Step 1: Event Type ── */}
          {step === 1 && (
            <motion.div
              key="step1"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <h3 className="font-heading text-2xl font-light text-primary mb-6 leading-tight">
                What type of event are you planning?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {eventTypes.map(({ value, label, icon: Icon, desc }) => {
                  const selected = selectedEventType === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => {
                        setValue("eventType", value, { shouldValidate: true });
                        // Auto-advance after short delay
                        setTimeout(() => {
                          setDirection(1);
                          setStep(2);
                        }, 220);
                      }}
                      className={`flex items-start gap-4 p-4 border text-left transition-all duration-200 group ${
                        selected
                          ? "border-accent bg-accent/5"
                          : "border-border-color bg-surface hover:border-accent/50 hover:bg-accent/3"
                      }`}
                    >
                      <div
                        className={`flex-shrink-0 w-9 h-9 flex items-center justify-center transition-colors duration-200 ${
                          selected ? "bg-accent text-primary" : "bg-white text-muted group-hover:text-accent"
                        }`}
                      >
                        <Icon size={17} strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className={`font-body text-sm font-medium leading-tight mb-0.5 transition-colors duration-200 ${selected ? "text-primary" : "text-primary/80"}`}>
                          {label}
                        </p>
                        <p className="font-body text-xs text-muted leading-snug">{desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
              {errors.eventType && (
                <p className={errCls}>{errors.eventType.message}</p>
              )}
            </motion.div>
          )}

          {/* ── Step 2: Contact & Event Details ── */}
          {step === 2 && (
            <motion.div
              key="step2"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <h3 className="font-heading text-2xl font-light text-primary mb-6 leading-tight">
                Tell us about your event and how to reach you.
              </h3>
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelCls}>Full Name *</label>
                    <input {...register("fullName")} type="text" placeholder="Jane Smith" className={inputCls("fullName")} />
                    {errors.fullName && <p className={errCls}>{errors.fullName.message}</p>}
                  </div>
                  <div>
                    <label className={labelCls}>Company Name *</label>
                    <input {...register("companyName")} type="text" placeholder="Acme Corporation" className={inputCls("companyName")} />
                    {errors.companyName && <p className={errCls}>{errors.companyName.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelCls}>Email Address *</label>
                    <input {...register("email")} type="email" placeholder="jane@company.com" className={inputCls("email")} />
                    {errors.email && <p className={errCls}>{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className={labelCls}>Phone Number *</label>
                    <input {...register("phone")} type="tel" placeholder="+1 416 123 4567" className={inputCls("phone")} />
                    {errors.phone && <p className={errCls}>{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelCls}>Country *</label>
                    <select {...register("country")} defaultValue="" className={inputCls("country")}>
                      <option value="" disabled>Select country</option>
                      {countryOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.country && <p className={errCls}>{errors.country.message}</p>}
                  </div>
                  <div>
                    <label className={labelCls}>Estimated Attendees *</label>
                    <select {...register("estimatedAttendees")} defaultValue="" className={inputCls("estimatedAttendees")}>
                      <option value="" disabled>Select range</option>
                      {attendeeOptions.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                    {errors.estimatedAttendees && <p className={errCls}>{errors.estimatedAttendees.message}</p>}
                  </div>
                </div>

                <div>
                  <label className={labelCls}>What are your main event goals? *</label>
                  <textarea
                    {...register("goals")}
                    rows={3}
                    placeholder="e.g. Generate 200 qualified leads, launch our new product line, engage 500 channel partners across Asia..."
                    className={`${inputCls("goals")} resize-none`}
                  />
                  {errors.goals && <p className={errCls}>{errors.goals.message}</p>}
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  type="button"
                  onClick={goBack}
                  className="flex items-center gap-2 px-5 py-3 border border-border-color text-muted font-body text-sm hover:border-primary hover:text-primary transition-colors duration-200"
                >
                  <ChevronLeft size={15} /> Back
                </button>
                <button
                  type="button"
                  onClick={() => goNext(["fullName", "companyName", "email", "phone", "country", "estimatedAttendees", "goals"])}
                  className="btn-primary flex-1 justify-center"
                >
                  Next: Budget & Timeline →
                </button>
              </div>
            </motion.div>
          )}

          {/* ── Step 3: Budget & Timeline ── */}
          {step === 3 && (
            <motion.div
              key="step3"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <h3 className="font-heading text-2xl font-light text-primary mb-6 leading-tight">
                Almost there — budget & preferred timeline.
              </h3>

              <div className="space-y-6">
                <div>
                  <label className={labelCls}>Budget Range (Optional)</label>
                  <div className="flex flex-wrap gap-2">
                    {budgetOptions.map((budget) => (
                      <button
                        key={budget}
                        type="button"
                        onClick={() => setValue("budgetRange", budget, { shouldValidate: false })}
                        className={`px-4 py-2 border font-body text-sm transition-all duration-200 ${
                          selectedBudget === budget
                            ? "border-accent bg-accent text-primary font-medium"
                            : "border-border-color text-muted hover:border-accent/50 hover:text-primary"
                        }`}
                      >
                        {budget}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Preferred Date / Timeframe *</label>
                  <input
                    {...register("preferredDate")}
                    type="text"
                    placeholder="e.g. Q3 2026, October 2026, ASAP"
                    className={inputCls("preferredDate")}
                  />
                  {errors.preferredDate && <p className={errCls}>{errors.preferredDate.message}</p>}
                </div>

                <div>
                  <label className={labelCls}>Anything else you&apos;d like us to know? (Optional)</label>
                  <textarea
                    {...register("message")}
                    rows={3}
                    placeholder="Special requirements, preferred destinations, sponsor expectations..."
                    className={`${inputCls("message")} resize-none`}
                  />
                </div>
              </div>

              {serverError && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200">
                  <p className="font-body text-sm text-red-600">{serverError}</p>
                </div>
              )}

              <div className="flex gap-3 mt-8">
                <button
                  type="button"
                  onClick={goBack}
                  className="flex items-center gap-2 px-5 py-3 border border-border-color text-muted font-body text-sm hover:border-primary hover:text-primary transition-colors duration-200"
                >
                  <ChevronLeft size={15} /> Back
                </button>
                <button
                  type="button"
                  onClick={handleSubmit(onSubmit)}
                  disabled={isSubmitting}
                  className="btn-primary flex-1 justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    "Get My Free Proposal →"
                  )}
                </button>
              </div>

              <p className="font-body text-xs text-muted text-center mt-4">
                No commitment required. We&apos;ll respond within 4 business hours.
              </p>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
