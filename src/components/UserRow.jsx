import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Monogram from './Monogram'

// One profile in the list. The whole row is the link, so the click target is large and obvious:
// the name turns red, the tile fills red and the arrow moves on hover and focus.
export default function UserRow({ user }) {
  return (
    <Link
      to={`/users/${user.id}`}
      className={
        'group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 px-3 py-5 ' +
        'transition-colors duration-150 ease-out-soft hover:bg-text/5 ' +
        'sm:grid-cols-[auto_1fr_11rem_auto] sm:gap-x-6'
      }
    >
      <Monogram
        name={user.name}
        className="size-12 text-xl transition-colors duration-150 ease-out-soft group-hover:bg-red"
      />
      <span className="min-w-0 [overflow-wrap:anywhere]">
        <span className="block text-xl font-medium transition-colors duration-150 ease-out-soft group-hover:text-red sm:text-2xl">
          {user.name}
        </span>
        <span className="block text-muted">{user.company.name}</span>
      </span>
      <span className="hidden text-muted sm:block">{user.address.city}</span>
      <ArrowUpRight
        size={22}
        strokeWidth={1.75}
        aria-hidden="true"
        className="text-muted transition-[color,translate] duration-150 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red"
      />
    </Link>
  )
}
