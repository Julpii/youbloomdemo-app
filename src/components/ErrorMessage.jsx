import { CircleAlert, RotateCw } from 'lucide-react'
import Button from './Button'

// Shown when a request fails. Announced to screen readers, with a way to try again.
export default function ErrorMessage({ title, message, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-5 border-y border-line py-8 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <CircleAlert size={22} strokeWidth={1.75} className="mt-0.5 shrink-0 text-error" aria-hidden="true" />
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          <p className="mt-1 max-w-[52ch] text-muted">{message}</p>
        </div>
      </div>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          <RotateCw size={18} strokeWidth={2} aria-hidden="true" />
          Try again
        </Button>
      )}
    </div>
  )
}
