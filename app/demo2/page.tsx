import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import DemoPage from "./pagee";

export const dynamic = "force-dynamic";

const Page = async () => {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/");
  }
  // Query directly: the API routes require the user's session cookie, which a
  // server-side fetch to our own URL would not forward.
  const vendors = await prisma.vendor.findMany();
  const initialData = JSON.parse(JSON.stringify(vendors));

  return <DemoPage initialdata={initialData} />;
};

export default Page;
