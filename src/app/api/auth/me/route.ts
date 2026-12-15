import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

/**
 * Lightweight session probe for the header. Kept separate from the root
 * layout so reading cookies there does not force every page dynamic.
 */
export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json(
    { user: user ? { name: user.name, email: user.email, role: user.role } : null },
    { headers: { "Cache-Control": "no-store" } }
  );
}
