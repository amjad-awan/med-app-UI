export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <div className="flex flex-col gap-6">{children}</div>
    </main>
  );
}
