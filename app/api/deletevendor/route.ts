import { requireSession, pickVendor } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function DELETE(req: Request) {
  const denied = await requireSession();
  if (denied) return denied;
  const data = await req.json();
  const { id } = data;

  await prisma.vendor.delete({
    where: {
      id: id,
    },
  });

  return new Response(JSON.stringify({ message: "delete success" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
