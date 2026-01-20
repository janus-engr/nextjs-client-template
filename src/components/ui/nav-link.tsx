"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  label: string;
};

export function NavLink({ href, label }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "rounded-full px-3 py-2 text-sm font-medium transition",
        isActive
          ? "bg-brand-600 text-white"
          : "text-slate-600 hover:bg-surface-muted hover:text-foreground"
      )}
    >
      {label}
    </Link>
  );
}
