/*
Assignment (Problem): This page was originally SSG.
- Intentionally converted to CSR so you can revert it back to SSG.
What to do:
1) Remove 'use client' and `useQuery` to fetch on the server.
2) Restore `revalidate = false` and remove `generateStaticParams` CSR changes.
3) Fetch GET /api/artists/{id} and ignore concerts in the render.
*/

import { client } from "@/lib/client";
import { ArtistBio } from "@/components/artists/ArtistBio";
import { SocialLinks } from "@/components/artists/SocialLinks";
import { notFound } from "next/navigation";
export const revalidate = false;

type Props = {
  params: Promise<{
    id: string;
  }>;
};
export default async function ArtistPage({ params }: Props) {
  const id = (await params).id


  const { data } = await client.GET("/api/artists/{id}", {
    params: {
      path: { id: +id },
      query: { throttle: Number(process.env.NEXT_PUBLIC_THROTTLE ?? 0) },
    },
  });

  if (!data) {
    notFound();
  }
  const artistWithoutConcerts = { ...data, concerts: [] };

  return (
    <main className="container mx-auto px-4 py-6 space-y-4">
      <ArtistBio artist={artistWithoutConcerts} />
      <SocialLinks artist={artistWithoutConcerts} />
    </main>
  );
}

