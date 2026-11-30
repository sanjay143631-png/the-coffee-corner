import { FormEvent, useState } from 'react'
import heroImage from './assets/coffee-hero.png'
import interiorImage from './assets/cafe-interior.png'
import offerImage from './assets/coffee-offer.png'

type Category = 'All' | 'Coffee' | 'Cold Drinks' | 'Desserts' | 'Food'

const imageParams = '?auto=format&fit=crop&w=900&q=85'

const menuItems: {
  name: string
  category: Exclude<Category, 'All'>
  description: string
  price: number
  image: string
}[] = [
  {
    name: 'Espresso',
    category: 'Coffee',
    description: 'A bold, aromatic shot with a velvety crema.',
    price: 140,
    image: `https://images.unsplash.com/photo-1510707577719-ae7c14805e3a${imageParams}`,
  },
  {
    name: 'Cappuccino',
    category: 'Coffee',
    description: 'Espresso, steamed milk and a cloud of silky foam.',
    price: 210,
    image: `https://images.unsplash.com/photo-1572442388796-11668a67e53d${imageParams}`,
  },
  {
    name: 'Café Latte',
    category: 'Coffee',
    description: 'Smooth espresso mellowed with creamy steamed milk.',
    price: 230,
    image: `https://images.unsplash.com/photo-1570968915860-54d5c301fa9f${imageParams}`,
  },
  {
    name: 'Americano',
    category: 'Coffee',
    description: 'Rich espresso lengthened with hot filtered water.',
    price: 170,
    image: `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085${imageParams}`,
  },
  {
    name: 'Mocha',
    category: 'Coffee',
    description: 'Espresso, dark cocoa and steamed milk in harmony.',
    price: 250,
    image: `https://images.unsplash.com/photo-1578314675249-a6910f80cc4e${imageParams}`,
  },
  {
    name: 'Cold Coffee',
    category: 'Cold Drinks',
    description: 'Chilled, frothy coffee blended until perfectly smooth.',
    price: 260,
    image: `https://images.unsplash.com/photo-1461023058943-07fcbe16d735${imageParams}`,
  },
  {
    name: 'Iced Latte',
    category: 'Cold Drinks',
    description: 'Espresso poured over cold milk and crystal ice.',
    price: 240,
    image: `https://images.unsplash.com/photo-1517701604599-bb29b565090c${imageParams}`,
  },
  {
    name: 'Chocolate Frappe',
    category: 'Cold Drinks',
    description: 'An indulgent blend of cocoa, coffee and whipped cream.',
    price: 290,
    image: `https://images.unsplash.com/photo-1572490122747-3968b75cc699${imageParams}`,
  },
  {
    name: 'Blueberry Cheesecake',
    category: 'Desserts',
    description: 'Creamy baked cheesecake with a vibrant berry finish.',
    price: 280,
    image: `https://images.unsplash.com/photo-1567327613485-fbc7bf196198${imageParams}`,
  },
  {
    name: 'Chocolate Brownie',
    category: 'Desserts',
    description: 'Fudgy dark chocolate brownie with a delicate crust.',
    price: 190,
    image: `https://images.unsplash.com/photo-1606313564200-e75d5e30476c${imageParams}`,
  },
  {
    name: 'Butter Croissant',
    category: 'Food',
    description: 'Golden, flaky layers baked fresh every morning.',
    price: 180,
    image: `https://images.unsplash.com/photo-1555507036-ab1f4038808a${imageParams}`,
  },
  {
    name: 'Club Sandwich',
    category: 'Food',
    description: 'A hearty triple-decker with crisp, garden-fresh fillings.',
    price: 320,
    image: `https://images.unsplash.com/photo-1528735602780-2552fd46c7af${imageParams}`,
  },
]

