import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legal } from "@/content/legal";

export const metadata: Metadata = legal.contact.meta;

export default function ContactPage() {
  return <LegalPage page={legal.contact} />;
}
