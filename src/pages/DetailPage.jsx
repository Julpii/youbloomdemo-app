import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Button from '../components/Button'

// TEMPORARY placeholder so that clicking a row opens the right address. Replaced in Stage 4.
export default function DetailPage() {
  const { id } = useParams()

  return (
    <section className="mx-auto max-w-280 px-5 py-12 sm:px-8 lg:px-12">
      <h1 className="display text-5xl uppercase">Profile {id}</h1>
      <p className="mt-4 text-muted">The detail view arrives in Stage 4.</p>
      <Button as={Link} to="/users" variant="secondary" className="mt-6">
        <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
        Back to profiles
      </Button>
    </section>
  )
}
