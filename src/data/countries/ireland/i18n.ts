import type { CountryInventory, NotebookBatch, Placement } from "@/data/types";
import { irelandInventory } from "./index";

export type IrelandPageCopy = {
  metadata: { title: string; description: string };
  hero: {
    headlineBefore: string;
    headlineAccent1: string;
    headlineMiddle: string;
    headlineAccent2: string;
    imageAlt: string;
    primaryCta: string;
    secondaryCta: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    imageSrc: string;
    imageAlt: string;
    steps: Array<{ id: string; step: string; title: string; description: string }>;
  };
  benefits: {
    title: string;
    items: Array<{ id: string; title: string; description: string }>;
  };
  distribution: {
    title: string;
    subtitle: string;
    placeholderNote: string;
    columns: {
      school: string;
      city: string;
      students: string;
    };
    placeholderTag: string;
  };
  prices: {
    title: string;
    subtitle: string;
    placeholderNote: string;
    sizePrefix: string;
    moreInfoAria: string;
  };
  batches: {
    title: string;
    subtitle: string;
    notebooksLabel: string;
    distribution: string;
    designDeadline: string;
    distributionStart: string;
    availableOf: (available: number, total: number) => string;
    availabilityHeading: string;
    bookingStatus: {
      "booking-open": string;
      "coming-soon": string;
      closed: string;
    };
    placementStatus: {
      available: string;
      reserved: string;
      sold: string;
    };
  };
  partners: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    photoPlaceholder: string;
  };
  reserveEmail: {
    subject: (country: string, batch: string, placement?: string) => string;
    body: (country: string, batch: string, placement?: string) => string;
  };
  priceItems: Record<
    string,
    { name: string; description: string; priceSuffix?: string; size?: string }
  >;
  batchOverlays: Record<
    string,
    {
      name: string;
      city: string;
      distributionLabel: string;
      targetDescription: string;
      designDeadlineLabel: string;
      distributionStartLabel: string;
      placementNames: Record<string, string>;
    }
  >;
  countryDisplayName: string;
};

