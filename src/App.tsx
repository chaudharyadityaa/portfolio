export default function App() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <section className="glass relative w-full max-w-xl rounded-3xl p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-aqua">
          Checkpoint P2 · design system check
        </p>
        <h1 className="mt-4 text-5xl font-extrabold leading-tight">
          Aditya <span className="text-gradient">Chaudhary</span>
        </h1>
        <p className="mt-4">
          Syne for headings, Figtree for body text, JetBrains Mono for labels.
        </p>
        <div className="mt-6 flex gap-3">
          <span className="size-8 rounded-full bg-volt" title="volt" />
          <span className="size-8 rounded-full bg-aqua" title="aqua" />
          <span className="size-8 rounded-full bg-iris" title="iris" />
        </div>
      </section>
    </main>
  )
}