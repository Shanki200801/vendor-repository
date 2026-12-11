import { requireSession, pickVendor } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function PUT(req: Request) {
  const denied = await requireSession();
  if (denied) return denied;
  const data = await req.json();
  const { id } = data;
  // console.log(data, "api request made and inside body");

  const vendor = await prisma.vendor.update({
    where: {
      id: id,
    },
    data: pickVendor(data),
  });

  return new Response(JSON.stringify(vendor), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
