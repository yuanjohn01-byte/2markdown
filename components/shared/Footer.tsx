import Link from "next/link";
import { copy } from "@/content/copy";
import { footer } from "@/content/legal";
import { PendingText } from "./PendingText";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="font-mono font-semibold text-slate-950">
            {copy.global.siteName}
          </div>
          <PendingText
            value={copy.global.footer.tagline}
            className="mt-2 block"
          />
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <nav className="flex flex-wrap gap-x-4 gap-y-2">
            {footer.links.map((link) => (
              <Link
                className="hover:text-slate-950"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <PendingText value={copy.global.footer.copyright} />
        </div>
      </div>
    </footer>
  );
}
