export const firstCall = [
  { title: "Your tests", text: "Which tests your doctors ask for most, and which ones you send elsewhere today." },
  { title: "Collection", text: "Where you are, how many samples you expect and what time of day they are ready." },
  { title: "Results", text: "Who at your clinic should receive them, and how you would like them sent." },
  { title: "Prices and billing", text: "What each test costs your clinic and how you would like to settle it." },
] as const;

/** Standard good practice for sample collection. Have the lab check it before launch. */
export const sampleChecklist = [
  "Check the patient’s full name and one more detail, such as date of birth",
  "Use the right tube for the test, and ask us if you are not sure",
  "Fill the tube to its line",
  "Turn it over gently to mix, and never shake it",
  "Label it beside the patient, not later at the desk",
  "Write down the date and time it was taken",
  "Send the request form with the sample",
] as const;
