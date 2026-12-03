import { Link, NavLink } from "react-router-dom";
import { BRAND } from "../config";
import { useCart } from "../context/CartContext";
import { Cart } from "./Icons";

export default function Navbar() {
  const { count, setOpen } = useCart();
  const link = ({ isActive }) => (isActive ? "link-underline font-bold" : "link-underline text-ink/70 transition-colors duration-200 hover:text-ink");
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-fog/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="font-display text-xl font-extrabold tracking-tight transition-opacity duration-200 hover:opacity-70">
          {BRAND.name}
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/shop" className={link}>Shop</NavLink>
          <button
            onClick={() => setOpen(true)}
            className="group inline-flex items-center gap-1.5 rounded-full bg-indigo px-4 py-2 font-bold text-white transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-ink hover:shadow-lg hover:shadow-indigo/25 active:translate-y-0"
          >
            <Cart className="h-4 w-4" />
            Cart{" "}
            <span key={count} className="pop rounded-full bg-white/20 px-2 py-0.5 text-xs tabular-nums">{count}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
