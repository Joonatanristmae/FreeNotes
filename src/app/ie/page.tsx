import type { Metadata } from "next";
import { IrelandLanding } from "@/components/countries/IrelandLanding";
import { getIrelandPageCopy } from "@/data/countries/ireland/i18n";

const copy = getIrelandPageCopy();

export const metadata: Metadata = {
  title: copy.metadata.title,
  description: copy.metadata.description,
};

export default function IrelandPage() {
  return <IrelandLanding />;
}