const gallery = [
  {
    label: 'Coffee preparation',
    src: `https://images.unsplash.com/photo-1442512595331-e89e73853f31${imageParams}`,
  },
  {
    label: 'Latte art',
    src: `https://images.unsplash.com/photo-1534778101976-62847782c213${imageParams}`,
  },
  {
    label: 'Café interior',
    src: `https://images.unsplash.com/photo-1554118811-1e0d58224f24${imageParams}`,
  },
  {
    label: 'Roasted coffee beans',
    src: `https://images.unsplash.com/photo-1447933601403-0c6688de566e${imageParams}`,
  },
  {
    label: 'Fresh desserts',
    src: `https://images.unsplash.com/photo-1551024506-0bccd828d307${imageParams}`,
  },
  {
    label: 'Friends enjoying coffee',
    src: `https://images.unsplash.com/photo-1521017432531-fbd92d768814${imageParams}`,
  },
]

const features = [
  ['cup', 'Freshly Brewed Coffee', 'Every cup is ground and brewed to order for remarkable flavour.'],
  ['bean', 'Premium Quality Beans', 'Ethically sourced, specialty-grade beans selected from trusted growers.'],
  ['home', 'Cozy Café Atmosphere', 'A warm, thoughtful space made for slow mornings and good conversation.'],
  ['heart', 'Friendly Service', 'Genuine hospitality from people who love sharing great coffee.'],
]

