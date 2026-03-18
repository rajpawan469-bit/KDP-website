"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters").max(100),
  companyName: z.string().min(2, "Company name is required").max(100),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number").max(20),
  country: z.string().min(1, "Please select a country"),
  eventType: z.enum(["on-site", "virtual", "hybrid", "roadshow", "seminar", "webinar", "tradeshow", "other"]),
  estimatedAttendees: z.string().min(1, "Please select an attendee range"),
  preferredDate: z.string().min(1, "Please indicate a preferred date or timeframe"),
  budgetRange: z.string().optional(),
  message: z.string().min(20, "Please provide at least 20 characters describing your event").max(2000),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
      reset();
    } catch {
      setServerError("Something went wrong. Please try again or email us directly.");
    }
  };

  const inputCls = (fieldName: keyof ContactFormData) =>
    `w-full bg-white border ${
      errors[fieldName] ? "border-red-400" : "border-border-color"
    } px-4 py-3 font-body text-sm text-primary placeholder-muted focus:outline-none focus:border-accent transition-colors duration-200`;

  const labelCls = "block font-body text-xs font-medium text-muted uppercase tracking-widest mb-2";
  const errorCls = "mt-1.5 font-body text-xs text-red-500";

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-accent/10 border border-accent/30 p-12 flex flex-col items-center text-center"
        >
          <CheckCircle size={48} strokeWidth={1.5} className="text-accent mb-6" />
          <h3 className="font-heading text-3xl font-light text-primary mb-3">
            Thank You!
          </h3>
          <p className="font-body text-base text-muted max-w-sm leading-relaxed">
            Your enquiry has been received. A member of our team will be in touch within 24 hours.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className={labelCls}>Full Name *</label>
              <input {...register("fullName")} type="text" placeholder="Jane Smith" className={inputCls("fullName")} />
              {errors.fullName && <p className={errorCls}>{errors.fullName.message}</p>}
            </div>
            <div>
              <label className={labelCls}>Company Name *</label>
              <input {...register("companyName")} type="text" placeholder="Acme Corporation" className={inputCls("companyName")} />
              {errors.companyName && <p className={errorCls}>{errors.companyName.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className={labelCls}>Email Address *</label>
              <input {...register("email")} type="email" placeholder="jane@company.com" className={inputCls("email")} />
              {errors.email && <p className={errorCls}>{errors.email.message}</p>}
            </div>
            <div>
              <label className={labelCls}>Phone Number *</label>
              <input {...register("phone")} type="tel" placeholder="+1 416 123 4567" className={inputCls("phone")} />
              {errors.phone && <p className={errorCls}>{errors.phone.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className={labelCls}>Country *</label>
              <select {...register("country")} defaultValue="" className={inputCls("country")}>
                <option value="" disabled>Select country</option>
                {["India", "UAE", "Thailand", "Canada", "United States", "United Kingdom", "Singapore", "Other"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.country && <p className={errorCls}>{errors.country.message}</p>}
            </div>
            <div>
              <label className={labelCls}>Event Type *</label>
              <select {...register("eventType")} className={inputCls("eventType")}>
                <option value="on-site">On-site Event</option>
                <option value="virtual">Virtual Event</option>
                <option value="hybrid">Hybrid Event</option>
                <option value="roadshow">Roadshow</option>
                <option value="seminar">Seminar</option>
                <option value="webinar">Webinar</option>
                <option value="tradeshow">Tradeshow</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className={labelCls}>Estimated Attendees *</label>
              <select {...register("estimatedAttendees")} defaultValue="" className={inputCls("estimatedAttendees")}>
                <option value="" disabled>Select range</option>
                {["1–50", "51–200", "201–500", "501–1,000", "1,001–5,000", "5,000+"].map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
              {errors.estimatedAttendees && <p className={errorCls}>{errors.estimatedAttendees.message}</p>}
            </div>
            <div>
              <label className={labelCls}>Preferred Date / Timeframe *</label>
              <input {...register("preferredDate")} type="text" placeholder="Q3 2025 / October 2025" className={inputCls("preferredDate")} />
              {errors.preferredDate && <p className={errorCls}>{errors.preferredDate.message}</p>}
            </div>
          </div>

          <div>
            <label className={labelCls}>Budget Range (Optional)</label>
            <select {...register("budgetRange")} className={inputCls("budgetRange")}>
              <option value="">Prefer not to say</option>
              {["Under $10,000", "$10,000–$50,000", "$50,000–$150,000", "$150,000–$500,000", "$500,000+"].map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelCls}>Tell Us About Your Event *</label>
            <textarea
              {...register("message")}
              rows={5}
              placeholder="Describe your event objectives, audience, any special requirements, and what success looks like for you..."
              className={`${inputCls("message")} resize-none`}
            />
            {errors.message && <p className={errorCls}>{errors.message.message}</p>}
          </div>

          {serverError && (
            <p className="font-body text-sm text-red-500 bg-red-50 border border-red-200 p-4">
              {serverError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending...
              </>
            ) : (
              "Send Enquiry →"
            )}
          </button>

          <p className="font-body text-xs text-muted text-center leading-relaxed">
            By submitting this form you agree to our{" "}
            <a href="/privacy-policy" className="text-accent hover:underline">Privacy Policy</a>.
            We&apos;ll respond within 24 business hours.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
