export function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="bg-ink-950/80 sticky top-0 z-20 -mx-6 mb-6 px-6 py-4 backdrop-blur-md md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:px-0 lg:py-0">
      <h2
        id={`${id}-heading`}
        className="text-sm font-bold tracking-widest text-mist-100 uppercase"
      >
        {children}
      </h2>
    </div>
  )
}
