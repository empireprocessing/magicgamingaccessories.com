import { Minus, Plus, Trash2, ShieldCheck, Truck } from 'lucide-react';
import { useGo } from '../components/Layout';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const go = useGo();
  const { items, subtotal, setQty, remove, count } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-6 py-28 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-inkteal">Your cart is empty</h1>
        <p className="mt-4 text-inkteal/65 text-lg">Let’s find some gear to level up your battlestation.</p>
        <button onClick={() => go('/shop')} className="mt-8 px-10 py-3.5 bg-coral text-[#0B0B12] font-semibold rounded-full shadow-lg shadow-coral/25 hover:bg-coraldark transition-colors">
          Shop the Collection
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 lg:px-8 py-16">
      <h1 className="text-3xl md:text-5xl font-extrabold text-inkteal mb-10">Your Cart</h1>
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.slug} className="flex gap-5 bg-surface rounded-3xl p-4 shadow-sm">
              <button onClick={() => go(`/product/${item.slug}`)} className="bg-mint rounded-2xl w-28 h-28 flex-shrink-0 overflow-hidden">
                <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
              </button>
              <div className="flex-1">
                <div className="flex justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-inkteal">{item.product.name}</h2>
                    <p className="text-inkteal/55 text-sm">{item.product.quantity} · {item.product.format}</p>
                  </div>
                  <button onClick={() => remove(item.slug)} className="text-inkteal/40 hover:text-coral" aria-label="Remove">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center bg-mint rounded-full">
                    <button onClick={() => setQty(item.slug, item.qty - 1)} className="px-3 py-2 text-inkteal/60 hover:text-teal" aria-label="Decrease"><Minus className="w-4 h-4" /></button>
                    <span className="px-4 text-inkteal font-semibold">{item.qty}</span>
                    <button onClick={() => setQty(item.slug, item.qty + 1)} className="px-3 py-2 text-inkteal/60 hover:text-teal" aria-label="Increase"><Plus className="w-4 h-4" /></button>
                  </div>
                  <p className="text-xl font-bold text-inkteal">${item.lineTotal.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
          <button onClick={() => go('/shop')} className="text-inkteal/60 hover:text-teal font-medium text-sm">← Continue shopping</button>
        </div>

        {/* Summary */}
        <div>
          <div className="bg-surface rounded-3xl p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-inkteal mb-5">Order Summary</h2>
            <div className="space-y-3 text-inkteal/75 border-b border-line pb-5">
              <div className="flex justify-between"><span className="text-inkteal/55">Subtotal ({count} items)</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-inkteal/55">Shipping</span><span className="text-teal font-semibold">Free</span></div>
            </div>
            <div className="flex justify-between py-5 text-xl font-extrabold text-inkteal">
              <span>Total</span><span>${subtotal.toFixed(2)}</span>
            </div>
            <button onClick={() => go('/checkout')} className="w-full px-8 py-4 bg-coral text-[#0B0B12] font-semibold rounded-full shadow-lg shadow-coral/25 hover:bg-coraldark transition-colors">
              Proceed to Checkout
            </button>
            <div className="mt-5 space-y-2 text-inkteal/65 text-sm">
              <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-teal" /> Secure encrypted checkout</span>
              <span className="flex items-center gap-2"><Truck className="w-4 h-4 text-teal" /> Free tracked USPS shipping</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
