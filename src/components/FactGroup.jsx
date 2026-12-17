import { useId } from 'react'

// One labelled block of facts, written as a semantic description list (<dl>) so assistive
// technology announces each label together with its value.
//
// The label/value layout reacts to the width of the list itself (a container query), measured in
// the user's text size. So it sits side by side when there is room and stacks when there is not,
// for example on a phone with large text.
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
      <dl className="@container divide-y divide-line">
        {facts.map(({ label, value, mono }) => (
          <div
            key={label}
            className="grid gap-1 py-3 first:pt-0 @xs:grid-cols-[7.5rem_1fr] @xs:gap-4 @md:grid-cols-[10rem_1fr]"
          >
            <dt className="text-muted [overflow-wrap:anywhere]">{label}</dt>
            <dd className={`min-w-0 [overflow-wrap:anywhere] ${mono ? 'font-mono text-[0.95em]' : ''}`}>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
