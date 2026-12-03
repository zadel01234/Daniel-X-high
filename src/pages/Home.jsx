import { Link } from "react-router-dom";
import { BRAND } from "../config";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";

const steps = [
  ["Pick your pieces", "Choose size and colour, then add to your cart."],
  ["Send your order", "One tap opens WhatsApp with your order already written."],
  ["Confirm with us", "We confirm stock, agree the price and arrange delivery."],
];

const ticker = [
  "Hand-dyed in Lagos",
  "Small-batch drops",
  "Order on WhatsApp",
  "Pick-up in Lekki",
  "Nationwide delivery",
];

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-28 -top-28 h-80 w-80 rounded-full bg-kola/20 blur-3xl drift" />
          <div className="absolute -right-20 top-6 h-96 w-96 rounded-full bg-indigo/15 blur-3xl drift [animation-delay:-4s]" />
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-16 md:grid-cols-[1.35fr_1fr] md:items-end md:pt-24">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-kola pulse-dot" />
                New season · {BRAND.location}
              </span>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">{BRAND.tagline}</h1>
            </Reveal>
          </div>

          <Reveal delay={180}>
            <p className="max-w-sm text-lg text-ink/75">{BRAND.intro}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 rounded-full bg-indigo px-7 py-3 font-bold text-white transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-ink hover:shadow-lg hover:shadow-indigo/25"
              >
                Shop the collection
                <span className="transition-transform duration-300 ease-soft group-hover:translate-x-1">→</span>
              </Link>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line bg-white px-6 py-3 font-semibold transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-md"
              >
                Follow the drop
              </a>
            </div>
            <dl className="mt-9 flex gap-8 border-t border-line pt-5">
              <div>
                <dt className="text-[11px] uppercase tracking-widest text-ink/50">Pieces</dt>
                <dd className="mt-1 text-2xl font-bold">{products.length}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-widest text-ink/50">Made</dt>
                <dd className="mt-1 text-2xl font-bold">By hand</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-widest text-ink/50">Reply</dt>
                <dd className="mt-1 text-2xl font-bold">Same day</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <div className="marquee overflow-hidden border-y border-line bg-white/60 py-3">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={copy === 1}>
              {ticker.map((t) => (
                <span key={t} className="flex items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/55">
                  {t}
                  <span className="text-kola">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-5 pt-16">
        <Reveal className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/50">Just landed</p>
            <h2 className="mt-1 text-3xl font-bold">New in</h2>
          </div>
          <Link to="/shop" className="link-underline text-sm font-semibold">
            See all
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/50">Simple by design</p>
          <h2 className="mt-1 text-3xl font-bold md:text-4xl">How ordering works</h2>
        </Reveal>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map(([title, desc], i) => (
            <Reveal as="li" key={title} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 ease-soft hover:-translate-y-1 hover:border-kola/50 hover:shadow-xl hover:shadow-ink/5">
                <span className="font-display text-5xl font-extrabold text-kola/25 transition-colors duration-300 group-hover:text-kola/60">
                  0{i + 1}
                </span>
                <p className="mt-3 text-xl font-bold">{title}</p>
                <p className="mt-1 text-ink/70">{desc}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-7 py-14 text-white md:px-14">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-kola/30 blur-3xl drift" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 left-8 h-64 w-64 rounded-full bg-indigo/60 blur-3xl drift [animation-delay:-5s]" />
            <div className="relative max-w-xl">
              <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">See something you like?</h2>
              <p className="mt-3 text-lg text-white/75">
                Add it to your cart and send the order on WhatsApp. We confirm stock, price and delivery in one conversation.
              </p>
              <Link
                to="/shop"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-ink transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-kola hover:text-white"
              >
                Browse the collection
                <span className="transition-transform duration-300 ease-soft group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
