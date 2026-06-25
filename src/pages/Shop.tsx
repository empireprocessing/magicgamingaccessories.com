import { ShieldCheck, Truck, BadgeCheck } from 'lucide-react';
import { products } from '../data/products';
import { useGo } from '../components/Layout';
import { useCart } from '../context/CartContext';

export default function Shop() {
  const go = useGo();
  const { add } = useCart();

  return (
    <div className="container mx-auto px-6 lg:px-8 py-16">
      <div className="text-center mb-14">
        <span className="block text-coral text-sm font-semibold tracking-[0.2em] uppercase mb-3">The Collection</span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-inkteal">Shop Pawnova</h1>
        <div className="mt-5 h-1.5 w-16 bg-coral rounded-full mx-auto" />
        <p className="mt-6 text-lg text-inkteal/65 max-w-2xl mx-auto">
          Four clever accessories for happier, healthier pets — from an interactive treat ball to a
          memory-foam orthopedic bed.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-6 mb-14 text-inkteal/70">
        <span className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm"><ShieldCheck className="w-5 h-5 text-teal" /> Secure checkout</span>
        <span className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm"><BadgeCheck className="w-5 h-5 text-teal" /> 30-day returns</span>
        <span className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm"><Truck className="w-5 h-5 text-teal" /> Free tracked USPS shipping</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((p) => (
          <div key={p.slug} className="group flex flex-col bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl hover:shadow-teal/10 transition-shadow">
            <button onClick={() => go(`/product/${p.slug}`)} className="text-left">
              <div className="relative">
                {p.mostPopular && (
                  <span className="absolute top-3 right-3 z-10 bg-coral text-white text-[11px] font-semibold tracking-wide px-3 py-1 rounded-full">
                    Most Loved
                  </span>
                )}
                <div className="bg-mint rounded-2xl h-64 flex items-center justify-center overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
              <h2 className="mt-5 text-lg font-bold text-inkteal">{p.name}</h2>
              <p className="mt-1 text-inkteal/55 text-sm">{p.quantity} · {p.format}</p>
              <p className="mt-2 text-teal font-bold text-lg">{p.priceFormatted}</p>
            </button>
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => add(p.slug)}
                className="flex-1 px-4 py-3 bg-coral text-white font-semibold text-sm rounded-full hover:bg-coraldark transition-colors"
              >
                Add to Cart
              </button>
              <button
                onClick={() => go(`/product/${p.slug}`)}
                className="px-4 py-3 bg-mint text-teal font-semibold text-sm rounded-full hover:bg-teal hover:text-white transition-colors"
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
