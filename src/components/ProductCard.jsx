import { Link } from "react-router-dom";
import { money } from "../config";
import { ArrowRight } from "./Icons";

export function Photo({ product, className = "" }) {
  return product.image ? (
    <img src={product.image} alt={product.name} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  ) : (
    <div className={`flex h-full w-full items-center justify-center bg-indigo/10 font-display text-5xl font-extrabold text-indigo/40 ${className}`}>
      {product.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
    </div>
  );
}

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-white ring-1 ring-line/60 transition-all duration-500 ease-soft group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-ink/10 group-hover:ring-line">
        <Photo product={product} className="transition-transform duration-[900ms] ease-soft group-hover:scale-[1.06]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/70 via-ink/5 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white">View piece</span>
          <ArrowRight className="h-4 w-4 translate-y-2 text-white transition-transform duration-300 ease-soft group-hover:translate-y-0" />
        </div>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="font-bold transition-colors duration-200 group-hover:text-indigo">{product.name}</h3>
        <span className="text-ink/80">{money(product.price)}</span>
      </div>
      <p className="text-sm text-ink/60">{product.category}</p>
    </Link>
  );
}
