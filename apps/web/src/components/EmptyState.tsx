export function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-md border border-dashed border-zinc-300 bg-white px-6 py-10 text-center text-sm text-zinc-500">
      {message}
    </div>
  )
}
