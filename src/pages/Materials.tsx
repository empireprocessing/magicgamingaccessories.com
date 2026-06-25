import { Heart, ShieldCheck, Layers, Ruler, Droplets } from 'lucide-react';
import { products } from '../data/products';
import { useGo } from '../components/Layout';

export default function Materials() {
  const go = useGo();

  return (
    <div className="container mx-auto px-6 lg:px-8 py-16">
      <div className="text-center mb-14">
        <span className="block text-coral text-sm font-semibold tracking-[0.2em] uppercase mb-3">Full Transparency</span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-inkteal">Materials &amp; Care</h1>
        <div className="mt-5 h-1.5 w-16 bg-coral rounded-full mx-auto" />
        <p className="mt-6 text-lg text-inkteal/65 max-w-3xl mx-auto">
          You deserve to know exactly what your pet is sniffing, chewing and snoozing on. Every Pawnova accessory
          is built from durable, non-toxic, pet-safe materials. Below is the full breakdown of materials,
          dimensions and care for every product we make.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-6 mb-16 text-inkteal/70">
        <span className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm"><Heart className="w-5 h-5 text-teal" /> Non-toxic, pet-safe materials</span>
        <span className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm"><ShieldCheck className="w-5 h-5 text-teal" /> Durable &amp; thoughtfully tested</span>
      </div>

      <div className="space-y-12 max-w-4xl mx-auto">
        {products.map((p) => (
          <div key={p.slug} className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <div className="flex flex-col sm:flex-row gap-6 p-6 border-b border-mint">
              <button onClick={() => go(`/product/${p.slug}`)} className="bg-mint rounded-2xl w-full sm:w-32 h-32 flex-shrink-0 overflow-hidden">
                <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
              </button>
              <div>
                <h2 className="text-2xl font-bold text-inkteal">{p.name}</h2>
                <p className="text-inkteal/60 mt-1">{p.tagline}</p>
                <p className="text-inkteal/50 text-sm mt-2">{p.quantity} · {p.servings}</p>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-teal font-semibold uppercase tracking-widest text-sm mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4" /> Materials
                </h3>
                <p className="text-inkteal/75">{p.materials}</p>
              </div>

              <div>
                <h3 className="text-teal font-semibold uppercase tracking-widest text-sm mb-2 flex items-center gap-2">
                  <Ruler className="w-4 h-4" /> Dimensions
                </h3>
                <p className="text-inkteal/75">{p.dimensions}</p>
              </div>

              <div>
                <h3 className="text-teal font-semibold uppercase tracking-widest text-sm mb-2 flex items-center gap-2">
                  <Droplets className="w-4 h-4" /> Care instructions
                </h3>
                <p className="text-inkteal/75">{p.care}</p>
              </div>

              <div>
                <h3 className="text-inkteal/60 font-semibold uppercase tracking-widest text-sm mb-2">Available options</h3>
                <p className="text-inkteal/70">
                  {p.variants.map((v) => `${v.type}: ${v.options.join(', ')}`).join('  ·  ')}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-inkteal/50 text-sm max-w-3xl mx-auto mt-16">
        Specifications may vary slightly between batches, and colors may differ due to screen settings. As with
        any pet product, please supervise your pet during initial use and remove any item that becomes damaged.
      </p>
    </div>
  );
}
