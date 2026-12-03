import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";
import { money } from "../config";
import { useCart } from "../context/CartContext";
import { Photo } from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { buildOrderLink } from "../utils/whatsapp";
import { Minus, Plus, WhatsApp } from "../components/Icons";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { add } = useCart();
  const [size, setSize] = useState(product?.sizes[0]);
  const [color, setColor] = useState(product?.colors[0]);
  const [qty, setQty] = useState(1);

  if (!product) return <p className="mx-auto max-w-6xl px-5 py-24">We couldn't find that product. <Link to="/shop" className="underline">Back to the shop</Link></p>;

  const item = { id: product.id, name: product.name, price: product.price, size, color };
  const chip = (active) =>
    `rounded border px-4 py-2 text-sm transition-all duration-200 ease-soft ${
      active ? "border-indigo bg-indigo text-white shadow-md shadow-indigo/20" : "border-line bg-white hover:-translate-y-0.5 hover:border-ink/30"
    }`;
  const stepBtn = "inline-flex h-9 w-9 items-center justify-center rounded border border-line bg-white transition-all duration-200 hover:border-ink/30 hover:bg-fog active:scale-95";

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2">
      <Reveal>
        <div className="group aspect-[4/5] overflow-hidden rounded-xl bg-white ring-1 ring-line/60">
          <Photo product={product} className="transition-transform duration-[900ms] ease-soft group-hover:scale-[1.04]" />
        </div>
      </Reveal>

      <Reveal delay={120}>
        <Link to="/shop" className="link-underline text-sm font-semibold">All clothes</Link>
        <h1 className="mt-3 text-4xl font-extrabold">{product.name}</h1>
        <p className="mt-2 text-2xl">{money(product.price)}</p>
        <p className="mt-4 max-w-md text-ink/75">{product.description}</p>

        <p className="mt-8 font-bold">Size</p>
        <div className="mt-2 flex flex-wrap gap-2">{product.sizes.map((s) => <button key={s} onClick={() => setSize(s)} className={chip(s === size)}>{s}</button>)}</div>
        <p className="mt-6 font-bold">Colour</p>
        <div className="mt-2 flex flex-wrap gap-2">{product.colors.map((c) => <button key={c} onClick={() => setColor(c)} className={chip(c === color)}>{c}</button>)}</div>

        <p className="mt-6 font-bold">Quantity</p>
        <div className="mt-2 flex items-center gap-3">
          <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))} className={stepBtn}>
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-6 text-center font-semibold">{qty}</span>
          <button aria-label="Increase quantity" onClick={() => setQty(qty + 1)} className={stepBtn}>
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => add(item, qty)}
            className="rounded-full bg-indigo px-7 py-3 font-bold text-white transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-ink hover:shadow-lg hover:shadow-indigo/25 active:translate-y-0"
          >
            Add to cart
          </button>
          <a
            href={buildOrderLink([{ ...item, qty }])}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 font-bold text-white transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#25D366]/30 active:translate-y-0"
          >
            <WhatsApp className="h-5 w-5" />
            Order on WhatsApp
          </a>
        </div>
        <p className="mt-4 text-sm text-ink/60">Price and delivery are confirmed with us on WhatsApp.</p>
      </Reveal>
    </div>
  );
}
