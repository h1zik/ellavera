import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from "@/lib/admin-session";

export async function isAdminRequest(): Promise<boolean> {
  try {
    return verifyAdminSessionToken((await cookies()).get(ADMIN_SESSION_COOKIE)?.value);
  } catch {
    return false;
  }
}

/**
 * Lapis kedua setelah middleware: panggil di awal setiap handler `/api/admin/*` (kecuali
 * login/logout), supaya API tetap terkunci walau middleware terlewati.
 * Mengembalikan respons 401 kalau belum login, atau `null` kalau boleh lanjut.
 */
export async function requireAdmin(): Promise<NextResponse | null> {
  return (await isAdminRequest())
    ? null
    : NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
