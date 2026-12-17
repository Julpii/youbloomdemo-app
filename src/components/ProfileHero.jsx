import Monogram from './Monogram'

// Name block for the dark band at the top of the detail page.
export default function ProfileHero({ user }) {
  return (
    <div className="mt-10 flex flex-col gap-6 sm:mt-14 sm:flex-row sm:items-center sm:gap-8">
      <Monogram name={user.name} tone="accent" className="size-20 text-3xl sm:size-28 sm:text-5xl" />
      <div className="min-w-0">
        <h1 className="display text-[clamp(1.75rem,6vw_+_0.9rem,5.5rem)] uppercase">{user.name}</h1>
        <p className="mt-3 font-mono text-muted-dark [overflow-wrap:anywhere]">@{user.username}</p>
        <p className="mt-4 max-w-[52ch] text-muted-dark">
          Sample profile. This is a placeholder record from JSONPlaceholder, not a real person.
        </p>
      </div>
    </div>
  )
}
