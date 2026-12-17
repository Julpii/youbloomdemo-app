import { useState } from 'react'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import SearchBar from '../components/SearchBar'
import UserList from '../components/UserList'
import UserListSkeleton from '../components/UserListSkeleton'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useUsers } from '../hooks/useUsers'
import { filterUsers } from '../utils/filterUsers'

function describeResults(totalCount, visibleCount, isFiltering) {
  if (!isFiltering) return `${totalCount} profiles`
  if (visibleCount === 0) return 'No matches'
  return `${visibleCount} of ${totalCount} profiles`
}

export default function MainPage() {
  useDocumentTitle('Community profiles')
  const { users, error, isLoading, retry } = useUsers()
  const [query, setQuery] = useState('')

  // Derived on every render from `users` and `query`: no extra state to keep in sync.
  const visibleUsers = users ? filterUsers(users, query) : []
  const isFiltering = query.trim() !== ''

  function renderContent() {
    if (isLoading) return <UserListSkeleton />

    if (error) {
      return (
        <ErrorMessage
          title="We couldn't load the profiles"
          message={error.message}
          onRetry={retry}
        />
      )
    }

    if (visibleUsers.length === 0) {
      return (
        <EmptyState
          title="No matches"
          description={`Nothing matches “${query.trim()}”. Try a different name, email or organisation.`}
          action={
            <Button variant="secondary" onClick={() => setQuery('')}>
              Show all profiles
            </Button>
          }
        />
      )
    }

    return <UserList users={visibleUsers} />
  }

  return (
    <>
      <section className="surface-dark bg-ink text-paper">
        <div className="mx-auto max-w-280 px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16 lg:px-12">
          <h1 className="display text-[clamp(1.75rem,7vw_+_0.9rem,7rem)] uppercase">Community profiles</h1>
          <p className="mt-5 max-w-[52ch] text-lg text-muted-dark">
            A look at how youbloom could bring creators, artists and fans together in one directory.
            These are placeholder records from JSONPlaceholder, not real people.
          </p>

          <div className="mt-10">
            <SearchBar
              value={query}
              onChange={setQuery}
              label="Search profiles"
              placeholder="Search profiles"
              disabled={Boolean(error)}
            />
            <p aria-live="polite" className="mt-3 min-h-6 text-sm text-muted-dark">
              {users && describeResults(users.length, visibleUsers.length, isFiltering)}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-280 px-5 py-8 sm:px-8 sm:py-12 lg:px-12">{renderContent()}</section>
    </>
  )
}
