/** General advice on giving a sample. Have the lab check it before launch. */
export const beforeYouCome = [
  { title: "Ask about fasting", text: "Some tests need several hours without food. Plain water is normally fine. We will tell you when you call." },
  { title: "Keep taking your medicines", text: "Do not stop a medicine for a test unless your doctor tells you to. Do tell us what you take." },
  { title: "Bring the doctor’s note", text: "It has the exact name of the test. Similar names can mean different tests." },
  { title: "Wear loose sleeves", text: "Blood is usually taken from the inside of the elbow." },
  { title: "Tell us if you have fainted before", text: "Say so before the sample is taken, and we will take it slowly with you." },
] as const;

export const tubeParts = [
  { top: "18%", title: "The cap", text: "Its colour tells the lab what is inside the tube and which tests it suits." },
  { top: "36%", title: "The label", text: "It ties the sample to you, from the needle to the report." },
  { top: "53%", title: "Serum", text: "The clear, straw-coloured part of blood. Many tests are run on this layer." },
  { top: "62%", title: "Gel", text: "It settles between the layers when the tube is spun, and keeps them apart." },
  { top: "76%", title: "Blood cells", text: "They are heavier, so spinning sends them to the bottom." },
] as const;