export const irelandPageCopy: IrelandPageCopy = {
  metadata: {
    title: "FreeNotes Ireland — Advertising",
    description:
      "Free notebooks for Irish students, funded by advertising. View distribution, prices, and upcoming batches.",
  },
  hero: {
    headlineBefore: "We give away ",
    headlineAccent1: "free notebooks",
    headlineMiddle: " to students with ",
    headlineAccent2: "your advertising",
    imageAlt: "Open FreeNotes notebooks with advertising",
    primaryCta: "View upcoming batches",
    secondaryCta: "Contact us",
  },
  howItWorks: {
    eyebrow: "Process",
    title: "How it works",
    imageSrc: "/free-notebooks.png",
    imageAlt: "Stack of FreeNotes notebooks with a FREE NOTEBOOKS sign",
    steps: [
      {
        id: "advertise",
        step: "01",
        title: "Companies advertise",
        description: "Brands choose advertising space on our notebooks.",
      },
      {
        id: "distribute",
        step: "02",
        title: "We create and distribute notebooks",
        description:
          "We produce notebooks and deliver them to school buildings, where students can take them for free.",
      },
      {
        id: "use",
        step: "03",
        title: "Students use them daily",
        description: "Your brand stays visible throughout the school year.",
      },
    ],
  },
  benefits: {
    title: "Why FreeNotes",
    items: [
      {
        id: "exposure",
        title: "Long repeated exposure",
        description: "Students use notebooks every day for months.",
      },
      {
        id: "targeted",
        title: "Targeted audience",
        description: "Reach college students directly.",
      },
      {
        id: "regional",
        title: "Choose your region/city",
        description:
          "Target the cities or regions that matter to you — notebooks go exactly where you want them.",
      },
      {
        id: "flexible",
        title: "Flexible scale and budget",
        description:
          "From a few pages in a small run for around €20 to many pages across thousands of notebooks — we have something for every budget.",
      },
    ],
  },
  distribution: {
    title: "How and where we distribute",
    subtitle:
      "We deliver FreeNotes notebooks directly to school buildings in Ireland, where students can take them for free.",
    placeholderNote:
      "School list below is placeholder data — replace in country data when confirmed.",
    columns: {
      school: "School",
      city: "City",
      students: "Students",
    },
    placeholderTag: "placeholder",
  },
  prices: {
    title: "General pricelist",
    subtitle:
      "Advertising funds the production and free distribution of notebooks in Ireland.",
    placeholderNote:
      "Prices marked as placeholder are illustrative — replace with confirmed rates in country data.",
    sizePrefix: "Size:",
    moreInfoAria: "More info about",
  },
  batches: {
    title: "Upcoming batches",
    subtitle:
      "Each batch shows how many notebooks will print, when advertising must be booked, and where they distribute. Expand a batch to see cover and page availability.",
    notebooksLabel: "notebooks",
    distribution: "Distribution",
    designDeadline: "Design deadline",
    distributionStart: "Distribution start date",
    availableOf: (available, total) =>
      `${available} of ${total} placements available`,
    availabilityHeading: "Advertising availability",
    bookingStatus: {
      "booking-open": "Booking open",
      "coming-soon": "Coming soon",
      closed: "Closed",
    },
    placementStatus: {
      available: "Available",
      reserved: "Reserved",
      sold: "Sold",
    },
  },
  partners: {
    title: "Previous partners",
    subtitle:
      "Over the past 2 years we have distributed 30,000 notebooks to high school students in Estonia. Now we want to bring this to Irish university students as well.",
  },
  contact: {
    title: "Contact us",
    subtitle:
      "Talk to the FreeNotes team in Ireland about placements, batches, and reservations.",
    photoPlaceholder: "Photo",
  },
  reserveEmail: {
    subject: (country, batch, placement) =>
      `Reserve advertising — ${country} / ${batch}${placement ? ` / ${placement}` : ""}`,
    body: (country, batch, placement) =>
      [
        `Hi FreeNotes,`,
        ``,
        `I'd like to reserve advertising space:`,
        `Country: ${country}`,
        `Batch: ${batch}`,
        placement ? `Placement: ${placement}` : null,
        ``,
        `Looking forward to hearing from you.`,
      ]
        .filter(Boolean)
        .join("\n"),
  },
  priceItems: {
    esikaas: {
      name: "Front cover",
      description: "Highest visibility",
      priceSuffix: "+VAT / 10,000 notebooks",
      size: "A4 (210 × 297 mm)",
    },
    valemileht: {
      name: "Inside front cover",
      description: "",
      priceSuffix: "+VAT / 10,000 notebooks",
      size: "A4 half page (210 × 297 mm)",
    },
    tavaleht: {
      name: "Standard page footer",
      description:
        "The bottom strip on a standard page. (46 per notebook in total)",
      priceSuffix: "+VAT / 1 page in 10,000 notebooks",
      size: "A4 strip (210 × 40 mm)",
    },
    vaheleht: {
      name: "Middle full page",
      description:
        "Full A4 page in the middle of the notebook. (2 per notebook in total)",
      priceSuffix: "+VAT / 10,000 notebooks",
      size: "A4 (210 × 297 mm)",
    },
    "tagakaane-sisekylg": {
      name: "Inside back cover",
      description: "",
      priceSuffix: "+VAT / 10,000 notebooks",
      size: "A4 (210 × 297 mm)",
    },
    tagakaas: {
      name: "Back cover",
      description: "",
      priceSuffix: "+VAT / 10,000 notebooks",
      size: "A4 (210 × 297 mm)",
    },
  },
  batchOverlays: {
    "ie-autumn-2027": {
      name: "Batch 1 — Dublin",
      city: "Dublin",
      distributionLabel: "universities in Dublin",
      targetDescription: "Universities in Dublin",
      designDeadlineLabel: "1 June 2027",
      distributionStartLabel: "September 2027",
      placementNames: {
        "page-25": "Middle full page",
        "page-26": "Middle full page",
      },
    },
  },
  countryDisplayName: "Ireland",
};

function localizePlacements(
  placements: Placement[],
  nameMap: Record<string, string>,
): Placement[] {
  return placements.map((placement) => {
    if (nameMap[placement.id]) {
      return { ...placement, name: nameMap[placement.id] };
    }
    return placement;
  });
}

function localizeBatch(
  batch: NotebookBatch,
  copy: IrelandPageCopy,
): NotebookBatch {
  const overlay = copy.batchOverlays[batch.id];
  if (!overlay) return batch;
  return {
    ...batch,
    name: overlay.name,
    city: overlay.city,
    distributionLabel: overlay.distributionLabel,
    targetDescription: overlay.targetDescription,
    printDeadlineLabel: overlay.designDeadlineLabel,
    designDeadlineLabel: overlay.designDeadlineLabel,
    distributionStartLabel: overlay.distributionStartLabel,
    placements: localizePlacements(batch.placements, overlay.placementNames),
  };
}

export function getIrelandPageCopy(): IrelandPageCopy {
  return irelandPageCopy;
}

export function getLocalizedIrelandInventory(): CountryInventory {
  const copy = getIrelandPageCopy();
  return {
    ...irelandInventory,
    name: copy.countryDisplayName,
    hero: {
      ...irelandInventory.hero,
      title: irelandInventory.hero.title,
      subtitle: copy.metadata.description,
    },
    advertisingPrices: irelandInventory.advertisingPrices.map((item) => {
      const overlay = copy.priceItems[item.id];
      if (!overlay) return item;
      return {
        ...item,
        name: overlay.name,
        description: overlay.description,
        priceSuffix: overlay.priceSuffix ?? item.priceSuffix,
        size: overlay.size ?? item.size,
      };
    }),
    batches: irelandInventory.batches.map((batch) =>
      localizeBatch(batch, copy),
    ),
    teamContacts: irelandInventory.teamContacts ?? [],
  };
}
