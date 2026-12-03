import { Link } from "react-router-dom";
import { products } from "../data/products";
import { money } from "../config";
import { Photo } from "./ProductCard";

export default function ClothingCarousel({ items = products, duration = 52 }) {
  // Two identical halves make the -50% translate loop seamlessly.
  const loop = [...items, ...items];

  return (
    <div className="carousel relative overflow-hidden mx-auto mb-6 flex max-w-6xl items-end" style={{ "--carousel-duration": `${duration}s` }}>
      <div className="carousel-track flex w-max">
        {loop.map((product, index) => {
          const dup = index >= items.length;
          return (
            <div key={`${product.id}-${index}`} className="w-[210px] shrink-0 pr-4 sm:w-[250px] md:w-[290px]">
              <Link
                to={`/product/${product.id}`}
                tabIndex={dup ? -1 : undefined}
                aria-hidden={dup || undefined}
                className="group block"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-xl bg-white ring-1 ring-line/60 transition-shadow duration-500 ease-soft group-hover:shadow-xl group-hover:shadow-ink/10">
                  <Photo
                    product={product}
                    className="transition-transform duration-700 ease-soft group-hover:scale-[1.06]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <h3 className="truncate text-sm font-bold">{product.name}</h3>
                  <span className="shrink-0 text-sm text-ink/70">{money(product.price)}</span>
                </div>
                <p className="text-xs text-ink/55">{product.category}</p>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
