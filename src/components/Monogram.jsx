import { getInitials } from '../utils/getInitials'

// Initials tile. Sample profiles have no photos, and inventing faces would be dishonest.
// Decorative: the person's name is always written next to it.
export default function Monogram({ name, className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`display flex shrink-0 items-center justify-center rounded-inner bg-ink text-paper ${className}`}
    >
      {getInitials(name)}
    </span>
  )
}
