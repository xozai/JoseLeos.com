"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, LayoutDashboard, LogOut, LogIn } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { signOut } from "next-auth/react";
import SearchOverlay from "@/components/ui/SearchOverlay";

const NAV_LINKS = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Recommendations", href: "/recommendations" },
  { label: "Newsletter", href: "/newsletter" },
  { label: "About", href: "/about" },
];

interface NavClientProps {
  session: {
    user?: { name?: string | null; email?: string | null; isOwner?: boolean };
  } | null;
}

export default function NavClient({ session }: NavClientProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const initial = session?.user?.name?.[0] ?? session?.user?.email?.[0] ?? "?";

  return (
    <header className="sticky top-0 z-50 bg-[--background]/70 backdrop-blur-xl border-b border-[--border]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-black tracking-tighter text-[--foreground]"
        >
          Jose Leos
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "text-sm font-bold tracking-tight transition-colors duration-200",
                pathname.startsWith(href)
                  ? "text-[--foreground] border-b-2 border-[--foreground] pb-0.5"
                  : "text-[--foreground-muted] hover:text-[--foreground]"
              )}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/booking"
            className="text-sm font-bold tracking-tight text-[--foreground-muted] hover:text-[--foreground] transition-colors duration-200"
          >
            Book a Meeting
          </Link>
          <Link
            href="/contact"
            className="ml-2 text-sm font-bold px-5 py-2 rounded-[--radius-md] bg-[--primary] text-[--primary-foreground] hover:opacity-80 active:scale-[0.98] transition-all"
          >
            Contact
          </Link>
          <ThemeToggle />

          {/* Auth controls */}
          {session?.user ? (
            <div className="flex items-center gap-2 ml-1">
              {session.user.isOwner && (
                <Link
                  href="/dashboard"
                  className="w-8 h-8 flex items-center justify-center rounded-[--radius-md] hover:bg-[--background-secondary] text-[--foreground-muted] hover:text-[--foreground] transition-colors"
                  title="Dashboard"
                >
                  <LayoutDashboard size={16} />
                </Link>
              )}
              <div className="flex items-center gap-1.5">
                <Link
                  href="/account"
                  className="w-7 h-7 rounded-full bg-[--primary] text-[--primary-foreground] flex items-center justify-center text-xs font-bold uppercase hover:opacity-80 transition-opacity"
                  title={session.user.email ?? "My Account"}
                >
                  {initial}
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="w-8 h-8 flex items-center justify-center rounded-[--radius-md] hover:bg-[--background-secondary] text-[--foreground-muted] hover:text-[--foreground] transition-colors"
                  title="Sign out"
                >
                  <LogOut size={16} />
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-1.5 text-sm font-bold text-[--foreground-muted] hover:text-[--foreground] transition-colors ml-1"
            >
              <LogIn size={15} />
              Sign in
            </Link>
          )}
        </nav>

        {/* Search + mobile controls. SearchOverlay mounts once, outside the
            desktop-only nav, so the trigger and the Cmd/Ctrl+K shortcut work
            at every breakpoint (issue #26). */}
        <div className="flex items-center gap-2">
          <SearchOverlay />
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="w-9 h-9 flex items-center justify-center rounded-[--radius-md] hover:bg-[--background-secondary] text-[--foreground]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="md:hidden border-t border-[--border] bg-[--background] px-4 pb-4 pt-2 space-y-1"
          >
            {[...NAV_LINKS, { label: "Contact", href: "/contact" }].map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-[--radius-md] text-sm font-bold transition-colors",
                  pathname.startsWith(href)
                    ? "bg-[--background-secondary] text-[--foreground]"
                    : "text-[--foreground-muted] hover:bg-[--background-secondary] hover:text-[--foreground]"
                )}
              >
                {label}
              </Link>
            ))}

            {session?.user ? (
              <>
                {session.user.isOwner && (
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-[--radius-md] text-sm font-bold text-[--foreground-muted] hover:bg-[--background-secondary] hover:text-[--foreground] transition-colors"
                  >
                    <LayoutDashboard size={15} />
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex items-center gap-2 w-full px-3 py-2 rounded-[--radius-md] text-sm font-bold text-[--foreground-muted] hover:bg-[--background-secondary] hover:text-[--foreground] transition-colors"
                >
                  <LogOut size={15} />
                  Sign out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-[--radius-md] text-sm font-bold text-[--foreground-muted] hover:bg-[--background-secondary] hover:text-[--foreground] transition-colors"
              >
                <LogIn size={15} />
                Sign in
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
