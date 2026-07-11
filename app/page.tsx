type HomePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  await searchParams;

  return (
    <main>
      <h1>Yushfi &amp; Winda</h1>
    </main>
  );
}
