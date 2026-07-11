import {
  extractGuestParam,
  normalizeGuestName,
} from "@/src/lib/guest-name";

type HomePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const query = await searchParams;
  const guestName = normalizeGuestName(extractGuestParam(query.to));

  return (
    <main>
      <section aria-label="Opening">
        <h1>Yushfi &amp; Winda</h1>
        <p>Yth.</p>
        <p>{guestName}</p>
      </section>
    </main>
  );
}
