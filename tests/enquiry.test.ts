import assert from "node:assert/strict";
import { test } from "node:test";
import { buildEnquiryMailto, parseTopic, validateEnquiry, type Enquiry } from "../src/lib/enquiry.ts";

const patient: Enquiry = { topic: "patient", name: "Test Name", phone: "01-5903293", clinic: "", message: "Is it open?" };

test("accepts a complete patient enquiry", () => {
  assert.deepEqual(validateEnquiry(patient), {});
});

test("reports every empty required field", () => {
  const errors = validateEnquiry({ topic: "clinic", name: " ", phone: "", clinic: "", message: "" });
  assert.deepEqual(Object.keys(errors).sort(), ["clinic", "message", "name", "phone"]);
});

test("clinic name is only required for clinics", () => {
  assert.equal(validateEnquiry(patient).clinic, undefined);
  assert.ok(validateEnquiry({ ...patient, topic: "clinic" }).clinic);
});

test("checks phone numbers", () => {
  for (const phone of ["9812345678", "+977 1 5903293", "(01) 5903293"]) {
    assert.equal(validateEnquiry({ ...patient, phone }).phone, undefined, phone);
  }
  for (const phone of ["12345", "call me 9812345678", "1234567890123456"]) {
    assert.ok(validateEnquiry({ ...patient, phone }).phone, phone);
  }
});

test("user text cannot add mail headers", () => {
  const link = buildEnquiryMailto({ ...patient, name: "A&bcc=x@example.com", message: "One\nTwo & three?" }, "lab@example.com");
  const url = new URL(link);
  assert.equal(url.pathname, "lab@example.com");
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.match(url.searchParams.get("body") ?? "", /Two & three\?/);
});

test("unknown topics fall back to patient", () => {
  assert.equal(parseTopic("clinic"), "clinic");
  assert.equal(parseTopic("other"), "patient");
  assert.equal(parseTopic(null), "patient");
});
