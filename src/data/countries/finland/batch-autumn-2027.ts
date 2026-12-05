import type { NotebookBatch } from "@/data/types";
import { createPlacementsFromRateCard } from "@/data/countries/_shared";
import { finlandRates } from "./rates";

export const autumn2027: NotebookBatch = {
  id: "fi-autumn-2027",
  name: "Batch 1 — Helsinki",
  city: "Helsinki",
  notebookCount: 10000,
  printDeadline: "2027-06-01",
  printDeadlineLabel: "1 June 2027",
  designDeadlineLabel: "1 June 2027",
  distributionStartLabel: "September 2027",
  distributionLabel: "universities in Helsinki",
  targetDescription: "Universities in Helsinki",
  bookingStatus: "booking-open",
  previewImages: {
    cover: "/images/ad-front-cover.webp",
    open: "/uuemad%20vihkud%20avatud.png",
  },
  mediaKit: {
    previewImage: "/images/ad-insert.webp",
    pdfUrl: "/media-kits/finland-autumn-2027.pdf",
  },
  placements: createPlacementsFromRateCard(finlandRates),
};
