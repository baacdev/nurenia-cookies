export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
};

const STORAGE_KEY = "nureniacookies_cart_v1";
const EVENT = "cart:change";

function read(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function write(items: CartItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(EVENT, { detail: items }));
}

export const cart = {
  items(): CartItem[] { return read(); },
  count(): number { return read().reduce((s, i) => s + i.qty, 0); },
  total(): number { return read().reduce((s, i) => s + i.price * i.qty, 0); },
  add(p: Omit<CartItem, "qty">, qty = 1) {
    const items = read();
    const existing = items.find((i) => i.id === p.id);
    if (existing) existing.qty += qty;
    else items.push({ ...p, qty });
    write(items);
  },
  update(id: string, qty: number) {
    const items = read().map((i) => (i.id === id ? { ...i, qty } : i)).filter((i) => i.qty > 0);
    write(items);
  },
  remove(id: string) { write(read().filter((i) => i.id !== id)); },
  clear() { write([]); },
  onChange(fn: (items: CartItem[]) => void) {
    window.addEventListener(EVENT, ((e: CustomEvent<CartItem[]>) => fn(e.detail)) as EventListener);
  },
};
