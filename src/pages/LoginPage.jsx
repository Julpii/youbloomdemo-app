import { useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CircleAlert } from 'lucide-react'
import Button from '../components/Button'
import Wordmark from '../components/Wordmark'
import { useAuth } from '../hooks/useAuth'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { validatePhone } from '../utils/validatePhone'
import stageImage from '../assets/images/stage.webp'

export default function LoginPage() {
  useDocumentTitle('Log in')
  const navigate = useNavigate()
  const { login } = useAuth()
  const inputRef = useRef(null)

  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [hasTriedToSubmit, setHasTriedToSubmit] = useState(false)

  const inputId = useId()
  const helpId = `${inputId}-help`
  const errorId = `${inputId}-error`

  function handleChange(event) {
    const value = event.target.value
    setPhone(value)
    // Stay quiet while someone is still typing their first attempt,
    // but once they've seen an error, update it live so they know when it's fixed.
    if (hasTriedToSubmit) {
      setError(validatePhone(value).error ?? '')
    }
  }

  function showError(message) {
    setError(message)
    inputRef.current?.focus() // lets keyboard and screen-reader users land on the problem
  }

  function handleSubmit(event) {
    event.preventDefault()
    setHasTriedToSubmit(true)

    const check = validatePhone(phone)
    if (!check.valid) {
      showError(check.error)
      return
    }

    const result = login(check.phone)
    if (!result.ok) {
      showError(result.error)
      return
    }

    navigate('/users', { replace: true })
  }

  return (
    <main className="page-in min-h-dvh lg:grid lg:grid-cols-[11fr_9fr]">
      {/* Photo: a short banner on phones and tablets, a full-height panel on desktop */}
      <div className="surface-dark relative h-[34dvh] min-h-56 overflow-hidden bg-ink lg:h-auto">
        <img
          src={stageImage}
          width={940}
          height={1292}
          fetchPriority="high"
          alt="A band playing on a small stage with red curtains at a youbloom festival"
          className="absolute inset-0 h-full w-full object-cover object-[50%_42%] lg:object-[50%_85%]"
        />
        <div className="photo-scrim absolute inset-0" aria-hidden="true" />
        <div className="relative flex h-full flex-col justify-between p-6 text-paper sm:p-8 lg:p-12">
          <Wordmark />
          <p className="display hidden max-w-[14ch] text-5xl uppercase lg:block">
            Live events, more accessible and better for all.
          </p>
        </div>
      </div>

      <section className="flex bg-paper px-6 py-10 sm:px-10 lg:items-center lg:px-16">
        <div className="w-full max-w-100 md:mx-auto lg:mx-0">
          <h1 className="display text-5xl uppercase sm:text-6xl">Welcome back</h1>
          <p className="mt-4 max-w-[40ch] text-muted">
            Log in with your phone number to browse the sample community directory.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-10">
            <label htmlFor={inputId} className="block text-sm font-semibold">
              Phone number
            </label>
            <input
              ref={inputRef}
              id={inputId}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              spellCheck={false}
              placeholder="+254 712 345 678"
              value={phone}
              onChange={handleChange}
              aria-invalid={error !== ''}
              aria-describedby={error ? `${errorId} ${helpId}` : helpId}
              className={
                'mt-2 block h-13 w-full rounded-control border bg-white/55 px-4 font-mono text-base ' +
                'placeholder:text-muted transition-colors duration-150 ease-out-soft ' +
                (error ? 'border-error' : 'border-text/60 hover:border-text/80')
              }
            />

            <p id={errorId} aria-live="polite" className="text-error">
              {error && (
                <span className="mt-2 flex items-start gap-2 text-sm font-medium">
                  <CircleAlert size={18} strokeWidth={1.75} className="mt-px shrink-0" aria-hidden="true" />
                  {error}
                </span>
              )}
            </p>

            <p id={helpId} className="mt-2 text-sm text-muted">
              Include your country code, for example +254 for Kenya.
            </p>

            <Button type="submit" size="lg" className="mt-6 w-full">
              Log in
            </Button>
          </form>

          <p className="mt-10 border-t border-line pt-4 text-sm text-muted">
            Demo access: <span className="font-mono text-text">+254712345678</span>
          </p>
        </div>
      </section>
    </main>
  )
}
