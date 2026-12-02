import type { MetadataRoute } from "next";
import { and, isNotNull } from "drizzle-orm";
import { profile } from "@/db/schema";
import db from "@/lib/db";
import { profileHasContent, profileIsClaimed } from "@/lib/claimed-profiles";

const baseUrl = "https://www.rize.so";

// Read the profile list per request, not at build time.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Claimed profiles with something on them. Seeded, unclaimed profiles are
  // private (see claimed-profiles.ts) and must never be listed here.
  const profiles = await db
    .select({ username: profile.username, updatedAt: profile.updatedAt })
    .from(profile)
    .where(and(isNotNull(profile.username), profileIsClaimed(), profileHasContent()));

  return [
    { url: baseUrl },
    { url: `${baseUrl}/explore` },
    { url: `${baseUrl}/privacy` },
    { url: `${baseUrl}/terms` },
    ...profiles.map((p) => ({
      url: `${baseUrl}/${p.username}`,
      lastModified: p.updatedAt ?? undefined,
    })),
  ];
}
