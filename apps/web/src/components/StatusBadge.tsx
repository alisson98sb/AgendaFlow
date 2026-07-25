export function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        active ? 'bg-emerald-100 text-emerald-700' : 'bg-zinc-200 text-zinc-700'
      }`}
    >
      {active ? 'Ativo' : 'Inativo'}
    </span>
  )
}
