import { useId, useRef } from 'react'
import { Search, X } from 'lucide-react'

// Designed for a dark surface. The clear button sits inside the field:
// field radius 10px - 4px inset = 6px button radius (the nested-corner rule).
export default function SearchBar({ value, onChange, label, placeholder, disabled = false }) {
  const inputId = useId()
  const inputRef = useRef(null)

  function clear() {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <div>
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <Search
          size={20}
          strokeWidth={1.75}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-dark"
        />
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className={
            'h-14 w-full rounded-control border border-line-dark bg-charcoal pl-12 pr-14 text-base text-paper ' +
            'placeholder:text-muted-dark transition-colors duration-150 ease-out-soft hover:border-paper/30 ' +
            'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-line-dark ' +
            '[&::-webkit-search-cancel-button]:hidden'
          }
        />
        {value !== '' && (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear search"
            className="absolute right-1 top-1 flex size-12 items-center justify-center rounded-inner text-muted-dark transition-colors duration-150 ease-out-soft hover:bg-raised hover:text-paper"
          >
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}
