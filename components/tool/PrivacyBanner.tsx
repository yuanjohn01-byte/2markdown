"use client";

import { ShieldCheck, ShieldAlert } from "lucide-react";
import { copy } from "@/content/copy";

type PrivacyBannerProps = {
  tier: "tier1" | "tier2";
};

export function PrivacyBanner({ tier }: PrivacyBannerProps) {
  const Icon = tier === "tier1" ? ShieldCheck : ShieldAlert;

  return (
    <div className="border-t border-slate-200 bg-slate-50 px-4 py-3">
      <div className="flex items-start gap-3 text-sm text-slate-700">
        <Icon className="mt-0.5 size-4 text-emerald-700" aria-hidden="true" />
        <p>
          {tier === "tier1"
            ? copy.pdfToMarkdown.privacyBanner.tier1Message
            : copy.pdfToMarkdown.privacyBanner.tier2Message}
        </p>
      </div>
    </div>
  );
}
