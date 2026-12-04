"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LogoMark } from "@/components/ui/LogoMark";
import { BackendStatusBadge } from "@/components/ui/BackendStatusBadge";
import { PRIMARY_NAV_ITEMS, SECONDARY_NAV_ITEMS } from "@/lib/navigation";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#101010]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-lg py-1 pr-2 transition-opacity hover:opacity-95"
        >
          <LogoMark className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.12em] text-white sm:text-base">
              IMAGE <span className="text-[#45F5C0]">LAB</span>
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6E80] sm:block">
              Vision Studio
            </span>
          </div>
        </Link>

        {/* Desktop Primary Nav */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 lg:flex"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-3 py-2 text-xs font-medium tracking-wide transition-colors xl:text-sm ${
                  active
                    ? "bg-[#6819F5]/20 text-white"
                    : "text-[#A1A1B2] hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-[#6819F5] to-[#45F5C0]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Utilities */}
        <div className="flex items-center gap-2.5">
          <div className="hidden md:flex items-center gap-1 border-r border-white/10 pr-2.5">
            {SECONDARY_NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "text-[#45F5C0]"
                      : "text-[#A1A1B2] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden sm:block">
            <BackendStatusBadge />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#15151A] text-white transition-colors hover:border-[#6819F5] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-white/8 bg-[#121217]/98 px-4 py-4 backdrop-blur-xl lg:hidden"
        >
          <div className="mb-3 flex items-center justify-between sm:hidden">
            <span className="font-mono text-xs uppercase tracking-wider text-[#6E6E80]">
              Backend Status
            </span>
            <BackendStatusBadge />
          </div>

          <nav aria-label="Navigasi mobile" className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {[...PRIMARY_NAV_ITEMS, ...SECONDARY_NAV_ITEMS].map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "border-[#6819F5]/60 bg-[#6819F5]/15 text-white"
                      : "border-transparent bg-white/[0.02] text-[#A1A1B2] hover:border-white/10 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#45F5C0]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
