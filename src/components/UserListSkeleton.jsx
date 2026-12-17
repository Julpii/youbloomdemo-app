// Placeholder rows with the same shape as real rows, so nothing jumps when the data arrives.
export default function UserListSkeleton({ rows = 6 }) {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">Loading profiles…</span>
      <ul aria-hidden="true" className="-mx-3 divide-y divide-line border-y border-line">
        {Array.from({ length: rows }, (_, index) => (
          <li key={index} className="flex animate-pulse items-center gap-4 px-3 py-5 sm:gap-6">
            <span className="size-12 shrink-0 rounded-inner bg-paper-2" />
            <span className="flex-1 space-y-2.5">
              <span className="block h-5 w-48 max-w-3/4 rounded-inner bg-paper-2" />
              <span className="block h-4 w-32 max-w-1/2 rounded-inner bg-paper-2" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
