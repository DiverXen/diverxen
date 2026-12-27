"use client";

import React, { useState } from "react";
import FormInput from "@/components/ui/FormInput";
import FormTextarea from "@/components/ui/FormTextarea";
import { ENQUIRY_TYPES, SITE } from "@/constants/site";
import { CONTACT_LIMITS, ContactValues, validateContact } from "@/app/api/contact/validate";

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className="mt-1.5 px-1 font-['Outfit'] text-[13px] text-[#FF6B6B]">{message}</p> : null;

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    enquiryType: "",
    message: "",
    agreedToPolicy: false,
    botcheck: false, // spam trap, stays unticked for real people
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [touched, setTouched] = useState<Partial<Record<keyof ContactValues, boolean>>>({});

  const errors = validateContact(formData);
  const isValid = Object.keys(errors).length === 0;
  // An error shows only after the visitor has left that field.
  const touch = (name: keyof ContactValues) => () => setTouched((old) => ({ ...old, [name]: true }));
  const errorFor = (name: keyof ContactValues) => (touched[name] ? errors[name] : undefined);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error(String(response.status));
      setFormData({
        fullName: "",
        email: "",
        companyName: "",
        enquiryType: "",
        message: "",
        agreedToPolicy: false,
        botcheck: false,
      });
      setTouched({});
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="w-full min-h-screen py-24 md:py-32 px-6 flex items-center justify-center relative overflow-hidden bg-[#10100E]"
    >
      <div className="w-full max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column */}
        <div className="lg:col-span-5 flex flex-col max-w-[510px]">
          <span className="font-['Outfit'] font-light text-[20px] md:text-[24px] tracking-[-0.04em] text-[#6B6B67] mb-6 select-none">
            Get in touch
          </span>
          <h1 className="font-['Outfit'] font-medium text-[32px] sm:text-[40px] md:text-[45px] leading-[1.4] text-white tracking-[-0.02em]">
            <span className="text-[#EE0000]">Have an idea</span> worth building or a brand ready to
            evolve? Let’s make it distinctive<span className="text-[#EE0000]">.</span>
          </h1>
        </div>

        {/* Right Column: Form Card */}
        <div className="lg:col-span-7 flex justify-end">
          <div className="w-full max-w-[651px] bg-[#000000] border border-white/[0.08] rounded-[24px] p-8 md:p-12 shadow-2xl flex flex-col">
            <h3 className="font-['Outfit'] font-normal text-[26px] sm:text-[32px] leading-tight text-white mb-10 select-none">
              Fill in this form
              <br />
              and we’ll reach out<span className="text-[#EE0000]">.</span>
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FormInput
                    type="text"
                    placeholder="Full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                    maxLength={CONTACT_LIMITS.fullName}
                    onBlur={touch("fullName")}
                    aria-invalid={Boolean(errorFor("fullName"))}
                  />
                  <FieldError message={errorFor("fullName")} />
                </div>
                <div>
                  <FormInput
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    maxLength={CONTACT_LIMITS.email}
                    onBlur={touch("email")}
                    aria-invalid={Boolean(errorFor("email"))}
                  />
                  <FieldError message={errorFor("email")} />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FormInput
                    type="text"
                    placeholder="Company name"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    maxLength={CONTACT_LIMITS.companyName}
                    required
                    onBlur={touch("companyName")}
                    aria-invalid={Boolean(errorFor("companyName"))}
                  />
                  <FieldError message={errorFor("companyName")} />
                </div>
                <div>
                  <div className="relative">
                    <select
                      required
                      onBlur={touch("enquiryType")}
                      aria-invalid={Boolean(errorFor("enquiryType"))}
                      value={formData.enquiryType}
                      onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                      className="w-full h-[56px] px-5 rounded-[14px] bg-[#181816] border border-transparent text-white font-['Outfit'] text-[15px] appearance-none focus:outline-none focus:border-[#EE0000]/70 focus:ring-1 focus:ring-[#EE0000]/40 transition-all cursor-pointer"
                    >
                      <option value="" disabled className="text-[#6B6B67] bg-[#181816]">
                        Type of enquiry
                      </option>
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type.value} value={type.value} className="bg-[#181816] text-white">
                          {type.label}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#6B6B67]">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                        <path
                          d="M1 1.5L6 6.5L11 1.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                  <FieldError message={errorFor("enquiryType")} />
                </div>
              </div>

              {/* Row 3 */}
              <FormTextarea
                rows={4}
                placeholder="Message (optional)"
                maxLength={CONTACT_LIMITS.message}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />

              <input
                type="checkbox"
                name="botcheck"
                checked={formData.botcheck}
                onChange={(e) => setFormData({ ...formData, botcheck: e.target.checked })}
                tabIndex={-1}
                aria-hidden="true"
                className="hidden"
              />

              {/* Row 4: Privacy & Submit */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mt-4">
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agreedToPolicy}
                    onChange={(e) => setFormData({ ...formData, agreedToPolicy: e.target.checked })}
                    className="w-5 h-5 rounded-[6px] bg-[#181816] border border-[#2A2A26] checked:bg-[#EE0000] accent-[#EE0000] cursor-pointer"
                  />
                  <span className="font-['Outfit'] font-normal text-[14px] text-white">
                    I have read and agree to the{" "}
                    <a href="/privacy" target="_blank" className="underline hover:text-[#EE0000] transition-colors">
                      Privacy Policy ↗
                    </a>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={status === "sending" || !isValid}
                  className="px-8 py-2.5 rounded-full bg-[#EE0000] text-white font-['Outfit'] font-normal text-[20px] tracking-[-0.04em] hover:bg-white hover:text-black transition-all duration-200 shadow-lg shadow-[#EE0000]/30 cursor-pointer disabled:opacity-40 disabled:shadow-none disabled:cursor-not-allowed disabled:hover:bg-[#EE0000] disabled:hover:text-white"
                >
                  {status === "sending" ? "Sending…" : "Submit"}
                </button>
              </div>

              {!isValid && status !== "sent" && (
                <p className="font-['Outfit'] text-[13px] text-[#8E8E93]">
                  All fields are required except Message.
                </p>
              )}

              <p role="status" className="font-['Outfit'] text-[15px] text-white min-h-[1.5em]">
                {status === "sent" && "Thank you. We have your message and will reply soon."}
                {status === "error" && (
                  <>
                    Sorry, your message was not sent. Please email{" "}
                    <a href={`mailto:${SITE.email}`} className="underline text-[#EE0000]">
                      {SITE.email}
                    </a>
                    .
                  </>
                )}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
