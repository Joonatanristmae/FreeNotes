import type { Placement, PlacementStatus } from "@/data/types";

type PlacementSeed = {
  id: string;
  name: string;
  status: PlacementStatus;
  price?: number;
};

export function createPlacements(seeds: PlacementSeed[]): Placement[] {
  return seeds.map((seed) => ({
    ...seed,
    // Keep price visible for available + reserved; hide for sold.
    price: seed.status === "sold" ? undefined : seed.price,
  }));
}

type NotebookInventoryOptions = {
  coverPrices: {
    front: number;
    back: number;
    insideFront: number;
    insideBack: number;
  };
  pagePrice: number;
  pageCount?: number;
  /** Override status for specific placement ids (e.g. "page-3", "front-cover"). */
  statusOverrides?: Partial<Record<string, PlacementStatus>>;
  /** Override display names for specific placement ids. */
  nameOverrides?: Partial<Record<string, string>>;
  /** Override prices for specific placement ids (e.g. middle full pages). */
  priceOverrides?: Partial<Record<string, number>>;
};

/** Country rate card shared by the advertising price list and batch placements. */
export type CountryRateCard = {
  front: number;
  insideFront: number;
  pageFooter: number;
  middlePage: number;
  insideBack: number;
  back: number;
};

const DEFAULT_MIDDLE_PAGE_IDS = ["page-25", "page-26"] as const;

/** Covers + inside covers + numbered pages (default 48). */
export function createNotebookInventory({
  coverPrices,
  pagePrice,
  pageCount = 48,
  statusOverrides = {},
  nameOverrides = {},
  priceOverrides = {},
}: NotebookInventoryOptions): Placement[] {
  const statusFor = (id: string): PlacementStatus =>
    statusOverrides[id] ?? "available";
  const nameFor = (id: string, fallback: string) =>
    nameOverrides[id] ?? fallback;
  const priceFor = (id: string, fallback: number) =>
    priceOverrides[id] ?? fallback;

  const coversStart: PlacementSeed[] = [
    {
      id: "front-cover",
      name: nameFor("front-cover", "Front cover"),
      status: statusFor("front-cover"),
      price: priceFor("front-cover", coverPrices.front),
    },
    {
      id: "inside-front",
      name: nameFor("inside-front", "Inside front cover"),
      status: statusFor("inside-front"),
      price: priceFor("inside-front", coverPrices.insideFront),
    },
  ];

  const pages: PlacementSeed[] = Array.from({ length: pageCount }, (_, i) => {
    const n = i + 1;
    const id = `page-${n}`;
    return {
      id,
      name: nameFor(id, `Page ${n}`),
      status: statusFor(id),
      price: priceFor(id, pagePrice),
    };
  });

  const coversEnd: PlacementSeed[] = [
    {
      id: "inside-back",
      name: nameFor("inside-back", "Inside back cover"),
      status: statusFor("inside-back"),
      price: priceFor("inside-back", coverPrices.insideBack),
    },
    {
      id: "back-cover",
      name: nameFor("back-cover", "Back cover"),
      status: statusFor("back-cover"),
      price: priceFor("back-cover", coverPrices.back),
    },
  ];

  return createPlacements([...coversStart, ...pages, ...coversEnd]);
}

/** Build batch placements from the same rate card as the advertising price list. */
export function createPlacementsFromRateCard(
  rates: CountryRateCard,
  options: Omit<
    NotebookInventoryOptions,
    "coverPrices" | "pagePrice"
  > = {},
): Placement[] {
  const middlePageIds = DEFAULT_MIDDLE_PAGE_IDS;
  const middleNames = Object.fromEntries(
    middlePageIds.map((id) => [id, "Middle full page"]),
  );
  const middlePrices = Object.fromEntries(
    middlePageIds.map((id) => [id, rates.middlePage]),
  );

  return createNotebookInventory({
    coverPrices: {
      front: rates.front,
      back: rates.back,
      insideFront: rates.insideFront,
      insideBack: rates.insideBack,
    },
    pagePrice: rates.pageFooter,
    pageCount: options.pageCount ?? 48,
    statusOverrides: options.statusOverrides,
    nameOverrides: {
      ...middleNames,
      ...options.nameOverrides,
    },
    priceOverrides: {
      ...middlePrices,
      ...options.priceOverrides,
    },
  });
}

export function formatPrice(price?: number | null): string {
  if (price === undefined || price === null) return "—";
  return new Intl.NumberFormat("en-EU", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatCount(value: number | null): string {
  if (value === null) return "TBD";
  return value.toLocaleString("en-US");
}
