"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/learn", label: "Öğren" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="w-full border-b border-sand-dark bg-cream">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <span className="font-serif text-2xl text-charcoal tracking-tight leading-none">
            Sigue
          </span>
          <span className="font-sans text-xs font-medium uppercase tracking-widest text-terracotta leading-none mt-0.5">
            Learn
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={[
                  "font-sans text-sm px-4 py-2 rounded transition-colors duration-150",
                  active
                    ? "text-charcoal font-medium bg-sand"
                    : "text-charcoal-muted hover:text-charcoal hover:bg-sand",
                ].join(" ")}
              >
                {label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <UserButton
            appearance={{
              elements: {
                avatarBox: "w-8 h-8 rounded-full",
                userButtonPopoverCard: {
                  backgroundColor: "#FAFAF7",
                  border: "1px solid #E8E3D8",
                  borderRadius: "4px",
                  boxShadow: "0 2px 24px rgba(26,26,26,0.08)",
                },
                userButtonPopoverActionButton: {
                  fontFamily: "'Montserrat', system-ui, sans-serif",
                  fontSize: "13px",
                  color: "#1A1A1A",
                  "&:hover": { backgroundColor: "#F4F1EA" },
                },
                userButtonPopoverActionButtonText: {
                  color: "#1A1A1A",
                },
              },
            }}
          />
        </div>
      </div>
    </nav>
  );
}
