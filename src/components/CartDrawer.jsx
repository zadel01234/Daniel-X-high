import { useCart } from "../context/CartContext";
import { money } from "../config";
import { buildOrderLink } from "../utils/whatsapp";
import { Close, Minus, Plus, WhatsApp } from "./Icons";

export default function CartDrawer() {
  const { items, open, setOpen, setQty, remove, total, clear } = useCart();
  return (
    <div className={`fixed inset-0 z-40 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-ink/50 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-500 ease-spring ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-line p-5">
          <h2 className="text-xl font-bold">Your order</h2>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close cart"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line transition-colors duration-200 hover:border-ink/30 hover:bg-fog"
          >
            <Close className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <p className="text-ink/70">Your cart is empty. Pick something from the shop and it will show up here.</p>
          ) : (
            <ul className="space-y-5">
              {items.map((i, idx) => (
                <li
                  key={`${i.id}${i.size}${i.color}`}
                  className="flex justify-between gap-3 border-b border-line pb-5"
                  style={{ animation: "page-in 0.45s var(--ease-soft) both", animationDelay: `${Math.min(idx, 6) * 50}ms` }}
                >
                  <div>
                    <p className="font-bold">{i.name}</p>
                    <p className="text-sm text-ink/60">{i.size} · {i.color}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <button aria-label="Decrease quantity" onClick={() => setQty(i, i.qty - 1)} className="inline-flex h-7 w-7 items-center justify-center rounded border border-line transition-colors duration-200 hover:border-ink/30 hover:bg-fog">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span>{i.qty}</span>
                      <button aria-label="Increase quantity" onClick={() => setQty(i, i.qty + 1)} className="inline-flex h-7 w-7 items-center justify-center rounded border border-line transition-colors duration-200 hover:border-ink/30 hover:bg-fog">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => remove(i)} className="ml-3 text-sm text-ink/60 underline transition-colors duration-200 hover:text-ink">Remove</button>
                    </div>
                  </div>
                  <p className="font-bold">{money(i.price * i.qty)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 && (
          <div className="border-t border-line p-5">
            <div className="mb-3 flex justify-between text-lg font-bold"><span>Total</span><span>{money(total)}</span></div>
            <p className="mb-4 text-sm text-ink/60">Final price and delivery fee are confirmed with us on WhatsApp. You can negotiate there.</p>
            <a
              href={buildOrderLink(items)}
              target="_blank"
              rel="noreferrer"
              onClick={() => setTimeout(clear, 500)}
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-center font-bold text-white transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#25D366]/30"
            >
              <WhatsApp className="h-5 w-5" />
              Send order on WhatsApp
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
