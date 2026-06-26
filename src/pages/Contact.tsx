import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { STORE } from '../data/products';

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-line bg-surface text-inkteal focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30 placeholder:text-inkteal/35';
const labelClass = 'block text-sm font-semibold text-inkteal/80 mb-2';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="container mx-auto px-6 lg:px-8 py-16">
      <div className="text-center mb-14">
        <span className="block text-coral text-sm font-semibold tracking-[0.2em] uppercase mb-3">We’re Here to Help</span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-inkteal">Contact Us</h1>
        <div className="mt-5 h-1.5 w-16 bg-coral rounded-full mx-auto" />
        <p className="mt-6 text-lg text-inkteal/65 max-w-2xl mx-auto">
          Questions about your order, a product, or which accessory is right for your setup? Our team replies within 24 hours.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Info */}
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-mint flex items-center justify-center flex-shrink-0"><Mail className="w-5 h-5 text-teal" /></div>
            <div>
              <h3 className="text-inkteal font-bold text-lg">Email</h3>
              <a href={`mailto:${STORE.email}`} className="text-inkteal/65 hover:text-teal break-all">{STORE.email}</a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-mint flex items-center justify-center flex-shrink-0"><Phone className="w-5 h-5 text-teal" /></div>
            <div>
              <h3 className="text-inkteal font-bold text-lg">Phone</h3>
              <a href={`tel:${STORE.phoneRaw}`} className="text-inkteal/65 hover:text-teal">{STORE.phone}</a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-mint flex items-center justify-center flex-shrink-0"><Clock className="w-5 h-5 text-teal" /></div>
            <div>
              <h3 className="text-inkteal font-bold text-lg">Customer Service Hours</h3>
              <p className="text-inkteal/65">Monday–Friday, 9:00 AM – 5:00 PM CST</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-mint flex items-center justify-center flex-shrink-0"><MapPin className="w-5 h-5 text-teal" /></div>
            <div>
              <h3 className="text-inkteal font-bold text-lg">{STORE.company}</h3>
              <p className="text-inkteal/65">{STORE.address}</p>
              <p className="text-inkteal/50 text-sm mt-2">
                <span className="uppercase tracking-widest text-xs text-inkteal/40">Returns: </span>{STORE.returnAddress}
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-surface rounded-3xl p-8 shadow-sm">
          {sent ? (
            <div className="text-center py-10">
              <CheckCircle2 className="w-14 h-14 text-teal mx-auto" />
              <h3 className="mt-5 text-2xl font-extrabold text-inkteal">Message sent</h3>
              <p className="mt-3 text-inkteal/65">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div><label className={labelClass}>Name</label><input required name="name" className={inputClass} placeholder="Your name" /></div>
              <div><label className={labelClass}>Email</label><input required type="email" name="email" className={inputClass} placeholder="you@email.com" /></div>
              <div><label className={labelClass}>Order Number (optional)</label><input name="order" className={inputClass} placeholder="#000000" /></div>
              <div><label className={labelClass}>Message</label><textarea required name="message" rows={5} className={inputClass} placeholder="How can we help?" /></div>
              <button type="submit" className="w-full px-8 py-4 bg-coral text-[#0B0B12] font-semibold rounded-full shadow-lg shadow-coral/25 hover:bg-coraldark transition-colors">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
