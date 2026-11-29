export default async function EditorPage({
  params,
}: {
  params: Promise<{ siteId: string }>;
}) {
  const { siteId } = await params;

  return (
    <main>
      <h1>Page editor: {siteId}</h1>
      <p>Drag-and-drop page builder with live preview.</p>
    </main>
  );
}
