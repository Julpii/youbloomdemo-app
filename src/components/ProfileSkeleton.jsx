// Loading placeholders for the detail page: one for the dark name block, one for the facts.

export function ProfileHeroSkeleton() {
  return (
    <>
      {/* The visible shapes are decorative; this heading is what assistive technology reads. */}
      <h1 className="sr-only">Loading profile…</h1>
      <div
        aria-hidden="true"
        className="mt-10 flex animate-pulse flex-col gap-6 sm:mt-14 sm:flex-row sm:items-center sm:gap-8"
      >
        <span className="size-20 shrink-0 rounded-inner bg-raised sm:size-28" />
        <div className="space-y-4">
          <span className="block h-12 w-72 max-w-full rounded-inner bg-raised sm:h-16 sm:w-[28rem]" />
          <span className="block h-5 w-32 rounded-inner bg-raised" />
        </div>
      </div>
    </>
  )
}

export function ProfileFactsSkeleton() {
  return (
    <div aria-hidden="true" className="@container animate-pulse space-y-4">
      {Array.from({ length: 7 }, (_, index) => (
        <div key={index} className="grid gap-2 @xs:grid-cols-[7.5rem_1fr] @xs:gap-4 @md:grid-cols-[10rem_1fr]">
          <span className="h-5 w-20 rounded-inner bg-paper-2" />
          <span className="h-5 w-full max-w-sm rounded-inner bg-paper-2" />
        </div>
      ))}
    </div>
  )
}
