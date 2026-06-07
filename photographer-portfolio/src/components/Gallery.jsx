import { useEffect, useState } from 'react'

const CATEGORIES = [
  {
    name: 'Portré',
    images: [
      { src: 'https://picsum.photos/seed/portre-1/1600/1000', alt: 'Lágy, természetes fényben készült portré' },
      { src: 'https://picsum.photos/seed/portre-2/1600/1000', alt: 'Közeli portré drámai oldalfénnyel' },
      { src: 'https://picsum.photos/seed/portre-3/1600/1000', alt: 'Kültéri portré aranyfényben' },
      { src: 'https://picsum.photos/seed/portre-4/1600/1000', alt: 'Stúdióportré semleges háttér előtt' },
    ],
  },
  {
    name: 'Építészet',
    images: [
      { src: 'https://picsum.photos/seed/epitesz-1/1600/1000', alt: 'Geometrikus épülethomlokzat erős árnyékokkal' },
      { src: 'https://picsum.photos/seed/epitesz-2/1600/1000', alt: 'Üveg- és acélszerkezet alulnézetből' },
      { src: 'https://picsum.photos/seed/epitesz-3/1600/1000', alt: 'Minimalista belső tér természetes fénnyel' },
    ],
  },
  {
    name: 'Utcai',
    images: [
      { src: 'https://picsum.photos/seed/utcai-1/1600/1000', alt: 'Éjszakai utcai jelenet neonfény-tükröződésekkel' },
      { src: 'https://picsum.photos/seed/utcai-2/1600/1000', alt: 'Forgalmas kereszteződés madártávlatból' },
      { src: 'https://picsum.photos/seed/utcai-3/1600/1000', alt: 'Pillanatkép egy esős utcasarokról' },
      { src: 'https://picsum.photos/seed/utcai-4/1600/1000', alt: 'Hosszú expozíciós felvétel a városi forgatagról' },
    ],
  },
  {
    name: 'Tájkép',
    images: [
      { src: 'https://picsum.photos/seed/tajkep-1/1600/1000', alt: 'Ködbe burkolózó hegyvonulat napkeltekor' },
      { src: 'https://picsum.photos/seed/tajkep-2/1600/1000', alt: 'Tengerparti sziklák naplementében' },
      { src: 'https://picsum.photos/seed/tajkep-3/1600/1000', alt: 'Végtelen búzamező nyári estén' },
    ],
  },
]

// A "fotóköteg" rétegei — minden kép ugyanakkora, csak vízszintesen
// eltolva, így a felül lévő alól mindig kilátszik egy szelet a szomszédos
// képekből (relative: -1 = előző, 0 = aktív, +1/+2 = következők).
const STACK_LAYERS = [
  { relative: 2, left: 13, width: 90, opacity: 0.3, blur: 'blur-[2px]', z: 10 },
  { relative: 1, left: 6.5, width: 90, opacity: 0.6, blur: 'blur-[1px]', z: 20 },
  { relative: -1, left: -6.5, width: 90, opacity: 0.35, blur: 'blur-[1px]', z: 21 },
  { relative: 0, left: 0, width: 90, opacity: 1, blur: '', z: 30 },
]

