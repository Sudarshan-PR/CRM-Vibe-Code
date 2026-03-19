export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-black/15 p-10 text-center">
      <div className="text-base font-medium">{title}</div>
      {description ? <div className="mt-2 text-sm text-black/60">{description}</div> : null}
    </div>
  );
}
