import { Link } from "react-router-dom";
import { BRAND } from "../config";
import ClothingCarousel from "../components/ClothingCarousel";
import Reveal from "../components/Reveal";
import { ArrowRight, WhatsApp } from "../components/Icons";
import { buildEnquiryLink } from "../utils/whatsapp";

const steps = [
  ["Pick your pieces", "Choose size and colour, then add to your cart."],
  ["Send your order", "One tap opens WhatsApp with your order already written."],
  ["Confirm with us", "We confirm stock, agree the price and arrange delivery."],
];

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-16 md:pt-24">
        <Reveal>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">
            {BRAND.tagline}
          </h1>
        </Reveal>
        <Reveal delay={90}>
          <p className="mt-5 max-w-xl text-lg text-ink/75">{BRAND.intro}</p>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-indigo px-7 py-3 font-bold text-white transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-ink hover:shadow-lg hover:shadow-indigo/25"
            >
              Shop the collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
            </Link>
            <a
              href={buildEnquiryLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 font-semibold transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-md"
            >
              <WhatsApp className="h-4 w-4 text-[#25D366]" />
              Chat with us
            </a>
          </div>
        </Reveal>
      </section>

      <section className="pb-4">
        <Reveal className="mx-auto mb-6 flex max-w-6xl items-end justify-between px-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/50">The collection</p>
            <h2 className="mt-1 text-3xl font-bold">New in</h2>
          </div>
          <Link to="/shop" className="link-underline inline-flex items-center gap-1.5 text-sm font-semibold">
            See all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <ClothingCarousel />
        <ClothingCarousel />
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <Reveal>
          <h2 className="text-3xl font-bold md:text-4xl">How ordering works</h2>
        </Reveal>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map(([title, desc], i) => (
            <Reveal as="li" key={title} delay={i * 90}>
              <div className="h-full rounded-2xl border border-line bg-white p-6">
                <span className="font-display text-5xl font-extrabold text-kola/30">0{i + 1}</span>
                <p className="mt-3 text-xl font-bold">{title}</p>
                <p className="mt-1 text-ink/70">{desc}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
