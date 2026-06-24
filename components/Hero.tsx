interface HeroProps {
  name?: string
  bio?: string
}

export default function Hero({ name, bio }: HeroProps) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page text-center max-w-3xl">
        <p className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">
          Creative Portfolio
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-bold leading-tight mb-6">
          {name ? `Hi, I'm ${name}` : 'My Creative Work'}
        </h1>
        {bio && (
          <p className="text-lg text-ink/60 leading-relaxed">{bio}</p>
        )}
      </div>
    </section>
  )
}