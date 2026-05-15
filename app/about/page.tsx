import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legal } from "@/content/legal";

export const metadata: Metadata = legal.about.meta;

export default function AboutPage() {
  return <LegalPage page={legal.about} />;
}