const reviews = [
  {
    text: 'The kind of café you want to keep coming back to. Their cappuccino is beautifully balanced and the space feels effortlessly warm.',
    name: 'Ananya Mehta',
    detail: 'Local Guide',
  },
  {
    text: 'Beautiful interiors, thoughtful service and some of the best coffee in the neighbourhood. The blueberry cheesecake is a must.',
    name: 'Rohan Kapoor',
    detail: 'Coffee Enthusiast',
  },
  {
    text: 'I come here to work, meet friends and unwind. The team remembers your order, and every little detail feels considered.',
    name: 'Meera Iyer',
    detail: 'Regular Guest',
  },
]

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className="group flex items-center gap-3" aria-label="The Coffee Corner home">
      <span
        className={`grid h-11 w-11 place-items-center rounded-full border ${
          light ? 'border-white/30' : 'border-[#6f4e37]/25'
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 8h11v5.5A4.5 4.5 0 0 1 11.5 18h-2A4.5 4.5 0 0 1 5 13.5V8Z" />
          <path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 5c1-1 0-2 0-2m4 2c1-1 0-2 0-2" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-display text-lg font-semibold tracking-[0.08em]">THE COFFEE</span>
        <span className="mt-1 block text-[9px] font-bold tracking-[0.42em] opacity-60">CORNER</span>
      </span>
    </a>
  )
}

function LineIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    cup: <><path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" /><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2M7 5c1-1 0-2 0-2m4 2c1-1 0-2 0-2" /></>,
    bean: <><path d="M18.5 4.5c3.6 3.6 1.6 9.7-2 13.3s-9.3 3.3-12.3.3-.4-8.7 3.2-12.3 7.5-4.3 11.1-1.3Z" /><path d="M6 18c1.5-5 5-4 6-8 .7-2.8 3-4.4 6-5.5" /></>,
    home: <><path d="m3 11 9-7 9 7" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    heart: <path d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z" />,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function SectionTitle({
  kicker,
  title,
  copy,
  centered = false,
}: {
  kicker: string
  title: string
  copy?: string
  centered?: boolean
}) {
  return (
    <div className={`mb-12 ${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <p className="eyebrow">{kicker}</p>
      <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#2c1c14] md:text-5xl">{title}</h2>
      {copy && <p className="mt-5 text-base leading-7 text-[#705f54]">{copy}</p>}
    </div>
  )
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const [menuOpen, setMenuOpen] = useState(false)
  const [formStatus, setFormStatus] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const visibleMenu =
    activeCategory === 'All' ? menuItems : menuItems.filter((item) => item.category === activeCategory)

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const nextErrors: Record<string, string> = {}
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (name.length < 2) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Please enter a valid email.'
    if (message.length < 10) nextErrors.message = 'Please write a message of at least 10 characters.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setFormStatus('Thank you. We’ll be in touch shortly.')
      event.currentTarget.reset()
    } else {
      setFormStatus('')
    }
  }

  return (
    <div className="overflow-hidden bg-[#fbf8f3] text-[#2c1c14]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#6f4e37]/10 bg-[#fbf8f3]/95 backdrop-blur-md">
        <nav className="site-shell flex h-[76px] items-center justify-between" aria-label="Main navigation">
          <Brand />
          <div className="hidden items-center gap-8 lg:flex">
            {['Home', 'Menu', 'About', 'Gallery', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
            ))}
          </div>
          <a href="#contact" className="button-primary hidden lg:inline-flex">Book a Table</a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-[#6f4e37]/20 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span className="relative h-4 w-5">
              <span className={`absolute left-0 top-0 h-px w-5 bg-current transition ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`absolute left-0 top-[7px] h-px w-5 bg-current transition ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 top-[14px] h-px w-5 bg-current transition ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
            </span>
          </button>
        </nav>
        {menuOpen && (
          <div className="border-t border-[#6f4e37]/10 bg-[#fbf8f3] px-6 py-5 lg:hidden">
            {['Home', 'Menu', 'About', 'Gallery', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="block border-b border-[#6f4e37]/10 py-4 font-medium">{item}</a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative flex min-h-[760px] items-center overflow-hidden pt-[76px] md:min-h-[850px]">
          <img src={heroImage} alt="A freshly poured latte in The Coffee Corner" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(27,16,10,.9)_0%,rgba(27,16,10,.63)_42%,rgba(27,16,10,.05)_78%)]" />
          <div className="site-shell relative z-10 py-24 text-white">
            <div className="max-w-[680px] animate-rise">
              <p className="mb-6 text-xs font-bold uppercase tracking-[0.32em] text-[#e4c8a7]">Specialty coffee · crafted daily</p>
              <h1 className="font-display text-6xl font-semibold leading-[0.98] tracking-[-0.03em] sm:text-7xl lg:text-[88px]">Every Cup<br />Tells a Story.</h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-white/75 md:text-xl">
                Discover the art of exceptional coffee, crafted with passion and served with love.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href="#menu" className="button-light">Explore Our Menu</a>
                <a href="#contact" className="button-outline-light">Visit Our Café</a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/60 md:flex">
            <span className="h-px w-12 bg-white/40" /> Scroll to discover
          </div>
        </section>

        <section id="about" className="section-space scroll-mt-20">
          <div className="site-shell grid items-center gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-24">
            <div className="relative">
              <img src={interiorImage} alt="The Coffee Corner's warm and welcoming interior" className="h-[520px] w-full rounded-[2rem] object-cover shadow-[0_25px_70px_rgba(63,38,23,.15)] md:h-[680px]" />
              <div className="absolute -bottom-6 -right-2 max-w-[240px] rounded-2xl bg-[#40291e] p-6 text-white shadow-xl md:-right-8">
                <p className="font-display text-4xl">10+</p>
                <p className="mt-1 text-sm leading-5 text-white/70">Years of coffee, conversation and community.</p>
              </div>
            </div>
            <div>
              <SectionTitle kicker="Our story" title="More Than Just Coffee." />
              <p className="text-lg leading-8 text-[#705f54]">
                The Coffee Corner is your welcoming neighbourhood café—a place where exceptional coffee meets genuine connection. We believe the best moments are often the simplest: a beautifully made cup, a familiar face and time to pause.
              </p>
              <p className="mt-5 leading-7 text-[#705f54]">
                From freshly roasted beans and thoughtfully sourced ingredients to our calm, sunlit interiors, every detail is shaped to make you feel at home.
              </p>
              <div className="mt-9 space-y-5">
                {['Freshly roasted, ethically sourced beans', 'Quality ingredients, prepared with care', 'A relaxing atmosphere for every kind of day'].map((item) => (
                  <div key={item} className="flex items-center gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#efe1cf] text-[#6f4e37]">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 12 4 4 8-9" /></svg>
                    </span>
                    <span className="font-semibold">{item}</span>
                  </div>
                ))}
              </div>
              <a href="#gallery" className="text-link mt-10 inline-flex">Discover our story <span>→</span></a>
            </div>
          </div>
        </section>

        <section id="menu" className="section-space scroll-mt-20 bg-[#f2e9dc]">
          <div className="site-shell">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionTitle kicker="Crafted for you" title="Our Menu." copy="Familiar favourites and seasonal pleasures, made fresh with ingredients we trust." />
              <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Menu categories">
                {(['All', 'Coffee', 'Cold Drinks', 'Desserts', 'Food'] as Category[]).map((category) => (
                  <button key={category} type="button" onClick={() => setActiveCategory(category)} className={`filter-button ${activeCategory === category ? 'filter-button-active' : ''}`}>
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleMenu.map((item) => (
                <article key={item.name} className="menu-card group">
                  <div className="overflow-hidden rounded-[1.35rem]">
                    <img src={item.image} alt={item.name} loading="lazy" className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="px-1 pb-2 pt-5">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-2xl font-semibold">{item.name}</h3>
                      <p className="rounded-full bg-[#f2e9dc] px-3 py-1 text-sm font-bold text-[#6f4e37]">₹{item.price}</p>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#806e62]">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 md:px-8 md:py-24">
          <div className="relative mx-auto min-h-[500px] max-w-[1376px] overflow-hidden rounded-[2rem]">
            <img src={offerImage} alt="Coffee and pastries arranged for a perfect coffee break" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#21130d]/90 via-[#21130d]/60 to-transparent" />
            <div className="relative z-10 flex min-h-[500px] max-w-2xl flex-col justify-center px-8 py-16 text-white md:px-20">
              <p className="eyebrow !text-[#e4c8a7]">A little time for you</p>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-tight md:text-6xl">Your Perfect<br />Coffee Break</h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-white/75">Enjoy your favourite coffee with something delicious. Thoughtfully paired, freshly made and best enjoyed slowly.</p>
              <a href="#menu" className="button-light mt-9 self-start">Discover Offers</a>
            </div>
          </div>
        </section>

        <section id="gallery" className="section-space scroll-mt-20">
          <div className="site-shell">
            <SectionTitle kicker="A glimpse inside" title="Made to Be Savoured." copy="Coffee, craft and the little moments that make our corner special." centered />
            <div className="grid auto-rows-[230px] grid-cols-2 gap-3 md:auto-rows-[280px] md:grid-cols-4 md:gap-5">
              {gallery.map((item, index) => (
                <figure key={item.label} className={`gallery-item group ${index === 0 || index === 5 ? 'row-span-2' : ''} ${index === 2 ? 'col-span-2' : ''}`}>
                  <img src={item.src} alt={item.label} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-5 pt-16 text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">{item.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space bg-[#40291e] text-white">
          <div className="site-shell">
            <SectionTitle kicker="The Coffee Corner way" title="Why Guests Choose Us." centered />
            <div className="grid gap-px overflow-hidden rounded-[2rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(([icon, title, copy]) => (
                <article key={title} className="bg-[#40291e] p-8 transition hover:bg-[#4a3023] md:p-10">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-white/10 text-[#e4c8a7]"><LineIcon name={icon} /></span>
                  <h3 className="mt-7 font-display text-2xl font-semibold">{title}</h3>
                  <p className="mt-4 text-sm leading-6 text-white/60">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space bg-[#f2e9dc]">
          <div className="site-shell">
            <SectionTitle kicker="Kind words" title="Loved by Our Guests." copy="The warmest part of our café has always been the people who fill it." centered />
            <div className="grid gap-6 lg:grid-cols-3">
              {reviews.map((review) => (
                <article key={review.name} className="rounded-[1.75rem] bg-[#fbf8f3] p-8 shadow-[0_18px_45px_rgba(79,51,32,.07)] md:p-10">
                  <div className="flex gap-1 text-[#a66c3f]" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => <span key={star}>★</span>)}
                  </div>
                  <blockquote className="mt-6 font-display text-xl leading-8 text-[#403027]">“{review.text}”</blockquote>
                  <div className="mt-8 flex items-center gap-4 border-t border-[#6f4e37]/10 pt-6">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-[#6f4e37] text-sm font-bold text-white">{review.name.split(' ').map((n) => n[0]).join('')}</span>
                    <div><p className="font-bold">{review.name}</p><p className="mt-1 text-xs text-[#8a776b]">{review.detail}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-space scroll-mt-20">
          <div className="site-shell">
            <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_25px_80px_rgba(79,51,32,.1)] lg:grid-cols-[.86fr_1.14fr]">
              <div className="bg-[#6f4e37] p-8 text-white md:p-12 lg:p-14">
                <p className="eyebrow !text-[#e4c8a7]">Come say hello</p>
                <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">Find Your<br />Corner.</h2>
                <p className="mt-5 max-w-sm leading-7 text-white/65">Drop in for your morning ritual, an afternoon pause or an unhurried conversation.</p>
                <div className="mt-10 space-y-7">
                  {[
                    ['pin', 'Visit us', '42 Brew Street, Your City, 400001'],
                    ['phone', 'Call us', '+91 98765 43210'],
                    ['mail', 'Write to us', 'hello@thecoffeecorner.in'],
                    ['clock', 'Opening hours', 'Mon–Sun · 8:00 AM–10:00 PM'],
                  ].map(([icon, label, value]) => (
                    <div key={label} className="flex gap-4">
                      <span className="mt-1 text-[#e4c8a7]"><LineIcon name={icon} /></span>
                      <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">{label}</p><p className="mt-1 text-sm text-white/85">{value}</p></div>
                    </div>
                  ))}
                </div>
                <div className="relative mt-10 grid h-44 place-items-center overflow-hidden rounded-2xl bg-[#5d402f]">
                  <div className="map-grid absolute inset-0 opacity-20" />
                  <span className="relative grid h-12 w-12 place-items-center rounded-full bg-[#e4c8a7] text-[#6f4e37] shadow-lg"><LineIcon name="pin" /></span>
                  <p className="absolute bottom-4 text-xs font-bold uppercase tracking-widest text-white/60">Google Maps location</p>
                </div>
              </div>
              <div className="p-8 md:p-12 lg:p-14">
                <p className="eyebrow">Send a message</p>
                <h3 className="mt-3 font-display text-4xl font-semibold">We’d love to hear from you.</h3>
                <form className="mt-9 space-y-6" onSubmit={submitForm} noValidate>
                  <label className="form-label">Your name
                    <input name="name" className={`form-input ${errors.name ? 'border-red-700' : ''}`} placeholder="e.g. Aanya Sharma" aria-describedby="name-error" />
                    {errors.name && <span id="name-error" className="form-error">{errors.name}</span>}
                  </label>
                  <label className="form-label">Email address
                    <input name="email" type="email" className={`form-input ${errors.email ? 'border-red-700' : ''}`} placeholder="you@example.com" aria-describedby="email-error" />
                    {errors.email && <span id="email-error" className="form-error">{errors.email}</span>}
                  </label>
                  <label className="form-label">Your message
                    <textarea name="message" rows={5} className={`form-input resize-none py-4 ${errors.message ? 'border-red-700' : ''}`} placeholder="How can we help?" aria-describedby="message-error" />
                    {errors.message && <span id="message-error" className="form-error">{errors.message}</span>}
                  </label>
                  <div className="flex flex-wrap items-center gap-5">
                    <button type="submit" className="button-primary">Send Message <span>→</span></button>
                    {formStatus && <p className="text-sm font-semibold text-[#4f6d4a]" role="status">{formStatus}</p>}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#21130d] text-white">
        <div className="site-shell">
          <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div><Brand light /><p className="mt-6 max-w-sm text-sm leading-6 text-white/50">Exceptional coffee, honest ingredients and a warm corner to call your own.</p></div>
            <div><h3 className="footer-title">Navigate</h3><div className="footer-list">{['Home', 'Menu', 'About', 'Gallery', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</div></div>
            <div><h3 className="footer-title">Opening Hours</h3><div className="footer-list"><p>Monday–Friday<br />8:00 AM–10:00 PM</p><p>Saturday–Sunday<br />8:00 AM–11:00 PM</p></div></div>
            <div><h3 className="footer-title">Follow Along</h3><div className="footer-list"><a href="#instagram">Instagram</a><a href="#facebook">Facebook</a><a href="#pinterest">Pinterest</a></div></div>
          </div>
          <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2025 The Coffee Corner. All rights reserved.</p>
            <div className="flex gap-5"><a href="#privacy">Privacy</a><a href="#terms">Terms</a></div>
          </div>
        </div>
      </footer>
    </div>
  )
}
