export type Question = { question: string; answer: string };

/** Answers use only what the owner has confirmed. Where we do not know, they say to call. */
export const generalQuestions: Question[] = [
  {
    question: "Can I come without going through a clinic?",
    answer: "Yes. Walk-in patients are welcome at the lab in Sankhamul. Call first to check that we do your test and when we are open.",
  },
  {
    question: "My clinic sent my sample to you. Where do I get the result?",
    answer: "From your clinic. We return the result to the clinic that sent the sample, and your doctor can explain it to you there.",
  },
  {
    question: "Which tests do you do?",
    answer: "Call with the name of the test, or read it out from your doctor’s note, and we will tell you if we do it.",
  },
  {
    question: "How long does a result take?",
    answer: "It depends on the test. Ask when you call or when you give your sample.",
  },
  {
    question: "Can you tell me what my result means?",
    answer: "A report shows what was measured and the usual range. What it means for you is a question for your doctor, who knows your history.",
  },
];

export const clinicQuestions: Question[] = [
  {
    question: "Do we need our own lab equipment?",
    answer: "No. That is the point of working with us. You take the sample and we test it in our lab.",
  },
  {
    question: "Do our patients have to travel to Sankhamul?",
    answer: "No. They give the sample at your clinic. We collect it from you.",
  },
  {
    question: "Who gives the patient the result?",
    answer: "You do. The result comes back to your clinic, so the patient hears it from the doctor they already see.",
  },
  {
    question: "Do you collect from our area?",
    answer: "Call and tell us where your clinic is, and we will let you know.",
  },
];
