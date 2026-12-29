import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { order } from "./data";
import { Ext, Logo } from "./ui";

export const links = [
  ["Home", "home"],
  ["Menu", "menu"],
  ["About", "about"],
  ["Special Offers", "offers"],
  ["Contact", "contact"],
];
export default function Header() {
  const [solid, setSolid] = useState(false),
    [open, setOpen] = useState(false),
    [active, setActive] = useState("home");
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 30));
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55%" }
    );
    links.forEach(([, id]) => {
      const el = document.getElementById(id);
      el && io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  const item = ([label, id]) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      className="relative py-2 font-medium hover:text-orange"
    >
      {label}
      {active === id && (
        <motion.i
          layoutId="nav"
          className="absolute bottom-0 left-0 h-1 w-full rounded bg-orange"
        />
      )}
    </a>
  );
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid || open ? "bg-cream shadow-md" : ""
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between">
        <a href="#home">
          <Logo />
        </a>
        <nav className="hidden gap-7 lg:flex">{links.map(item)}</nav>
        <div className="flex items-center gap-2">
          <Ext
            href={order("something tasty")}
            className="btn bg-ink !px-4 !py-2 text-cream"
          >
            Order Now
          </Ext>
          <button
            className="p-2 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <motion.span
              key={String(open)}
              initial={{ rotate: -90 }}
              animate={{ rotate: 0 }}
              className="block"
            >
              {open ? <X /> : <Menu />}
            </motion.span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="wrap flex flex-col items-start gap-2 pb-5">
              {links.map(item)}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
