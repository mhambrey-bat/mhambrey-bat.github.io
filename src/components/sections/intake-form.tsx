"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  category: string;
  urgency: string;
  jurisdiction: string;
  summary: string;
  acknowledged: boolean;
}

const initialState: FormState = {
  fullName: "",
  organization: "",
  email: "",
  phone: "",
  category: "cyber-fraud",
  urgency: "standard",
  jurisdiction: "",
  summary: "",
  acknowledged: false,
};

export function IntakeForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) {
      setError("Full name and email address are required to log a conflict check.");
      return;
    }
    if (!form.acknowledged) {
      setError("Please acknowledge the pre-engagement confidentiality notice.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-light-surface-container-lowest border-2 border-light-primary p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex items-center gap-gutter-sm">
          <span className="w-6 h-6 bg-light-primary text-light-on-primary-container inline-flex items-center justify-center">
            <Check size={14} strokeWidth={2} />
          </span>
          <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
            Inquiry Captured (Preview)
          </span>
        </div>
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Conflict-check request recorded locally.
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
          This intake form is currently in frontend preview mode with no backend email
          or database connected. Connect your preferred API endpoint or mail service to
          receive live submissions.
        </p>
        <div>
          <button
            type="button"
            onClick={() => {
              setForm(initialState);
              setSubmitted(false);
            }}
            className="inline-flex items-center justify-center bg-light-surface-container-lowest text-light-primary border-2 border-light-primary px-gutter-lg py-gutter-md font-body text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-light-primary hover:text-light-on-primary-container editorial-focus"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  const fieldClass =
    "w-full bg-light-surface-container-lowest border border-light-outline text-light-on-surface px-gutter-md py-gutter-sm font-body text-[16px] md:text-body-md rounded-none focus:border-light-primary focus:outline-none transition-colors duration-state-change";
  const labelClass =
    "font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-light-surface-container-lowest border-2 border-light-primary p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg"
    >
      <div className="border-b border-light-outline-variant pb-gutter-md flex items-center justify-between gap-gutter-md">
        <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface">
          Conflict Clearance Form
        </span>
        <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
          * Required
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="border-2 border-light-accent bg-light-accent-container/40 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-accent-container"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="fullName" className={labelClass}>
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className={fieldClass}
            placeholder="Your full name"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="organization" className={labelClass}>
            Organization / Role
          </label>
          <input
            id="organization"
            type="text"
            value={form.organization}
            onChange={(e) => setForm({ ...form, organization: e.target.value })}
            className={fieldClass}
            placeholder="Optional"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={fieldClass}
            placeholder="name@example.com"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="phone" className={labelClass}>
            Direct Telephone
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={fieldClass}
            placeholder="Optional"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="category" className={labelClass}>
            Matter Category
          </label>
          <select
            id="category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={fieldClass}
          >
            <option value="cyber-fraud">Cyber Crime / Online Fraud</option>
            <option value="criminal-defense">Criminal Defense</option>
            <option value="regulatory">Regulatory / Enforcement Inquiry</option>
            <option value="other">Other Litigation</option>
          </select>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="urgency" className={labelClass}>
            Urgency
          </label>
          <select
            id="urgency"
            value={form.urgency}
            onChange={(e) => setForm({ ...form, urgency: e.target.value })}
            className={fieldClass}
          >
            <option value="standard">Standard Review</option>
            <option value="time-sensitive">Time-Sensitive Filing / Summons</option>
            <option value="urgent">Urgent Matter / Summons / Warrant</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="jurisdiction" className={labelClass}>
          Jurisdiction / Court / Agency
        </label>
        <input
          id="jurisdiction"
          type="text"
          value={form.jurisdiction}
          onChange={(e) => setForm({ ...form, jurisdiction: e.target.value })}
          className={fieldClass}
          placeholder="Optional"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="summary" className={labelClass}>
          Brief Non-Confidential Summary
        </label>
        <textarea
          id="summary"
          rows={4}
          value={form.summary}
          onChange={(e) => setForm({ ...form, summary: e.target.value })}
          className={`${fieldClass} resize-y`}
          placeholder="Provide only general names/parties needed for a conflict check. Do not share privileged evidence."
        />
      </div>

      <label className="flex items-start gap-gutter-sm cursor-pointer pt-gutter-xs">
        <input
          type="checkbox"
          checked={form.acknowledged}
          onChange={(e) => setForm({ ...form, acknowledged: e.target.checked })}
          className="mt-1 h-4 w-4 rounded-none border-2 border-light-primary text-light-primary focus:ring-0 focus:ring-offset-0"
        />
        <span className="font-body text-body-md text-light-on-surface-variant">
          I understand that submitting this form does not establish an attorney–client
          relationship and I have omitted confidential case files pending conflict
          clearance.
        </span>
      </label>

      <div className="pt-gutter-sm">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary-container border-2 border-light-primary px-gutter-xl py-gutter-md rounded-none font-body text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-lowest hover:text-light-primary editorial-focus"
        >
          <span>Submit Conflict Check</span>
          <ArrowRight size={16} strokeWidth={1.75} />
        </button>
      </div>
    </form>
  );
}
