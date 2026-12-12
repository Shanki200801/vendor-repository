import { requireSession, pickVendor } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  const denied = await requireSession();
  if (denied) return denied;
  //make prisma query to get total count of vendors
  const vendors = await prisma.vendor.count();
  const response = { vendor_count: vendors };

  return new Response(JSON.stringify(response), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
