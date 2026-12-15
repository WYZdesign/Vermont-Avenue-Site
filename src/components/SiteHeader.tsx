"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/content";
import { Logo } from "./Logo";

type HeaderUser = { name: string; email: string; role: string } | null;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<HeaderUser>(null);
  const pathnameForAuth = usePathname();

  // Session probe (keeps the root layout static; refetched on navigation
  // so signing in or out updates the header without a hard reload).
  useEffect(() => {
    let alive = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { user: null }))
      .then((data) => {
        if (alive) setUser(data?.user ?? null);
      })
      .catch(() => {
        if (alive) setUser(null);
      });
    return () => {
      alive = false;
    };
  }, [pathnameForAuth]);
  const firstName = user?.name?.trim().split(/\s+/)[0] || "Account";
  const initial = firstName.charAt(0).toUpperCase();
  const isAdminRole =
    user?.role === "owner" || user?.role === "admin" || user?.role === "team";
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    menuRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="site-header">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={isActive(item.href) ? "page" : undefined}
              style={isActive(item.href) ? { color: "var(--color-forest)" } : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          {user ? (
            <>
              {isAdminRole && (
                <Link
                  href="/admin"
                  className="text-[0.66rem] uppercase tracking-[0.16em] underline decoration-transparent underline-offset-4 transition-colors hover:text-[var(--color-forest)] hover:decoration-current"
                >
                  Admin
                </Link>
              )}
              <Link
                href="/account"
                className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--line)] py-1 pl-1.5 pr-3 transition-colors hover:border-[var(--color-forest)]"
                aria-label={`Account: ${user.name}`}
              >
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--color-forest)] text-[0.8rem] font-semibold text-[var(--color-bone)]"
                >
                  {initial}
                </span>
                <span className="text-[0.66rem] font-medium uppercase tracking-[0.16em]">
                  {firstName}
                </span>
              </Link>
            </>
          ) : (
            <Link
              href="/login"
              className="text-[0.66rem] uppercase tracking-[0.16em] underline decoration-transparent underline-offset-4 transition-colors hover:text-[var(--color-forest)] hover:decoration-current"
            >
              Sign in
            </Link>
          )}
          <Link href="/book" className="btn">
            Book
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href={user ? "/account" : "/login"}
            className="flex h-11 w-11 items-center justify-center border border-[var(--line)]"
            aria-label={user ? `Account: ${user.name}` : "Sign in"}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="12" cy="8" r="3.6" />
              <path d="M4.5 20c1.4-3.2 4.2-4.8 7.5-4.8s6.1 1.6 7.5 4.8" />
            </svg>
          </Link>
        <button
          ref={buttonRef}
          type="button"
          className="flex h-11 w-11 items-center justify-center border border-[var(--line)]"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {open ? (
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.5" />
            ) : (
              <path d="M1 4h16M1 9h16M1 14h16" stroke="currentColor" strokeWidth="1.5" />
            )}
          </svg>
        </button>
        </div>
      </div>

      {open && (
        <div ref={menuRef} className="border-t border-[var(--line)] bg-bone lg:hidden">
          <nav className="wrap flex flex-col py-4" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-[var(--line-soft)] py-3 text-sm uppercase tracking-[0.16em]"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/book" onClick={() => setOpen(false)} className="btn mt-4">
              Book the band
            </Link>
            {user ? (
              <>
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="btn btn-ghost mt-3"
                >
                  Account · {firstName}
                </Link>
                {isAdminRole && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="btn btn-ghost mt-3"
                  >
                    Admin panel
                  </Link>
                )}
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="btn btn-ghost mt-3"
              >
                Sign in
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
