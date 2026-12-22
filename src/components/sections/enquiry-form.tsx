"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonBase } from "@/components/ui/button-link";
import { site } from "@/content/site";
import {
  buildEnquiryMailto,
  parseTopic,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
  type EnquiryTopic,
} from "@/lib/enquiry";

const topics: { value: EnquiryTopic; label: string }[] = [
  { value: "patient", label: "I need a test" },
  { value: "clinic", label: "I run a clinic" },
];

const control =
  "w-full rounded-lg border border-field bg-card px-4 text-base transition-colors duration-150 hover:border-ink-2 aria-invalid:border-danger";

/** Reads ?topic=clinic from the URL. Must be rendered inside <Suspense>. */
export function EnquiryFormFromUrl() {
  const topic = parseTopic(useSearchParams().get("topic"));
  return <EnquiryForm key={topic} initialTopic={topic} />;
}

export function EnquiryForm({ initialTopic }: { initialTopic: EnquiryTopic }) {
  const [enquiry, setEnquiry] = useState<Enquiry>({ topic: initialTopic, name: "", phone: "", clinic: "", message: "" });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [opened, setOpened] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  function update<K extends keyof Enquiry>(field: K, value: Enquiry[K]) {
    setEnquiry((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setOpened(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const found = validateEnquiry(enquiry);
    setErrors(found);
    const firstInvalid = (["clinic", "name", "phone", "message"] as const).find((field) => found[field]);
    if (firstInvalid) {
      form.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    // Backend phase: replace these two lines with a request to the API.
    window.location.href = buildEnquiryMailto(enquiry, site.email);
    setOpened(true);
  }

  const fieldProps = (field: "name" | "phone" | "clinic" | "message") => ({
    id: field,
    name: field,
    value: enquiry[field],
    "aria-required": true,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onChange: (event: { target: { value: string } }) => update(field, event.target.value),
  });

  return (
    <form ref={form} onSubmit={submit} noValidate className="space-y-6">
      <fieldset>
        <legend className="mb-2 font-medium">What is this about?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {topics.map(({ value, label }) => (
            <label
              key={value}
              className="flex h-12 cursor-pointer items-center gap-3 rounded-lg border border-field bg-card px-4 transition-colors duration-150 hover:border-ink-2 has-checked:border-indigo has-checked:bg-page has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-indigo"
            >
              <input
                type="radio"
                name="topic"
                value={value}
                checked={enquiry.topic === value}
                onChange={() => update("topic", value)}
                className="size-4 shrink-0 accent-indigo outline-none"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      {enquiry.topic === "clinic" && (
        <Field id="clinic" label="Clinic name" error={errors.clinic}>
          <input {...fieldProps("clinic")} type="text" autoComplete="organization" className={`${control} h-12`} />
        </Field>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input {...fieldProps("name")} type="text" autoComplete="name" className={`${control} h-12`} />
        </Field>
        <Field id="phone" label="Phone number" error={errors.phone}>
          <input {...fieldProps("phone")} type="tel" autoComplete="tel" className={`${control} h-12`} />
        </Field>
      </div>
      <Field id="message" label="Your question" error={errors.message}>
        <textarea {...fieldProps("message")} rows={5} className={`${control} block py-3`} />
      </Field>
      <div>
        <button type="submit" className={`${buttonBase} w-full bg-indigo text-white hover:bg-indigo-deep sm:w-auto`}>
          Continue in your email app
        </button>
        <p className="mt-4 text-sm text-ink-3">
          This opens an email with your message filled in, and you press send there. Please leave out reports and
          medical details.
        </p>
        <p role="status" className="mt-4 text-ink-2 empty:hidden">
          {opened &&
            `Your email app should be open with the message ready to send. If nothing opened, call ${site.phone.label} or write to ${site.email}.`}
        </p>
      </div>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
