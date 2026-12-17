import { getInitials } from '../utils/getInitials'

const tones = {
  dark: 'bg-ink text-paper', // on paper surfaces
  accent: 'bg-red text-paper', // on dark surfaces
}

// Initials tile. Sample profiles have no photos, and inventing faces would be dishonest.
// Decorative: the person's name is always written next to it.
export default function Monogram({ name, tone = 'dark', className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`display flex shrink-0 items-center justify-center rounded-inner ${tones[tone]} ${className}`}
    >
      {getInitials(name)}
    </span>
  )
}
