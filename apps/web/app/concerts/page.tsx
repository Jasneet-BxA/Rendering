/*
Assignment (Problem): This page was originally ISR (server-rendered with revalidate).
- Intentionally converted to CSR so you can revert it back to ISR.
- Your task: move data fetching back to the server and restore ISR.
What to do:
1) Remove 'use client' and React Query usage from this page.
2) Fetch data on the server via GET /api/concerts and set `export const revalidate`.
3) Ensure date formatting is stable and avoid hydration warnings.
4) Keep `ConcertGrid` rendering the list.
*/

import { ConcertGrid } from "@/components/concerts/ConcertGrid";

const revalidate = Number(process.env.NEXT_PUBLIC_ISR_REVALIDATE);

export default async function UpcomingShowsPage() {
  const throttleMs = Number(process.env.NEXT_PUBLIC_THROTTLE ?? 0);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${apiUrl}/api/concerts?throttle=${throttleMs}`,{
    next: {revalidate},
  });
  if(!res.ok){
    return (
      <main>Failed to load shows</main>
    )
  }
  const concerts = await res.json();
  return (
    <main className="container mx-auto px-4 py-6 space-y-4">
      <h1 className="text-2xl font-bold">Upcoming Shows</h1>
      <p>ISR Revalidate Time: {revalidate}</p>
      <ConcertGrid concerts={concerts ?? []} />
      </main>
  );
}
