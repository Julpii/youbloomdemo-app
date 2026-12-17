import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'
import FactGroup from '../components/FactGroup'
import ProfileHero from '../components/ProfileHero'
import { ProfileFactsSkeleton, ProfileHeroSkeleton } from '../components/ProfileSkeleton'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useUser } from '../hooks/useUser'
import { ApiError } from '../services/api'
import { getProfileFacts } from '../utils/getProfileFacts'

const containerClasses = 'mx-auto max-w-280 px-5 sm:px-8 lg:px-12'

export default function DetailPage() {
  const { id } = useParams()
  const { user, error, isLoading, retry } = useUser(id)
  const isNotFound = error instanceof ApiError && error.status === 404

  let pageTitle = user?.name
  if (isLoading) pageTitle = 'Loading profile'
  else if (isNotFound) pageTitle = 'Profile not found'
  else if (error) pageTitle = 'Profile unavailable'
  useDocumentTitle(pageTitle)

  function renderHero() {
    if (isLoading) return <ProfileHeroSkeleton />
    if (isNotFound) return <h1 className="display mt-10 text-[clamp(1.75rem,6vw_+_0.9rem,5.5rem)] uppercase sm:mt-14">Profile not found</h1>
    if (error) return <h1 className="display mt-10 text-[clamp(1.75rem,6vw_+_0.9rem,5.5rem)] uppercase sm:mt-14">Profile unavailable</h1>
    return <ProfileHero user={user} />
  }

  function renderDetails() {
    if (isLoading) return <ProfileFactsSkeleton />

    if (isNotFound) {
      return (
        <ErrorMessage
          title={`No sample profile has the ID “${id}”`}
          message="Go back to the list and choose one of the profiles there."
        />
      )
    }

    if (error) {
      return <ErrorMessage title="We couldn't load this profile" message={error.message} onRetry={retry} />
    }

    return getProfileFacts(user).map((group) => <FactGroup key={group.title} {...group} />)
  }

  return (
    <>
      <section className="surface-dark bg-ink text-paper">
        <div className={`${containerClasses} pb-12 pt-8 sm:pb-16 sm:pt-10`}>
          <Button as={Link} to="/users" variant="secondary">
            <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            Back to profiles
          </Button>
          {renderHero()}
        </div>
      </section>

      <section className={`${containerClasses} py-10 sm:py-14`}>{renderDetails()}</section>
    </>
  )
}
