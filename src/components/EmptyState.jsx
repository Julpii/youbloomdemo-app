// "Nothing to show" message, with an optional action (for example, clearing the search).
export default function EmptyState({ title, description, action }) {
  return (
    <div className="border-y border-line py-12">
      <h2 className="display text-4xl uppercase">{title}</h2>
      <p className="mt-3 max-w-[52ch] text-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
