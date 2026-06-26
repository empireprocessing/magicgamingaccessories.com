import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Mail, Phone, MapPin, Gamepad2 } from 'lucide-react';
import { STORE } from '../data/products';
import { useCart } from '../context/CartContext';
import { PaymentRow } from './PaymentIcons';

const navLinks = [
  { label: 'Shop', to: '/shop' },
  { label: 'Materials', to: '/materials' },
  { label: 'Contact', to: '/contact' },
];

const legalLinks = [
  { label: 'Terms & Conditions', to: '/terms-conditions' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Return Policy', to: '/return-policy' },
  { label: 'Refund Policy', to: '/refund-policy' },
  { label: 'Shipping Policy', to: '/shipping-policy' },
  { label: 'Terms of Purchase', to: '/terms-of-purchase' },
];

export function useGo() {
  const navigate = useNavigate();
  return (to: string) => {
    navigate(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
}

function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display font-extrabold tracking-tight uppercase ${className}`}>
      <Gamepad2 className="w-6 h-6 text-coral drop-shadow-[0_0_8px_rgba(34,211,238,0.7)]" />
      <span className="text-inkteal">Magic<span className="text-teal">Gaming</span></span>
    </span>
  );
}

export function Header() {
  const go = useGo();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b border-teal/10 shadow-sm">
      <nav className="container mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-inkteal/70 flex-1">
          {navLinks.map((l) => (
            <button
              key={l.to}
              onClick={() => go(l.to)}
              className={`hover:text-teal transition-colors ${pathname === l.to ? 'text-teal' : ''}`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-inkteal"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        <button onClick={() => go('/')} className="flex-1 flex justify-center" aria-label="Magic Gaming Accessories home">
          <Wordmark className="text-2xl" />
        </button>

        <div className="flex items-center justify-end space-x-6 flex-1">
          <button
            onClick={() => go('/cart')}
            className="relative flex items-center gap-2 text-sm font-medium text-inkteal/70 hover:text-teal transition-colors"
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline">Cart ({count})</span>
            {count > 0 && (
              <span className="sm:hidden absolute -top-2 -right-2 bg-coral text-[#0B0B12] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {count}
              </span>
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-teal/10 bg-surface px-6 py-4 space-y-3">
          {navLinks.map((l) => (
            <button
              key={l.to}
              onClick={() => {
                go(l.to);
                setOpen(false);
              }}
              className="block w-full text-left text-sm font-medium text-inkteal/80 hover:text-teal py-2"
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const go = useGo();
  return (
    <footer className="border-t border-teal/20 bg-night2 mt-24">
      <div className="container mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Wordmark className="text-2xl mb-4" />
            <p className="text-inkteal/70 text-base leading-relaxed">
              RGB-lit gaming accessories built to level up any battlestation — headset stands and hooks with
              USB hubs, dual controller charging docks and oversized RGB desk mats.
            </p>
            <div className="mt-5">
              <PaymentRow size="footer" />
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="text-inkteal font-semibold text-lg mb-4">Explore</h4>
            <ul className="space-y-2 text-inkteal/75">
              <li><button onClick={() => go('/')} className="hover:text-teal transition-colors">Home</button></li>
              <li><button onClick={() => go('/shop')} className="hover:text-teal transition-colors">Shop</button></li>
              <li><button onClick={() => go('/materials')} className="hover:text-teal transition-colors text-left">Materials &amp; Care</button></li>
              <li><button onClick={() => go('/contact')} className="hover:text-teal transition-colors">Contact</button></li>
              <li><button onClick={() => go('/cart')} className="hover:text-teal transition-colors">Cart</button></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-inkteal font-semibold text-lg mb-4">Policies</h4>
            <ul className="space-y-2 text-inkteal/75">
              {legalLinks.map((l) => (
                <li key={l.to}>
                  <button onClick={() => go(l.to)} className="hover:text-teal transition-colors text-left">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-inkteal font-semibold text-lg mb-4">{STORE.company}</h4>
            <ul className="space-y-3 text-inkteal/75">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-coral flex-shrink-0" />
                <span>{STORE.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-coral flex-shrink-0" />
                <a href={`tel:${STORE.phoneRaw}`} className="hover:text-teal transition-colors">{STORE.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-coral flex-shrink-0" />
                <a href={`mailto:${STORE.email}`} className="hover:text-teal transition-colors break-all">{STORE.email}</a>
              </li>
              <li className="pt-2 text-sm text-inkteal/65">
                <span className="block uppercase tracking-widest text-[11px] text-coral/80 mb-1">Return Address</span>
                {STORE.returnAddress}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-teal/20">
          <p className="text-inkteal/60 text-sm leading-relaxed max-w-5xl">
            All trademarks and product names are the property of their respective owners and are not affiliated
            with nor do they endorse {STORE.company}. By using this site you agree to the Privacy Policy and
            Terms &amp; Conditions. Specifications may vary slightly; colors may differ due to screen settings.
          </p>
          <p className="text-inkteal/60 text-sm mt-6">
            © {new Date().getFullYear()} {STORE.company}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
