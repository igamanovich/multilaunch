export default async function SiteDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main>
      <h1>Site: {id}</h1>
      <p>Settings, status and deployments of a single site.</p>
    </main>
  );
}
