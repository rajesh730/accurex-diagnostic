/** Made-up values that teach people how to read a report. Never real patient data. */
export const exampleReport = [
  { test: "Haemoglobin", result: "11.8", unit: "g/dL", range: "13.0 to 17.0", flag: "Low" },
  { test: "White blood cells", result: "7,200", unit: "/µL", range: "4,000 to 11,000", flag: null },
  { test: "Platelets", result: "245,000", unit: "/µL", range: "150,000 to 450,000", flag: null },
] as const;

export const reportNotes = [
  { term: "Result", text: "The amount measured in your sample. Read it together with its unit." },
  { term: "Reference range", text: "Where most healthy people fall. It changes with age, sex and the method a lab uses." },
  { term: "Low or High", text: "The result is outside the range. That alone is not a diagnosis, so take the report to your doctor." },
] as const;
