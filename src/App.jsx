import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useState } from "react";
import {
  BadgePercent,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Youtube,
  Leaf,
  Flame,
  Zap,
  MessageCircle,
  Plus,
  Star,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";
import { config, categories, products, reviews, order, wa } from "./data";
import { Photo, Reveal, Ext, Logo } from "./ui";
import Header, { links } from "./Header";

const float = (d) => ({
  animate: { y: [0, -14, 0] },
  transition: { duration: d, repeat: Infinity, ease: "easeInOut" },
});

function Hero() {
  const { scrollY } = useScroll(),
    y = useTransform(scrollY, [0, 700], [0, 70]),
    still = useReducedMotion();
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-28">
      <div className="absolute -right-40 -top-24 h-[640px] w-[640px] rounded-full bg-orange" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial="a"
          animate="b"
          transition={{ staggerChildren: 0.12 }}
        >
          <h1 className="text-6xl sm:text-7xl xl:text-8xl">
            {["CRAVINGS?", "WE'VE GOT", "YOU!"].map((t) => (
              <motion.span
                key={t}
                className="block"
                variants={{ a: { opacity: 0, y: 40 }, b: { opacity: 1, y: 0 } }}
              >
                {t}
              </motion.span>
            ))}
          </h1>
          <p className="my-6 max-w-md text-lg">
            From crispy bites to cheesy delights, discover your favourite
            flavours at Munchora.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#menu" className="btn bg-orange">
              Explore Our Menu
            </a>
            <Ext
              href={order("food")}
              className="btn border-2 border-ink bg-cream"
            >
              <MessageCircle size={18} />
              Order on WhatsApp
            </Ext>
          </div>
        </motion.div>
        <motion.div
          style={{ y: still ? 0 : y }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            initial={{ scale: 0.85, rotate: -8, opacity: 0 }}
            animate={{ scale: 1, rotate: 3, opacity: 1 }}
            transition={{ duration: 0.9 }}
          >
            <Photo
              eager
              id="1568901346375-23c9450c58cd"
              w={1000}
              alt="Loaded Munchora cheeseburger"
              className="aspect-square w-full rounded-[45%_55%_50%_50%] border-8 border-cream shadow-2xl"
            />
          </motion.div>
          <motion.div {...float(4)} className="absolute -bottom-8 left-0 w-32">
            <Photo
              id="1573080496219-bb080dd4f877"
              w={300}
              alt="French fries"
              className="aspect-square rounded-full border-4 border-sun"
            />
          </motion.div>
          <motion.div {...float(5)} className="absolute -top-4 right-0 w-24">
            <Photo
              id="1572490122747-3968b75cc699"
              w={250}
              alt="Milkshake"
              className="aspect-square rounded-full border-4 border-cream"
            />
          </motion.div>
          <motion.span
            {...float(3)}
            className="absolute left-2 top-6 h-10 w-10 rounded-full bg-sun"
          />
        </motion.div>
      </div>
    </section>
  );
}

function FoodMenu() {
  const [cat, setCat] = useState("All");
  const pick = (c) => {
    setCat(c);
    document.getElementById("menu").scrollIntoView();
  };
  return (
    <>
      <section className="wrap py-16">
        <h2 className="h2 mb-8">Pick your craving</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map(([name, id], i) => (
            <Reveal key={name} delay={(i % 4) * 0.08}>
              <button
                onClick={() => pick(name)}
                className="group relative block w-full overflow-hidden rounded-3xl"
              >
                <Photo
                  id={id}
                  w={500}
                  alt={name}
                  className="aspect-[4/5] w-full transition duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-x-2 bottom-2 rounded-2xl bg-cream px-2 py-3 font-display transition group-hover:bg-sun">
                  {name}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="menu" className="rounded-t-[3rem] bg-ink py-20 text-cream">
        <div className="wrap">
          <h2 className="h2">Fresh off the counter</h2>
          <p className="mt-3 opacity-70">Demonstration menu and prices.</p>
          <div className="my-8 flex flex-wrap gap-2">
            {["All", ...categories.map((c) => c[0])].map((c) => (
              <button
                key={c}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`relative rounded-full border border-cream/30 px-4 py-2 font-medium ${
                  cat === c ? "text-ink" : "hover:border-sun"
                }`}
              >
                {cat === c && (
                  <motion.i
                    layoutId="pill"
                    className="absolute inset-0 rounded-full bg-sun"
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {products
              .filter((p) => cat === "All" || p.category === cat)
              .map((p, i) => (
                <motion.article
                  layout
                  key={p.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 3) * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group overflow-hidden rounded-3xl bg-cream text-ink"
                >
                  <div className="relative overflow-hidden">
                    <Photo
                      id={p.id}
                      alt={p.name}
                      className="aspect-[4/3] w-full transition duration-500 group-hover:scale-110"
                    />
                    {p.tag && (
                      <b className="absolute left-3 top-3 rounded-full bg-sun px-3 py-1 text-sm">
                        {p.tag}
                      </b>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-2xl">{p.name}</h3>
                    <p className="my-2 text-ink/70">{p.text}</p>
                    <div className="flex items-center justify-between">
                      <b className="font-display text-3xl">₹{p.price}</b>
                      <Ext
                        href={order(p.name)}
                        className="btn bg-orange !px-4 !py-2"
                        aria-label={`Order ${p.name} on WhatsApp`}
                      >
                        <Plus size={18} />
                        Order
                      </Ext>
                    </div>
                  </div>
                </motion.article>
              ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

function Reviews() {
  const [i, setI] = useState(0),
    go = (d) => setI((i + d + reviews.length) % reviews.length),
    [name, text] = reviews[i];
  return (
    <section className="wrap py-20 text-center">
      <h2 className="h2">Happy munchers</h2>
      <p className="mt-2 text-ink/60">Fictional demo testimonials</p>
      <div className="mx-auto mt-8 min-h-[260px] max-w-2xl" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.figure
            key={i}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="rounded-[2.5rem] bg-sun p-8"
          >
            <div
              className="mb-4 flex justify-center gap-1"
              aria-label="5 out of 5 stars"
            >
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} fill="currentColor" />
              ))}
            </div>
            <blockquote className="text-2xl">“{text}”</blockquote>
            <figcaption className="mt-5 flex items-center justify-center gap-3 font-bold">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-cream">
                {name[0]}
              </span>
              {name}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-4 flex justify-center gap-3">
        <button
          className="btn bg-ink !p-3 text-cream"
          onClick={() => go(-1)}
          aria-label="Previous review"
        >
          <ChevronLeft />
        </button>
        <button
          className="btn bg-ink !p-3 text-cream"
          onClick={() => go(1)}
          aria-label="Next review"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Hero />
        <FoodMenu />
        <section
          id="offers"
          className="relative overflow-hidden bg-orange py-20"
        >
          <div className="wrap grid items-center gap-10 md:grid-cols-2">
            <Reveal>
              <h2 className="text-5xl md:text-7xl">GOOD FOOD. BETTER DEALS!</h2>
              <p className="my-6 text-xl font-bold">
                Get 20% OFF on your first order.
              </p>
              <Ext
                href={wa(
                  "Hello Munchora! I would like to claim 20% off my first order."
                )}
                className="btn bg-ink text-cream"
              >
                Order Now
              </Ext>
              <p className="mt-3 text-sm">Sample offer for demonstration.</p>
            </Reveal>
            <div className="relative">
              <Photo
                id="1565299624946-b28f40a0ae38"
                w={900}
                alt="Fresh pizza"
                className="aspect-square w-full rounded-full border-8 border-sun"
              />
              <motion.div
                animate={{ rotate: [-12, 8, -12] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute left-0 top-0 grid h-32 w-32 place-items-center rounded-full bg-sun font-display text-3xl"
              >
                <BadgePercent />
                20% OFF
              </motion.div>
            </div>
          </div>
        </section>
        <section className="wrap grid gap-8 py-20 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Leaf, "Fresh Ingredients", "Prepped daily for crunch and colour."],
            [Flame, "Delicious Flavours", "Bold sauces and proper seasoning."],
            [Zap, "Quick Service", "Hot food without the long wait."],
            [
              BadgePercent,
              "Affordable Prices",
              "Big cravings, friendly bills.",
            ],
          ].map(([Icon, t, d], i) => (
            <Reveal
              key={t}
              delay={i * 0.1}
              className="group border-t-4 border-ink pt-5"
            >
              <Icon
                size={40}
                className="mb-4 text-orange transition group-hover:rotate-12 group-hover:scale-125"
              />
              <h3 className="text-2xl">{t}</h3>
              <p className="mt-2">{d}</p>
            </Reveal>
          ))}
        </section>
        <section
          id="about"
          className="wrap grid items-center gap-12 py-10 md:grid-cols-[5fr_6fr]"
        >
          <Reveal>
            <Photo
              id="1550547660-d9450f859349"
              alt="Burgers served fresh"
              className="aspect-[4/5] w-full rounded-[10rem_10rem_2rem_2rem]"
            />
          </Reveal>
          <Reveal>
            <h2 className="h2">MORE THAN JUST FOOD. IT'S A MOOD.</h2>
            <p className="mt-6 text-lg">
              At Munchora, we believe every bite should bring happiness. From
              delicious burgers to crispy snacks and refreshing beverages, we
              make every food moment special.
            </p>
          </Reveal>
        </section>
        <Reviews />
        <section id="contact" className="wrap grid gap-8 pb-20 md:grid-cols-2">
          <div>
            <h2 className="h2">Come hungry to Munchora</h2>
            <ul className="my-8 space-y-4">
              {[
                [Phone, config.phone],
                [MapPin, config.address],
                [Clock, config.hours],
              ].map(([I, t]) => (
                <li key={t} className="flex gap-3">
                  <I className="text-orange" />
                  {t}
                </li>
              ))}
            </ul>
            <Ext href={wa("Hello Munchora!")} className="btn bg-ink text-cream">
              <MessageCircle size={18} />
              Chat on WhatsApp
            </Ext>
          </div>
          {config.mapEmbed ? (
            <iframe
              title="Map"
              src={config.mapEmbed}
              loading="lazy"
              className="h-80 w-full rounded-3xl"
            />
          ) : (
            <div className="grid h-80 place-items-center rounded-3xl border-2 border-dashed border-ink/30 bg-sun/30">
              <span className="flex gap-2">
                <MapPin />
                Google Maps goes here
              </span>
            </div>
          )}
        </section>
        <section className="wrap pb-16">
          <Reveal className="rounded-[2.5rem] bg-sun p-8 text-center md:p-14">
            <h2 className="text-3xl md:text-5xl">
              LOVE THIS WEBSITE? IMAGINE YOUR BUSINESS WITH ONE.
            </h2>
            <p className="mx-auto my-5 max-w-xl">
              We create beautiful, modern websites for cafés, restaurants,
              supermarkets and local businesses. Let us bring your business
              online.
            </p>
            <a href={config.studioLink} className="btn bg-ink text-cream">
              GET YOUR BUSINESS WEBSITE
            </a>
          </Reveal>
        </section>
      </motion.main>
      <footer className="bg-ink pb-24 pt-14 text-cream">
        <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3">GOOD FOOD. GREAT MOOD.</p>
            <div className="mt-4 flex gap-4">
              {Object.entries({ Instagram, Facebook, Youtube }).map(
                ([n, I]) => (
                  <a
                    key={n}
                    href={config.socials[n]}
                    aria-label={n}
                    className="hover:text-orange"
                  >
                    <I />
                  </a>
                )
              )}
            </div>
          </div>
          <nav className="flex flex-col gap-2">
            {links.map(([l, id]) => (
              <a key={id} href={`#${id}`} className="hover:text-sun">
                {l}
              </a>
            ))}
          </nav>
          <ul className="space-y-2">
            {categories.map(([c]) => (
              <li key={c}>
                <a href="#menu" className="hover:text-sun">
                  {c}
                </a>
              </li>
            ))}
          </ul>
          <address className="space-y-2 not-italic">
            <p>{config.phone}</p>
            <p>{config.address}</p>
            <p>{config.hours}</p>
          </address>
        </div>
        <p className="wrap mt-10 text-sm opacity-60">
          © {new Date().getFullYear()} Munchora (fictional demo brand). Website
          Concept & Design by {config.studio}
        </p>
      </footer>
      <Ext
        href={wa("Hello Munchora!")}
        aria-label="Order on WhatsApp"
        className="btn fixed bottom-5 right-5 z-40 bg-[#25D366] !p-4 shadow-xl"
      >
        <MessageCircle />
      </Ext>
    </MotionConfig>
  );
}
