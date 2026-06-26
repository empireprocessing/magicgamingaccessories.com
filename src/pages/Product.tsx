import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Minus, Plus, ShieldCheck, Truck, RotateCcw, Zap, ChevronDown, Check, Package, AlertCircle } from 'lucide-react';
import { getProductBySlug, products } from '../data/products';
import { reviewsBySlug } from '../data/reviews';
import { useGo } from '../components/Layout';
import { useCart } from '../context/CartContext';

function Stars({ rating, className = '' }: { rating: number; className?: string }) {
  return (
    <span className={`inline-flex ${className}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`w-4 h-4 ${i <= rating ? 'text-coral fill-coral' : 'text-inkteal/20'}`} />
      ))}
    </span>
  );
}

export default function Product() {
  const { slug } = useParams();
  const go = useGo();
  const { add } = useCart();
  const product = getProductBySlug(slug || '');
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  // default-select the first option of every variant
  const [selected, setSelected] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    product?.variants.forEach((v) => { init[v.type] = v.options[0]; });
    return init;
  });

  if (!product) {
    return (
      <div className="container mx-auto px-6 py-32 text-center">
        <h1 className="text-3xl font-bold text-inkteal">Product not found</h1>
        <button onClick={() => go('/shop')} className="mt-6 px-8 py-3 bg-coral text-[#0B0B12] font-semibold rounded-full">Back to Shop</button>
      </div>
    );
  }

  const reviews = reviewsBySlug[product.slug] || [];
  const avg = reviews.length ? reviews.reduce((n, r) => n + r.rating, 0) / reviews.length : 0;
  const allChosen = product.variants.every((v) => selected[v.type]);

  const faqs = [
    { q: 'How is it powered and set up?', a: 'Every Magic Gaming accessory is built for a clean plug-and-play setup. Powered items run off a single USB cable, and everything you need is in the box — check the "What\'s in the box" list and the included instructions.' },
    { q: 'What options are available?', a: `This product comes in ${product.variants.map((v) => `${v.type.toLowerCase()}s: ${v.options.join(', ')}`).join('; ')}. Choose your options above before adding to cart.` },
    { q: 'How do I clean it?', a: product.care },
    { q: 'Is it compatible with my gear?', a: 'Our accessories are designed for universal compatibility with most gaming setups. Check the specifications panel above for the exact fit, ports and platform support of this particular product.' },
    { q: 'What is your return policy?', a: 'We offer a 30-day return window from the date you receive your order. Contact us for an RMA and we’ll make it right.' },
  ];

  return (
    <div className="container mx-auto px-6 lg:px-8 py-12">
      <button onClick={() => go('/shop')} className="text-inkteal/60 hover:text-teal font-medium text-sm mb-8">
        ← Back to Shop
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          <div className="bg-surface rounded-3xl p-4 shadow-sm">
            <div className="bg-mint rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
              <img src={product.images[active]} alt={product.name} className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3 mt-4">
            {product.images.map((img, i) => (
              <button
                key={img}
                onClick={() => setActive(i)}
                className={`rounded-2xl p-1 bg-surface aspect-square overflow-hidden border-2 ${active === i ? 'border-teal' : 'border-transparent hover:border-teal/30'}`}
              >
                <div className="bg-mint rounded-xl w-full h-full overflow-hidden">
                  <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-inkteal leading-tight">{product.name}</h1>
          <p className="mt-3 text-lg text-inkteal/65">{product.tagline}</p>

          {reviews.length > 0 && (
            <div className="mt-4 flex items-center gap-3">
              <Stars rating={Math.round(avg)} />
              <span className="text-inkteal/55 text-sm">{avg.toFixed(1)} · {reviews.length} reviews</span>
            </div>
          )}

          <p className="mt-6 text-3xl font-extrabold text-teal">{product.priceFormatted}</p>
          <p className="mt-1 text-inkteal/55">{product.quantity} · {product.servings}</p>

          <p className="mt-6 text-inkteal/80 text-lg leading-relaxed">{product.short}</p>

          {/* Variant selectors */}
          <div className="mt-8 space-y-5">
            {product.variants.map((v) => (
              <div key={v.type}>
                <p className="text-sm font-semibold text-inkteal mb-2">
                  {v.type}: <span className="text-inkteal/60 font-normal">{selected[v.type]}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {v.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelected((s) => ({ ...s, [v.type]: opt }))}
                      className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-colors ${
                        selected[v.type] === opt
                          ? 'bg-teal text-white border-teal'
                          : 'bg-surface text-inkteal/70 border-line hover:border-teal/40'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Qty + add */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center bg-surface rounded-full border border-line">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-3 text-inkteal/60 hover:text-teal" aria-label="Decrease quantity">
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-5 py-3 text-inkteal font-semibold min-w-[3rem] text-center">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-4 py-3 text-inkteal/60 hover:text-teal" aria-label="Increase quantity">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => allChosen && add(product.slug, qty)}
              disabled={!allChosen}
              className="flex-1 min-w-[12rem] px-8 py-4 bg-coral text-[#0B0B12] font-semibold rounded-full shadow-lg shadow-coral/25 hover:bg-coraldark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
          </div>
          <button
            onClick={() => { if (allChosen) { add(product.slug, qty); go('/checkout'); } }}
            disabled={!allChosen}
            className="mt-3 w-full px-8 py-4 bg-surface text-teal font-semibold rounded-full border-2 border-teal hover:bg-teal hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Buy It Now
          </button>

          {/* Reassurance */}
          <div className="mt-8 grid grid-cols-2 gap-4 text-inkteal/65 text-sm">
            <span className="flex items-center gap-2"><Truck className="w-4 h-4 text-teal" /> Free tracked USPS shipping</span>
            <span className="flex items-center gap-2"><RotateCcw className="w-4 h-4 text-teal" /> 30-day returns</span>
            <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-teal" /> Secure encrypted checkout</span>
            <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-teal" /> Plug-and-play setup</span>
          </div>

          {/* Benefits */}
          <div className="mt-8 border-t border-line pt-6">
            <h3 className="text-inkteal font-bold text-xl mb-3">Why you’ll love it</h3>
            <ul className="space-y-2">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-inkteal/75">
                  <Check className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Description + specs */}
      <div className="grid md:grid-cols-3 gap-12 mt-20">
        <div className="md:col-span-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-inkteal mb-4">The Details</h2>
          <p className="text-inkteal/75 text-lg leading-relaxed">{product.description}</p>

          <h3 className="text-2xl font-bold text-inkteal mt-10 mb-4">Specifications</h3>
          <div className="bg-surface rounded-2xl overflow-hidden shadow-sm">
            {product.specs.map((sp) => (
              <div key={sp.label} className="px-5 py-3 border-b border-line last:border-0 flex justify-between gap-4">
                <span className="text-inkteal/60">{sp.label}</span>
                <span className="text-inkteal font-medium text-right">{sp.value}</span>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-bold text-inkteal mt-10 mb-3 flex items-center gap-2">
            <Package className="w-6 h-6 text-teal" /> What’s in the box
          </h3>
          <ul className="space-y-2">
            {product.inBox.map((b) => (
              <li key={b} className="flex items-center gap-3 text-inkteal/75">
                <Check className="w-5 h-5 text-teal flex-shrink-0" /> {b}
              </li>
            ))}
          </ul>

          <h3 className="text-2xl font-bold text-inkteal mt-10 mb-3">Care instructions</h3>
          <p className="text-inkteal/70 leading-relaxed">{product.care}</p>
          <button onClick={() => go('/materials')} className="mt-4 inline-flex text-teal hover:text-tealdark font-semibold text-sm border-b-2 border-teal pb-0.5">
            Full materials &amp; care details →
          </button>
        </div>

        <aside>
          <div className="bg-surface rounded-3xl p-6 shadow-sm sticky top-28">
            <h3 className="text-inkteal font-bold text-xl mb-4">At a glance</h3>
            <dl className="space-y-3 text-inkteal/75">
              <div className="flex justify-between gap-4"><dt className="text-inkteal/50">Type</dt><dd>{product.format}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-inkteal/50">Includes</dt><dd className="text-right">{product.quantity}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-inkteal/50">Best for</dt><dd className="text-right">{product.servings}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-inkteal/50">Ships from</dt><dd>USA</dd></div>
            </dl>
            <ul className="mt-5 pt-5 border-t border-line space-y-2 text-inkteal/75 text-sm">
              {product.features.map((f) => (
                <li key={f} className="flex items-center gap-2"><Check className="w-4 h-4 text-teal" /> {f}</li>
              ))}
            </ul>
            <p className="mt-5 pt-5 border-t border-line text-inkteal/50 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-coral flex-shrink-0 mt-0.5" />
              Colors may differ slightly due to screen settings; specifications may vary slightly.
            </p>
          </div>
        </aside>
      </div>

      {/* FAQ */}
      <div className="mt-20 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-extrabold text-inkteal mb-6">Frequently Asked</h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="bg-surface rounded-2xl px-5 shadow-sm">
              <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="w-full flex items-center justify-between py-5 text-left">
                <span className="text-inkteal font-semibold">{f.q}</span>
                <ChevronDown className={`w-5 h-5 text-teal transition-transform ${faqOpen === i ? 'rotate-180' : ''}`} />
              </button>
              {faqOpen === i && <p className="pb-5 text-inkteal/65 leading-relaxed">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <div className="mt-20">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-inkteal">What Gamers Say</h2>
            <div className="flex items-center gap-2">
              <Stars rating={Math.round(avg)} />
              <span className="text-inkteal/55 text-sm">{avg.toFixed(1)} / 5</span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((r) => (
              <div key={r.name + r.date} className="bg-surface rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <Stars rating={r.rating} />
                  <span className="text-inkteal/45 text-sm">{r.date}</span>
                </div>
                <h4 className="mt-3 text-inkteal font-bold text-lg">{r.title}</h4>
                <p className="mt-2 text-inkteal/65 leading-relaxed">{r.body}</p>
                <p className="mt-4 text-inkteal/75 text-sm flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-teal/15 text-teal flex items-center justify-center text-xs font-semibold">
                    {r.name.charAt(0)}
                  </span>
                  {r.name} · <span className="text-teal">Verified Buyer</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related */}
      <div className="mt-24">
        <h2 className="text-2xl md:text-3xl font-extrabold text-inkteal mb-8 text-center">You May Also Like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {products.filter((p) => p.slug !== product.slug).map((p) => (
            <button key={p.slug} onClick={() => go(`/product/${p.slug}`)} className="group text-center">
              <div className="bg-surface rounded-3xl p-3 shadow-sm hover:shadow-xl hover:shadow-teal/10 transition-shadow">
                <div className="bg-mint rounded-2xl h-52 overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
              <h3 className="mt-4 text-inkteal font-bold">{p.name}</h3>
              <p className="text-teal font-semibold">{p.priceFormatted}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
