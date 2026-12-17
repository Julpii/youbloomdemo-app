import { useId } from 'react'

// One labelled block of facts, written as a semantic description list (<dl>) so assistive
// technology announces each label together with its value.
export default function FactGroup({ title, facts }) {
  const headingId = useId()

  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid-cols-[14rem_1fr] md:gap-12"
    >
      <h2 id={headingId} className="display text-3xl uppercase">
        {title}
      </h2>
      <dl className="divide-y divide-line">
        {facts.map(({ label, value, mono }) => (
          <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3 first:pt-0 sm:grid-cols-[10rem_1fr]">
            <dt className="text-muted">{label}</dt>
            <dd className={`min-w-0 [overflow-wrap:anywhere] ${mono ? 'font-mono text-[0.95em]' : ''}`}>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
