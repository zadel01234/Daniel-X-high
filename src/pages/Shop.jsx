import { useMemo, useState } from "react";
import { CATEGORIES, products } from "../data/products";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";

export default function Shop() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("new");

  const list = useMemo(() => {
    let r = products.filter((p) => (cat === "All" || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [cat, q, sort]);

  const field = "rounded-full border border-line bg-white px-4 py-1.5 text-sm transition-colors duration-200 hover:border-ink/30 focus:border-indigo";

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Reveal>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/50">The collection</p>
        <h1 className="mt-1 text-4xl font-extrabold md:text-5xl">Shop</h1>
      </Reveal>

      <Reveal delay={80} className="mt-7 flex flex-wrap items-center gap-3">
        {["All", ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={`rounded-full border px-4 py-1.5 text-sm transition-all duration-200 ease-soft hover:-translate-y-0.5 ${
              cat === c ? "border-indigo bg-indigo text-white shadow-md shadow-indigo/20" : "border-line bg-white hover:border-ink/30"
            }`}
          >
            {c}
          </button>
        ))}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search clothes"
          aria-label="Search clothes"
          className={`ml-auto min-w-[150px] ${field}`}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className={field}>
          <option value="new">Newest</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </Reveal>

      <p className="mt-6 text-sm text-ink/55">
        {list.length} {list.length === 1 ? "piece" : "pieces"}
      </p>

      {list.length === 0 ? (
        <Reveal>
          <p className="mt-10 rounded-2xl border border-dashed border-line bg-white/60 px-6 py-12 text-center text-ink/70">
            Nothing matches that search. Try another name or clear the category.
          </p>
        </Reveal>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={Math.min(i, 7) * 60}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
