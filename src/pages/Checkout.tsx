import { useState, type FormEvent } from 'react';
import { Lock, CheckCircle2 } from 'lucide-react';
import { useGo } from '../components/Layout';
import { useCart } from '../context/CartContext';
import { STORE } from '../data/products';
import { VisaIcon, MastercardIcon, AmexIcon, DiscoverIcon, CvcIcon } from '../components/PaymentIcons';

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-line bg-surface text-inkteal focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30 placeholder:text-inkteal/35';
const labelClass = 'block text-sm font-semibold text-inkteal/80 mb-2';

function AddressFields({ prefix }: { prefix: string }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="sm:col-span-2"><label className={labelClass}>Full Name</label><input required name={`${prefix}-name`} className={inputClass} placeholder="Jane Doe" /></div>
      <div className="sm:col-span-2"><label className={labelClass}>Address</label><input required name={`${prefix}-address`} className={inputClass} placeholder="123 Main St" /></div>
      <div><label className={labelClass}>Apartment / Suite</label><input name={`${prefix}-apt`} className={inputClass} placeholder="Optional" /></div>
      <div><label className={labelClass}>City</label><input required name={`${prefix}-city`} className={inputClass} placeholder="City" /></div>
      <div><label className={labelClass}>State / Province</label><input required name={`${prefix}-state`} className={inputClass} placeholder="State" /></div>
      <div><label className={labelClass}>ZIP / Postal Code</label><input required name={`${prefix}-zip`} className={inputClass} placeholder="00000" /></div>
      <div className="sm:col-span-2">
        <label className={labelClass}>Country</label>
        <select required name={`${prefix}-country`} className={inputClass}>
          <option value="">Select Country</option>
          <option value="US">United States</option>
          <option value="CA">Canada</option>
        </select>
      </div>
    </div>
  );
}

