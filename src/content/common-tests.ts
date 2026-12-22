/**
 * General explanations of widely used tests. This is NOT the lab's price list or menu.
 * The page says so. Have the lab check the wording before launch.
 */
export const commonTests = [
  { name: "Complete blood count", looksAt: "Red cells, white cells and platelets", fasting: "Not usually" },
  { name: "Blood glucose", looksAt: "The sugar in your blood at that moment", fasting: "For the fasting version" },
  { name: "HbA1c", looksAt: "Your average blood sugar over the last two to three months", fasting: "No" },
  { name: "Lipid profile", looksAt: "Cholesterol and triglycerides", fasting: "Sometimes, so ask" },
  { name: "Liver function", looksAt: "Enzymes, proteins and bilirubin linked to the liver", fasting: "Sometimes, so ask" },
  { name: "Kidney function", looksAt: "Creatinine and urea, which the kidneys clear", fasting: "Sometimes, so ask" },
  { name: "Thyroid function", looksAt: "TSH and the thyroid hormones", fasting: "Not usually" },
  { name: "Urine routine", looksAt: "Sugar, protein, blood and signs of infection", fasting: "No" },
] as const;
