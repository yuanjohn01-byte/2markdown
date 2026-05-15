import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legal } from "@/content/legal";

export const metadata: Metadata = legal.privacy.meta;

export default function PrivacyPage() {
  return <LegalPage page={legal.privacy} />;
}
