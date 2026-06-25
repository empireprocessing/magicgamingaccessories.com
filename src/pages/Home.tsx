import { ShieldCheck, Truck, BadgeCheck, Heart, Sparkles, PawPrint, Bone, Smile } from 'lucide-react';
import { products } from '../data/products';
import { useGo } from '../components/Layout';

function SectionHeading({ kicker, title }: { kicker?: string; title: string }) {
  return (
    <div className="text-center mb-14">
      {kicker && (
        <span className="block text-coral text-sm font-semibold tracking-[0.2em] uppercase mb-3">{kicker}</span>
      )}
      <h2 className="text-3xl md:text-5xl font-extrabold text-inkteal">{title}</h2>
      <div className="mt-5 h-1.5 w-16 bg-coral rounded-full mx-auto" />
    </div>
  );
}

export default function Home() {
  const go = useGo();

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[82vh] flex items-center bg-mint overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/Herophoto.jpeg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-mint via-mint/85 to-transparent" />
        <div className="relative z-10 container mx-auto px-6 lg:px-8">
          <div className="max-w-xl animate-fade-in-up">
            <span className="inline-flex items-center gap-2 bg-white text-teal text-sm font-semibold px-4 py-1.5 rounded-full shadow-sm">
              <Sparkles className="w-4 h-4" /> Fun, innovative pet accessories
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl leading-[1.05] text-inkteal font-extrabold">
              Happier pets, <span className="text-teal">happier</span> homes.
            </h1>
            <p className="mt-6 text-lg text-inkteal/70 leading-relaxed max-w-md">
              Smart feeders, brain-boosting toys, snuggly orthopedic beds and clever enrichment mats —
              thoughtfully designed accessories that keep your dog or cat busy, healthy and spoiled.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={() => go('/shop')}
                className="px-9 py-3.5 bg-coral text-white font-semibold rounded-full shadow-lg shadow-coral/30 hover:bg-coraldark transition-colors"
              >
                Shop the Collection
              </button>
              <button
                onClick={() => go('/materials')}
                className="px-9 py-3.5 bg-white text-teal font-semibold rounded-full shadow-sm hover:text-tealdark transition-colors"
              >
                Materials &amp; Care
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-white">
        <div className="container mx-auto px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: ShieldCheck, label: 'Secure Checkout', sub: 'Encrypted payment' },
            { icon: BadgeCheck, label: '30-Day Returns', sub: 'From the day you receive' },
            { icon: Truck, label: 'Free USPS Shipping', sub: 'Tracked delivery' },
            { icon: Heart, label: 'Pet-Safe Materials', sub: 'Non-toxic & durable' },
          ].map((t) => (
            <div key={t.label} className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-12 h-12 rounded-2xl bg-mint flex items-center justify-center flex-shrink-0">
                <t.icon className="w-6 h-6 text-teal" />
              </div>
              <div>
                <p className="text-inkteal font-semibold text-base leading-tight">{t.label}</p>
                <p className="text-inkteal/50 text-sm">{t.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand story */}
      <section className="container mx-auto px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div className="rounded-3xl overflow-hidden shadow-xl shadow-teal/10">
            <img src="/product4-c.jpeg" alt="A happy dog resting on a Pawnova CloudRest orthopedic bed" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="text-coral text-sm font-semibold tracking-[0.2em] uppercase">The Pawnova Way</span>
            <h2 className="mt-4 text-3xl md:text-5xl text-inkteal font-extrabold leading-tight">
              Designed for play. Built for love.
            </h2>
            <p className="mt-6 text-lg text-inkteal/70 leading-relaxed">
              Every Pawnova accessory starts with one question: will it make a pet’s day better? We obsess over
              durable, non-toxic, pet-safe materials and clever designs that solve real problems — boredom, fast
              eating, missed mealtimes and achy joints — all wrapped in cheerful, modern style.
            </p>
            <p className="mt-4 text-lg text-inkteal/70 leading-relaxed">
              The result is a small, carefully curated collection your dog or cat will actually love, and that
              looks right at home in yours.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="container mx-auto px-6 lg:px-8 py-12">
        <SectionHeading kicker="The Collection" title="Made to make tails wag" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p) => (
            <button key={p.slug} onClick={() => go(`/product/${p.slug}`)} className="group text-center block">
              <div className="bg-white rounded-3xl p-4 relative shadow-sm hover:shadow-xl hover:shadow-teal/10 transition-shadow">
                {p.mostPopular && (
                  <span className="absolute top-4 right-4 z-10 bg-coral text-white text-[11px] font-semibold tracking-wide px-3 py-1 rounded-full">
                    Most Loved
                  </span>
                )}
                <div className="bg-mint rounded-2xl h-64 flex items-center justify-center overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <h3 className="mt-5 text-lg font-bold text-inkteal">{p.name}</h3>
              <p className="mt-1 text-inkteal/60 text-sm">{p.tagline}</p>
              <p className="mt-2 text-teal font-bold text-lg">{p.priceFormatted}</p>
            </button>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white mt-20">
        <div className="container mx-auto px-6 lg:px-8 py-24">
          <SectionHeading kicker="Why Pet Parents Love Us" title="Three steps to a spoiled pet" />
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: PawPrint, n: '01', t: 'Pick the fun', d: 'Choose the toy, feeder, mat or bed that fits your pet — from playful puppies to sleepy seniors.' },
              { icon: Bone, n: '02', t: 'Unbox & play', d: 'Everything arrives ready to go in the box. Fill, plug in or fluff up, and let the fun begin.' },
              { icon: Smile, n: '03', t: 'Watch them thrive', d: 'Less boredom, healthier mealtimes and cozier rest — happier pets, and a happier you.' },
            ].map((s) => (
              <div key={s.n} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-mint mb-5">
                  <s.icon className="w-7 h-7 text-teal" />
                </div>
                <p className="text-coral font-bold">{s.n}</p>
                <h3 className="mt-1 text-2xl font-bold text-inkteal">{s.t}</h3>
                <p className="mt-3 text-inkteal/65 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 lg:px-8 py-24">
        <div className="bg-teal rounded-[2.5rem] px-8 py-16 text-center text-white shadow-xl shadow-teal/20">
          <h2 className="text-3xl md:text-5xl font-extrabold">Treat your best friend today.</h2>
          <p className="mt-5 text-lg text-white/85 max-w-xl mx-auto">
            Join thousands of happy pet parents. Free tracked USPS shipping on every order.
          </p>
          <button
            onClick={() => go('/shop')}
            className="mt-9 px-10 py-3.5 bg-white text-teal font-semibold rounded-full hover:bg-mint transition-colors"
          >
            Explore the Collection
          </button>
        </div>
      </section>
    </div>
  );
}
