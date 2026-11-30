"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusCircle, Clock, Target, User } from "lucide-react";

const items = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/tambah", label: "Tambah", icon: PlusCircle },
  { href: "/riwayat", label: "Riwayat", icon: Clock },
  { href: "/target", label: "Target", icon: Target },
  { href: "/profil", label: "Profil", icon: User },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed inset-x-0 bottom-0 z-10 flex border-t border-line bg-nav
                 md:inset-y-0 md:left-0 md:right-auto md:w-20 md:flex-col md:border-r md:border-t-0 md:pt-6
                 lg:w-56 lg:px-3"
    >
      <p className="hidden px-3 pb-6 text-xl font-bold text-accent-text lg:block">NutriTrack</p>

      {items.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 text-xs
                        md:flex-none md:min-h-[44px] md:py-3 lg:flex-row lg:justify-start lg:gap-3 lg:rounded-lg lg:px-3 lg:text-sm
                        ${active ? "font-semibold text-accent-text lg:bg-accent-soft" : "text-muted hover:text-accent-text"}`}
          >
            <Icon size={22} aria-hidden="true" />
            <span className="md:sr-only lg:not-sr-only">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}