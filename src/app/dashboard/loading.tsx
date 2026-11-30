export default function DashboardLoading() {
  return (
    <section className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-10 sm:px-6" aria-label="Carregando dashboard">
      <div className="h-8 w-56 animate-pulse rounded bg-muted" />
      <div className="h-32 animate-pulse rounded-2xl bg-muted" />
      <div className="h-80 animate-pulse rounded-2xl bg-muted" />
    </section>
  );
}
