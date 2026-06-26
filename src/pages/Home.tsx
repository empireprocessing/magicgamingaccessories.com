import { ShieldCheck, Truck, BadgeCheck, Zap, Sparkles, Gamepad2, Package, Trophy } from 'lucide-react';
import { products } from '../data/products';
import { useGo } from '../components/Layout';

function SectionHeading({ kicker, title }: { kicker?: string; title: string }) {
  return (
    <div className="text-center mb-14">
      {kicker && (
        <span className="block text-coral text-sm font-semibold tracking-[0.2em] uppercase mb-3">{kicker}</span>
      )}
      <h2 className="text-3xl md:text-5xl font-extrabold text-inkteal">{title}</h2>
      <div className="mt-5 h-1.5 w-16 bg-coral rounded-full mx-auto shadow-neoncyan" />
    </div>
  );
}

export default function Home() {
  const go = useGo();
  const hero = products[1]; // RGB Headset Stand + USB Hub (most popular)

  return (
    <div>
      {/* Hero — Archetype B: packshot LEFT, text + buttons RIGHT */}
      <section className="relative bg-night overflow-hidden">
        <div className="absolute -top-32 -left-24 w-[34rem] h-[34rem] rounded-full bg-teal/20 blur-[120px]" />
        <div className="absolute -bottom-40 -right-20 w-[34rem] h-[34rem] rounded-full bg-coral/20 blur-[120px]" />
        <div className="relative z-10 container mx-auto px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Packshot LEFT (second on mobile) */}
            <div className="order-2 md:order-1">
              <div className="relative rounded-[2rem] border border-teal/40 bg-surface2 p-5 shadow-neon">
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-teal/10 via-transparent to-coral/10 pointer-events-none" />
                <div className="rounded-3xl overflow-hidden bg-night2 aspect-square">
                  <img src={hero.images[0]} alt={hero.name} className="w-full h-full object-cover" />
                </div>
                <span className="absolute -top-3 left-6 bg-coral text-[#0B0B12] text-[11px] font-bold tracking-wide px-3 py-1 rounded-full shadow-neoncyan uppercase">
                  Most Popular
                </span>
              </div>
            </div>

            {/* Text + buttons RIGHT (first on mobile) */}
            <div className="order-1 md:order-2 animate-fade-in-up">
              <span className="inline-flex items-center gap-2 bg-surface2 text-coral text-sm font-semibold px-4 py-1.5 rounded-full border border-coral/30">
                <Sparkles className="w-4 h-4" /> RGB gaming accessories
              </span>
              <h1 className="mt-5 font-display text-4xl md:text-6xl leading-[1.05] text-inkteal font-extrabold uppercase">
                Light up your <span className="text-teal drop-shadow-[0_0_14px_rgba(176,38,255,0.6)]">battlestation</span>.
              </h1>
              <p className="mt-6 text-lg text-inkteal/70 leading-relaxed max-w-md">
                RGB headset stands with built-in USB hubs, dual controller charging docks and oversized
                RGB desk mats — gear engineered to make your setup glow and play cleaner.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => go('/shop')}
                  className="px-9 py-3.5 bg-coral text-[#0B0B12] font-bold rounded-full shadow-neoncyan hover:bg-coraldark transition-colors"
                >
                  Shop the Collection
                </button>
                <button
                  onClick={() => go('/materials')}
                  className="px-9 py-3.5 bg-surface2 text-inkteal font-semibold rounded-full border border-teal/40 hover:border-teal hover:text-teal transition-colors"
                >
                  Specs &amp; Care
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-surface border-y border-line">
        <div className="container mx-auto px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: ShieldCheck, label: 'Secure Checkout', sub: 'Encrypted payment' },
            { icon: BadgeCheck, label: '30-Day Returns', sub: 'From the day you receive' },
            { icon: Truck, label: 'Free USPS Shipping', sub: 'Tracked delivery' },
            { icon: Zap, label: 'RGB-Lit Gear', sub: 'USB powered & plug-and-play' },
          ].map((t) => (
            <div key={t.label} className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-12 h-12 rounded-2xl bg-night2 border border-teal/30 flex items-center justify-center flex-shrink-0">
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
          <div className="rounded-3xl overflow-hidden border border-teal/30 shadow-neon">
            <img src="/product4-c.jpeg" alt="An RGB Gaming Desk Mat XXL glowing across a dark battlestation" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="text-coral text-sm font-semibold tracking-[0.2em] uppercase">The Magic Gaming Way</span>
            <h2 className="mt-4 text-3xl md:text-5xl text-inkteal font-extrabold leading-tight">
              Built to play. Tuned to glow.
            </h2>
            <p className="mt-6 text-lg text-inkteal/70 leading-relaxed">
              Every Magic Gaming accessory starts with one question: will it make your setup play better and
              look harder? We obsess over solid builds, clean cable routing and vivid RGB lighting that solve
              real battlestation problems — desk clutter, dead controllers, tangled wires and dull setups.
            </p>
            <p className="mt-4 text-lg text-inkteal/70 leading-relaxed">
              The result is a tight, carefully curated lineup that levels up your desk and looks unreal on stream.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="container mx-auto px-6 lg:px-8 py-12">
        <SectionHeading kicker="The Collection" title="Gear up your setup" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p) => (
            <button key={p.slug} onClick={() => go(`/product/${p.slug}`)} className="group text-center block">
              <div className="bg-surface rounded-3xl p-4 relative border border-line group-hover:border-teal/50 transition-colors">
                {p.mostPopular && (
                  <span className="absolute top-4 right-4 z-10 bg-coral text-[#0B0B12] text-[11px] font-bold tracking-wide px-3 py-1 rounded-full uppercase">
                    Most Popular
                  </span>
                )}
                <div className="bg-night2 rounded-2xl h-64 flex items-center justify-center overflow-hidden">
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
      <section className="bg-surface border-y border-line mt-20">
        <div className="container mx-auto px-6 lg:px-8 py-24">
          <SectionHeading kicker="Why Gamers Choose Us" title="Three steps to a glow-up" />
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: Gamepad2, n: '01', t: 'Pick your gear', d: 'Choose the stand, dock or mat that fits your battlestation — from a single headset hook to a full RGB desk mat.' },
              { icon: Package, n: '02', t: 'Plug & play', d: 'Everything arrives ready to go in the box. Mount it, plug in the USB and pick your RGB mode — done in minutes.' },
              { icon: Trophy, n: '03', t: 'Dominate in style', d: 'Less clutter, charged controllers and a setup that glows — cleaner play and a battlestation worth showing off.' },
            ].map((s) => (
              <div key={s.n} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-night2 border border-teal/30 mb-5">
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
        <div className="relative overflow-hidden bg-surface2 border border-teal/40 rounded-[2.5rem] px-8 py-16 text-center shadow-neon">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] rounded-full bg-teal/20 blur-[110px]" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-inkteal">Level up your setup today.</h2>
            <p className="mt-5 text-lg text-inkteal/75 max-w-xl mx-auto">
              Join thousands of gamers upgrading their battlestation. Free tracked USPS shipping on every order.
            </p>
            <button
              onClick={() => go('/shop')}
              className="mt-9 px-10 py-3.5 bg-coral text-[#0B0B12] font-bold rounded-full shadow-neoncyan hover:bg-coraldark transition-colors"
            >
              Explore the Collection
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