export default function Checkout() {
  const go = useGo();
  const { items, subtotal, count, clear } = useCart();
  const [sameAsBilling, setSameAsBilling] = useState(true);
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!agreed) return;
    setSubmitted(true);
    clear();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (submitted) {
    return (
      <div className="container mx-auto px-6 py-28 text-center max-w-xl">
        <CheckCircle2 className="w-16 h-16 text-teal mx-auto" />
        <h1 className="mt-6 text-3xl md:text-4xl font-extrabold text-inkteal">Thank you for your order</h1>
        <p className="mt-4 text-inkteal/70 text-lg">
          Your order has been received. A confirmation and tracking number will be sent to your email.
          Products are shipped within 3–5 business days via USPS.
        </p>
        <button onClick={() => go('/')} className="mt-8 px-10 py-3.5 bg-coral text-[#0B0B12] font-semibold rounded-full shadow-lg shadow-coral/25 hover:bg-coraldark transition-colors">
          Back to Home
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-6 py-28 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-inkteal">Your cart is empty</h1>
        <button onClick={() => go('/shop')} className="mt-8 px-10 py-3.5 bg-coral text-[#0B0B12] font-semibold rounded-full hover:bg-coraldark transition-colors">Shop Now</button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 lg:px-8 py-16">
      <h1 className="text-3xl md:text-5xl font-extrabold text-inkteal mb-10">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          {/* Contact */}
          <section className="bg-surface rounded-3xl p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-inkteal mb-5">Contact</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className={labelClass}>Email</label><input required type="email" name="email" className={inputClass} placeholder="you@email.com" /></div>
              <div><label className={labelClass}>Phone</label><input required type="tel" name="phone" className={inputClass} placeholder="(555) 555-5555" /></div>
            </div>
          </section>

          {/* Billing */}
          <section className="bg-surface rounded-3xl p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-inkteal mb-5">Billing Address</h2>
            <AddressFields prefix="billing" />
          </section>

          {/* Delivery */}
          <section className="bg-surface rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-extrabold text-inkteal">Delivery Address</h2>
            </div>
            <label className="flex items-center gap-3 mb-5 text-inkteal/80 cursor-pointer">
              <input type="checkbox" checked={sameAsBilling} onChange={(e) => setSameAsBilling(e.target.checked)} className="w-4 h-4 accent-teal" />
              Same as billing address
            </label>
            {!sameAsBilling && <AddressFields prefix="delivery" />}
          </section>

          {/* Payment */}
          <section className="bg-surface rounded-3xl p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-inkteal mb-2">Payment</h2>
            <p className="text-inkteal/65 mb-5">Billed as <span className="text-inkteal font-semibold">{STORE.domain}</span></p>

            <div className="space-y-4">
              <div>
                <label className={labelClass}>Card Number</label>
                <div className="relative">
                  <input required name="card" inputMode="numeric" className={`${inputClass} pr-36`} placeholder="1234 5678 9012 3456" />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <VisaIcon width={40} height={25} />
                    <MastercardIcon width={40} height={25} />
                    <AmexIcon width={40} height={25} />
                    <DiscoverIcon width={40} height={25} />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Expiration Date (MM/YY)</label>
                  <input required name="exp" className={inputClass} placeholder="MM/YY" />
                </div>
                <div>
                  <label className={`${labelClass} flex items-center gap-2`}>Security Code <CvcIcon width={24} height={16} /></label>
                  <input required name="cvc" inputMode="numeric" className={inputClass} placeholder="CVC" />
                </div>
              </div>
            </div>
            <p className="mt-4 text-inkteal/55 text-sm flex items-center gap-2">
              <Lock className="w-4 h-4 text-teal" /> Your payment information is encrypted and secure. We never store your card details.
            </p>
          </section>

          {/* Legal checkbox */}
          <section className="pt-2">
            <label className="flex items-start gap-3 text-inkteal/80 cursor-pointer">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="w-5 h-5 mt-0.5 accent-teal flex-shrink-0" />
              <span className="text-sm leading-relaxed">
                I am 18 years or older and agree to the{' '}
                <button type="button" onClick={() => go('/terms-of-purchase')} className="text-teal underline">Terms of Purchase</button>,{' '}
                <button type="button" onClick={() => go('/terms-conditions')} className="text-teal underline">Terms &amp; Conditions</button>,{' '}
                <button type="button" onClick={() => go('/shipping-policy')} className="text-teal underline">Shipping Policy</button>,{' '}
                <button type="button" onClick={() => go('/return-policy')} className="text-teal underline">Return Policy</button>,{' '}
                <button type="button" onClick={() => go('/refund-policy')} className="text-teal underline">Refund Policy</button>, and{' '}
                <button type="button" onClick={() => go('/privacy-policy')} className="text-teal underline">Privacy Policy</button>.
              </span>
            </label>
            <p className="mt-4 text-inkteal/50 text-xs leading-relaxed">
              I agree to pay the total amount provided on the checkout page (free shipping via USPS). To cancel
              your order, please call our customer service team CST Mon–Fri (9am–5pm) at {STORE.phone} or email{' '}
              {STORE.email}. For guidelines on returns and cancellations please visit our Terms &amp; Conditions
              page for instructions on returning a product or canceling an order. Your credit card will be billed
              with the following descriptor: {STORE.domain}. This is how the charge will appear on the cardholder’s
              billing statement. Products will be shipped in 3–5 business days via USPS.*
            </p>
          </section>
        </div>

        {/* Summary */}
        <div>
          <div className="bg-surface rounded-3xl p-6 shadow-sm sticky top-28">
            <h2 className="text-2xl font-extrabold text-inkteal mb-5">Order Summary</h2>
            <div className="space-y-4 border-b border-line pb-5">
              {items.map((item) => (
                <div key={item.slug} className="flex gap-3">
                  <div className="bg-mint rounded-xl w-16 h-16 flex-shrink-0 overflow-hidden">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-inkteal text-sm font-medium leading-tight">{item.product.name}</p>
                    <p className="text-inkteal/50 text-xs">Qty {item.qty}</p>
                  </div>
                  <p className="text-inkteal text-sm font-medium">${item.lineTotal.toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3 text-inkteal/75 py-5 border-b border-line">
              <div className="flex justify-between"><span className="text-inkteal/55">Subtotal ({count} items)</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-inkteal/55">Shipping</span><span className="text-teal font-semibold">Free</span></div>
            </div>
            <div className="flex justify-between py-5 text-xl font-extrabold text-inkteal">
              <span>Total</span><span>${subtotal.toFixed(2)}</span>
            </div>
            <button
              type="submit"
              disabled={!agreed}
              className="w-full px-8 py-4 bg-coral text-[#0B0B12] font-semibold rounded-full shadow-lg shadow-coral/25 hover:bg-coraldark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Place Order · ${subtotal.toFixed(2)}
            </button>
            <p className="mt-4 text-inkteal/50 text-xs text-center flex items-center justify-center gap-2">
              <Lock className="w-3 h-3" /> Secure 256-bit SSL encrypted payment
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
