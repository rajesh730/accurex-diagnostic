import type { StaticImageData } from "next/image";
import clinic from "@/assets/journey-clinic.webp";
import collected from "@/assets/journey-collected.webp";
import returned from "@/assets/journey-returned.webp";
import tested from "@/assets/journey-tested.webp";

export type RouteStep = { title: string; text: string; image: StaticImageData; alt: string };

/** One sample, the tube with the copper cap, followed through four places. */
export const sampleRoute: RouteStep[] = [
  {
    title: "Taken at your clinic",
    text: "The patient gives the sample at the polyclinic they already visit. The request form says which test the doctor needs.",
    image: clinic,
    alt: "A blood sample tube with a copper cap lying on a test request form, next to a pen.",
  },
  {
    title: "Collected by us",
    text: "We pick it up from the clinic together with the other samples and bring them to Sankhamul.",
    image: collected,
    alt: "The copper-capped tube among other samples in an indigo carrier box with the Accurex Diagnostic logo.",
  },
  {
    title: "Tested in our lab",
    text: "The sample runs on advanced equipment that many clinics do not keep in-house.",
    image: tested,
    alt: "The copper-capped tube under the needle of a round testing machine loaded with samples.",
  },
  {
    title: "Back with your doctor",
    text: "The result returns to the clinic that sent the sample, where the doctor goes through it with the patient.",
    image: returned,
    alt: "An example lab report on a clipboard, with the copper-capped tube standing beside it.",
  },
];
