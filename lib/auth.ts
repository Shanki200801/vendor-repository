import { PrismaAdapter } from "@next-auth/prisma-adapter";
import type { Prisma } from "@prisma/client";
import { getServerSession, type NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import prisma from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
  ],
  callbacks: {
    // Optional allow-list: ALLOWED_EMAILS=a@x.com,b@y.com (unset = any Google account may sign in).
    async signIn({ user }) {
      const allowed = (process.env.ALLOWED_EMAILS || "")
        .split(",")
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean);
      return allowed.length === 0 || (!!user.email && allowed.includes(user.email.toLowerCase()));
    },
  },
};

/** Returns a 401 Response when there is no signed-in session, otherwise null. */
export async function requireSession(): Promise<Response | null> {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return new Response(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  return null;
}

export const VENDOR_FIELDS = [
  "vendor_name",
  "vendor_address1",
  "vendor_address2",
  "bank_account_number",
  "bank_name",
  "country",
  "city",
  "zip_code",
] as const;

/** Whitelist vendor fields (prevents mass-assignment of id/other columns). */
export function pickVendor(data: Record<string, unknown>): Prisma.VendorCreateInput {
  return Object.fromEntries(
    VENDOR_FIELDS.filter((k) => k in data).map((k) => [k, data[k]]),
  ) as unknown as Prisma.VendorCreateInput;
}
