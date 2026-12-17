// Temporary Stage 1 screen. It only proves that the toolchain and design tokens work.
// It is replaced by the real router in Stage 2.
export default function App() {
  return (
    <main className="min-h-dvh">
      <section className="surface-dark bg-ink px-6 py-16 text-paper sm:px-12">
        <p className="font-mono text-sm text-muted-dark">Stage 1 setup check</p>
        <h1 className="display mt-4 text-[clamp(3rem,9vw,7rem)] uppercase">youbloom</h1>
        <p className="mt-6 max-w-[60ch] text-muted-dark">
          Fonts, colour tokens and Tailwind are wired up. The real screens arrive in the next stages.
        </p>
      </section>

      <section className="px-6 py-12 sm:px-12">
        <button
          type="button"
          className="rounded-control bg-red px-6 py-3 font-semibold text-paper transition-colors duration-150 hover:bg-red-hover"
        >
          Primary button
        </button>
        <p className="mt-6 border-t border-line pt-4 font-mono text-sm text-muted">
          +254 712 345 678
        </p>
      </section>
    </main>
  )
}
