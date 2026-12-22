/**
 * The enquiry form's rules, kept free of React so a backend can reuse them.
 * There is no backend yet, so a valid enquiry becomes a mailto link.
 */
export type EnquiryTopic = "clinic" | "patient";

export type Enquiry = {
  topic: EnquiryTopic;
  name: string;
  phone: string;
  clinic: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export function parseTopic(value: string | null): EnquiryTopic {
  return value === "clinic" ? "clinic" : "patient";
}

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const digits = enquiry.phone.replace(/\D/g, "");

  if (!enquiry.name.trim()) errors.name = "Enter your name";
  if (!/^[+\d\s()-]+$/.test(enquiry.phone.trim()) || digits.length < 7 || digits.length > 15) {
    errors.phone = "Enter a phone number we can call, like 98XXXXXXXX";
  }
  if (enquiry.topic === "clinic" && !enquiry.clinic.trim()) {
    errors.clinic = "Enter the name of your clinic";
  }
  if (!enquiry.message.trim()) errors.message = "Write your question";

  return errors;
}

export function buildEnquiryMailto(enquiry: Enquiry, recipient: string): string {
  const isClinic = enquiry.topic === "clinic";
  const subject = isClinic
    ? `Clinic enquiry from ${enquiry.clinic.trim()}`
    : `Test enquiry from ${enquiry.name.trim()}`;
  const body = [
    enquiry.message.trim(),
    "",
    `Name: ${enquiry.name.trim()}`,
    `Phone: ${enquiry.phone.trim()}`,
    ...(isClinic ? [`Clinic: ${enquiry.clinic.trim()}`] : []),
  ].join("\r\n");

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
