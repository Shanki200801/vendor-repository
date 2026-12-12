import { requireSession, pickVendor } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  const denied = await requireSession();
  if (denied) return denied;
  const vendors = await prisma.vendor.findMany();

  return new Response(JSON.stringify(vendors), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