export default function Gallery() {
  const [categoryIndex, setCategoryIndex] = useState(0)
  const [imageIndex, setImageIndex] = useState(0)
  const [animKey, setAnimKey] = useState(0)

  const category = CATEGORIES[categoryIndex]
  const total = category.images.length

  // Friss animáció minden kategóriaváltáskor
  useEffect(() => {
    setAnimKey((k) => k + 1)
  }, [categoryIndex])

  const showNextCategory = () => {
    setCategoryIndex((current) => (current + 1) % CATEGORIES.length)
    setImageIndex(0)
  }

  const showNextImage = () => {
    // Ha az utolsó képet is megnéztük ebben a mappában, lapozzunk tovább
    // a következő kategóriára — ugyanazzal a lapozós animációval.
    // (Szándékosan nem setState-updaterben hívjuk a kategóriaváltást,
    // mert React Strict Mode duplán futtatná, és kategóriát ugorna.)
    if (imageIndex + 1 >= total) {
      showNextCategory()
    } else {
      setImageIndex(imageIndex + 1)
    }
  }

  const imageAt = (relative) => category.images[(imageIndex + relative) % total]
  const imagePrev = category.images[(imageIndex - 1 + total) % total]

  return (
    <section id="work" aria-label="Válogatott munkák kategóriánként" className="mx-auto max-w-[100rem] px-6 py-28 sm:px-8 lg:px-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.4em] text-white/50">Válogatott munkák</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Munkáim kategóriánként
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/60">
          Minden mappa egy-egy témát ölel fel — a kis nyíllal a mappán belüli
          képek között lapozhatsz, a naggyal pedig a következő kategóriára
          léphetsz.
        </p>
      </div>

      <div
        key={animKey}
        className="relative mt-14 h-[60vh] min-h-[480px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900 sm:h-[72vh] sm:min-h-[560px] animate-category-enter"
      >
        {/*
          Lapozható "köteg" hatás: minden réteg ugyanakkora és egymáshoz
          képest vízszintesen eltolva — így az aktív kép alól kilátszanak
          az előző/következő képek szélei, mintha egy fotókötegben
          lapoznánk. A rétegek balról jobbra: előző · aktív · köv. · köv+1.
        */}
        {STACK_LAYERS.map((layer) => {
          const img = layer.relative === -1 ? imagePrev : imageAt(layer.relative)
          const isActive = layer.relative === 0
          return (
            <img
              key={`${categoryIndex}-stack-${layer.relative}-${img.src}`}
              src={img.src}
              alt={isActive ? img.alt : ''}
              aria-hidden={isActive ? undefined : 'true'}
              loading={isActive ? 'eager' : 'lazy'}
              style={{ zIndex: layer.z, left: `${layer.left}%`, width: `${layer.width}%`, opacity: layer.opacity }}
              className={`absolute inset-y-0 object-cover transition-all duration-500 ease-out ${layer.blur ?? ''}`}
            />
          )
        })}

        <div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-t from-black/70 via-black/0 to-black/30" />

        {/* Kategória neve — bal felül */}
        <p className="absolute left-7 top-7 z-40 font-display text-xl font-medium tracking-tight text-white sm:text-2xl">
          {category.name}
        </p>

        <span className="sr-only" aria-live="polite">
          {category.name} — {imageIndex + 1}. kép, összesen {total}
        </span>

        {/* Vezérlők — jobb alul: kis nyíl (kép), nagy nyíl (kategória) */}
        <div className="absolute bottom-7 right-7 z-40 flex items-center gap-3">
          <button
            type="button"
            onClick={showNextImage}
            aria-label="Következő kép ebben a kategóriában"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-colors duration-200 hover:bg-white hover:text-zinc-900 cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            type="button"
            onClick={showNextCategory}
            aria-label="Következő kategória"
            className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-colors duration-200 hover:bg-white hover:text-zinc-900 cursor-pointer"
          >
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 12h13m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M14 7l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Kép-pozíció jelző a mappán belül */}
        <div className="absolute bottom-7 left-7 z-40 flex items-center gap-1.5">
          {category.images.map((img, index) => (
            <span
              key={img.src}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === imageIndex ? 'w-6 bg-white' : 'w-1 bg-white/40'
              }`}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>

      {/* Kategórialista */}
      <ul className="mt-6 flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat, index) => (
          <li key={cat.name}>
            <button
              type="button"
              onClick={() => {
                setCategoryIndex(index)
                setImageIndex(0)
              }}
              aria-current={index === categoryIndex ? 'true' : undefined}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                index === categoryIndex
                  ? 'border-white bg-white text-zinc-900'
                  : 'border-white/15 text-white/70 hover:border-white/40 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
