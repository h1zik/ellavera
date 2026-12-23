import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { ADMIN_PAGE_CACHE_TAG, LANDING_CACHE_TAG } from "@/lib/data";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const { id } = await context.params;
    await prisma.section.delete({
      where: { id },
    });
    revalidateTag(LANDING_CACHE_TAG);
    revalidateTag(ADMIN_PAGE_CACHE_TAG);
    revalidatePath("/");
    revalidatePath("/admin");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal menghapus section." }, { status: 400 });
  }
}
