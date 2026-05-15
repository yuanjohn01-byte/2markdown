import Link from "next/link";
import { copy } from "@/content/copy";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-normal text-slate-950"
        >
          {copy.global.siteName}
        </Link>
      </div>
    </header>
  );
}
