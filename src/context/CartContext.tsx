import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { products, type Product } from '../data/products';

export interface CartLine {
  slug: string;
  qty: number;
}

interface CartState {
  lines: CartLine[];
}

type CartAction =
  | { type: 'add'; slug: string; qty?: number }
  | { type: 'remove'; slug: string }
  | { type: 'setQty'; slug: string; qty: number }
  | { type: 'clear' }
  | { type: 'hydrate'; lines: CartLine[] };

const STORAGE_KEY = 'magicgaming-cart';

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const qty = action.qty ?? 1;
      const existing = state.lines.find((l) => l.slug === action.slug);
      if (existing) {
        return {
          lines: state.lines.map((l) =>
            l.slug === action.slug ? { ...l, qty: l.qty + qty } : l
          ),
        };
      }
      return { lines: [...state.lines, { slug: action.slug, qty }] };
    }
    case 'remove':
      return { lines: state.lines.filter((l) => l.slug !== action.slug) };
    case 'setQty':
      return {
        lines: state.lines
          .map((l) => (l.slug === action.slug ? { ...l, qty: Math.max(1, action.qty) } : l))
          .filter((l) => l.qty > 0),
      };
    case 'clear':
      return { lines: [] };
    case 'hydrate':
      return { lines: action.lines };
    default:
      return state;
  }
}

export interface CartItem extends CartLine {
  product: Product;
  lineTotal: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (slug: string, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { lines: [] });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: 'hydrate', lines: JSON.parse(raw) });
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.lines));
  }, [state.lines]);

  const value = useMemo<CartContextValue>(() => {
    const items: CartItem[] = state.lines
      .map((line) => {
        const product = products.find((p) => p.slug === line.slug);
        if (!product) return null;
        return { ...line, product, lineTotal: product.price * line.qty };
      })
      .filter(Boolean) as CartItem[];
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((n, i) => n + i.lineTotal, 0);
    return {
      items,
      count,
      subtotal,
      add: (slug, qty) => dispatch({ type: 'add', slug, qty }),
      remove: (slug) => dispatch({ type: 'remove', slug }),
      setQty: (slug, qty) => dispatch({ type: 'setQty', slug, qty }),
      clear: () => dispatch({ type: 'clear' }),
    };
  }, [state.lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
