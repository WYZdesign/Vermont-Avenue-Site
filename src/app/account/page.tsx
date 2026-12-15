import type { Metadata } from "next";
import Link from "next/link";
import { isAdmin, requireUser } from "@/lib/auth";
import { query } from "@/lib/db";
import type { Booking, Invoice } from "@/lib/types";

function money(cents: number): string {
  return "$" + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2 });
}
import { LogoutButton } from "@/components/LogoutButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Account",
  robots: { index: false, follow: false },
};

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ paid?: string }>;
}) {
  const { paid } = await searchParams;
  const user = await requireUser("/account");
  const bookings = await query<Booking>(
    "select * from bookings where lower(email) = lower($1) order by created_at desc",
    [user.email]
  );
  const invoices = await query<Invoice>(
    "select * from invoices where lower(client_email) = lower($1) order by created_at desc",
    [user.email]
  );

  return (
    <section className="section">
      <div className="wrap max-w-4xl">
        <span className="eyebrow">Account</span>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="h2">Hi, {user.name.split(" ")[0]}.</h1>
            <p className="mt-2 text-sm muted">
              {user.email} · {user.role}
            </p>
          </div>
          <div className="flex gap-2">
            {isAdmin(user) && (
              <Link href="/admin" className="btn">
                Open admin
              </Link>
            )}
            <LogoutButton />
          </div>
        </div>

        {paid === "1" && (
          <p className="mt-8 border border-[var(--color-forest)] bg-[var(--color-paper)] p-5 text-sm text-[rgba(11,11,11,0.8)]">
            <strong className="font-semibold text-forest">Payment submitted. Thank you.</strong>{" "}
            Vermont Avenue Records confirms your payment by email once it clears. Your bookings
            are below.
          </p>
        )}

        {invoices.length > 0 && (
          <>
            <h2 className="h3 mt-12">Your invoices</h2>
            <ul className="mt-4 divide-y divide-[var(--line)] border border-[var(--line)]">
              {invoices.map((invoice) => (
                <li key={invoice.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <p className="text-sm font-medium">
                      {invoice.number} · {money(invoice.amount_cents)}
                    </p>
                    <p className="text-xs muted">
                      {invoice.status}
                      {invoice.due_date ? " · due " + invoice.due_date : ""}
                      {invoice.deposit_cents > 0
                        ? " · deposit " + money(invoice.deposit_cents)
                        : ""}
                    </p>
                  </div>
                  {invoice.stripe_payment_link && invoice.status !== "paid" && invoice.status !== "void" && (
                    <a
                      href={invoice.stripe_payment_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn min-h-[44px]"
                    >
                      Pay
                    </a>
                  )}
                  {invoice.status === "paid" && (
                    <span className="border border-[var(--color-forest)] px-2 py-1 text-[0.6rem] uppercase tracking-[0.16em] text-[var(--color-forest)]">
                      Paid
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}

        <h2 className="h3 mt-12">Your bookings</h2>
        {bookings.length === 0 ? (
          <p className="mt-3 text-sm muted">
            No bookings yet.{" "}
            <Link href="/book" className="underline">
              Start one.
            </Link>
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-[var(--line)] border border-[var(--line)]">
            {bookings.map((booking) => (
              <li key={booking.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="text-sm font-medium">
                    {booking.event_type} · {booking.act}
                  </p>
                  <p className="text-xs muted">
                    {booking.event_date || "Date TBD"}
                    {booking.venue ? " · " + booking.venue : ""}
                  </p>
                </div>
                <span className="border border-[var(--color-forest)] px-2 py-1 text-[0.6rem] uppercase tracking-[0.16em] text-[var(--color-forest)]">
                  {booking.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
