import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legal } from "@/content/legal";

export const metadata: Metadata = legal.terms.meta;

export default function TermsPage() {
  return <LegalPage page={legal.terms} />;
}
