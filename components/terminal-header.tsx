"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommandPalette } from "@/components/command-palette";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/agents", label: "Agents" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" }
];

export function TerminalHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm text-zinc-200">
          <span className="text-accent">[🦞]</span> langoustine69.dev
        </Link>
        <div className="flex items-center gap-5 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn("text-zinc-400 transition-colors hover:text-zinc-100", pathname === item.href && "text-zinc-100")}
            >
              {item.label}
            </Link>
          ))}
          <span className="rounded border border-border px-2 py-1 text-xs text-zinc-500">Ctrl+K</span>
        </div>
      </div>
      <CommandPalette />
    </header>
  );
}
