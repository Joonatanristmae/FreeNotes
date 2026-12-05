import type { CountryInventory } from "@/data/types";
import { autumn2027 } from "./batch-autumn-2027";
import { lithuaniaRates } from "./rates";

/**
 * Lithuania country advertising page data.
 *
 * Edit this file (and the batch-*.ts files next to it) to update:
 * - hero copy
 * - distribution schools/cities
 * - advertising rate card
 * - upcoming batches + placement availability
 * - previousPartners (leave [] until there are Lithuanian clients)
 * - teamContacts (names + photos for the contact section)
 *
 * Rows marked isPlaceholder: true are mock data — replace before launch.
 */
export const lithuaniaInventory: CountryInventory = {
  slug: "lithuania",
  name: "Lithuania",
  flag: "🇱🇹",
  hero: {
    title: "FreeNotes Lithuania",
    subtitle:
      "Free notebooks for Lithuanian students, funded by advertising.",
    image: "/uuemad%20vihkud%20avatud.png",
  },
  distributionLocations: [
    {
      id: "lik",
      schoolName: "Lietuvos inžinerijos kolegija",
      city: "Kaunas",
      studentCount: 1575,
      notebookCount: null,
    },
    {
      id: "vda-kaunas",
      schoolName: "Vilniaus dailės akademijos Kauno fakultetas",
      city: "Kaunas",
      studentCount: 366,
      notebookCount: null,
    },
  ],
  advertisingPrices: [
    {
      id: "esikaas",
      name: "Front cover",
      description: "Highest visibility",
      size: "A4 (210 × 297 mm)",
      image: "/hinnakiri2/esikaas.png",
      imageRotation: 0,
      imageAlignTop: true,
      price: lithuaniaRates.front,
      priceSuffix: "+VAT / 10,000 notebooks",
      isPlaceholder: true,
    },
    {
      id: "valemileht",
      name: "Inside front cover",
      description: "",
      size: "A4 (210 × 297 mm)",
      image: "/hinnakiri2/valemileht.png",
      imageRotation: 0,
      price: lithuaniaRates.insideFront,
      priceSuffix: "+VAT / 10,000 notebooks",
      isPlaceholder: true,
    },
    {
      id: "tavaleht",
      name: "Standard Page Footer",
      description:
        "The bottom strip on a standard page. (46 per notebook in total)",
      size: "A4 strip (210 × 40 mm)",
      image: "/hinnakiri2/tavaleht.png",
      imageRotation: 0,
      imageAlignTop: true,
      price: lithuaniaRates.pageFooter,
      priceSuffix: "+VAT / 1 page in 10,000 notebooks",
      isPlaceholder: true,
    },
    {
      id: "vaheleht",
      name: "Middle full page",
      description:
        "Full A4 page in the middle of the notebook. (2 per notebook in total)",
      size: "A4 (210 × 297 mm)",
      image: "/hinnakiri2/vaheleht.png",
      imagePosition: "left",
      price: lithuaniaRates.middlePage,
      priceSuffix: "+VAT / 10,000 notebooks",
      isPlaceholder: true,
    },
    {
      id: "tagakaane-sisekylg",
      name: "Inside back cover",
      description: "",
      size: "A4 (210 × 297 mm)",
      image: "/hinnakiri2/tagakaane sisekülg.png",
      imagePosition: "left",
      price: lithuaniaRates.insideBack,
      priceSuffix: "+VAT / 10,000 notebooks",
      isPlaceholder: true,
    },
    {
      id: "tagakaas",
      name: "Back cover",
      description: "",
      size: "A4 (210 × 297 mm)",
      image: "/hinnakiri2/tagakaas.png",
      imageRotation: 0,
      price: lithuaniaRates.back,
      priceSuffix: "+VAT / 10,000 notebooks",
      isPlaceholder: true,
    },
  ],
  batches: [autumn2027],
  // No Lithuanian clients yet — section stays hidden until you add entries.
  previousPartners: [],
  teamContacts: [
    {
      id: "kazimieras",
      name: "Kazimieras Jasaitis",
      photo: "/kazimieras.jpg",
    },
    {
      id: "joonatan",
      name: "Joonatan Ristmäe",
      photo: "/meie fotod/joonatan.jpg",
    },
  ],
};
