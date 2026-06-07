const STATS = [
  { value: '8+', label: 'Év a kamera mögött' },
  { value: '120', label: 'Lezárt projekt' },
  { value: '24', label: 'Ország, ahol fotóztam' },
]

export default function About() {
  return (
    <section id="about" aria-label="A fotósról" className="border-t border-white/10 bg-zinc-950">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-28 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <img
            src="https://picsum.photos/seed/about-portrait/1000/1200"
            alt=""
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-[0.4em] text-white/50">Rólam</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Címsor
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quasi, incidunt unde fuga magnam similique hic obcaecati quam perspiciatis aut, facilis doloribus debitis vitae quo modi ipsa soluta, dolorem voluptates quisquam.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Reiciendis sequi est culpa corrupti? Facilis, nemo impedit. Perspiciatis, itaque eveniet adipisci temporibus amet maiores ullam asperiores totam impedit voluptatem? Delectus, modi.
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl font-semibold text-white">{stat.value}</dd>
                <dd className="mt-1 text-xs uppercase tracking-[0.2em] text-white/50">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
