import { motion } from "framer-motion";
import { useState } from "react";
import { img } from "./data";

export function Photo({ id, alt, w, className = "", eager }) {
  const [bad, setBad] = useState(false);
  if (bad)
    return (
      <div
        role="img"
        aria-label={alt}
        className={`grid place-items-center bg-sun p-4 text-center font-display ${className}`}
      >
        {alt}
      </div>
    );
  return (
    <img
      src={img(id, w)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      onError={() => setBad(true)}
      className={`object-cover ${className}`}
    />
  );
}
export const Reveal = ({ children, delay = 0, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);
export const Ext = ({ href, className, children, ...rest }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className={className}
    {...rest}
  >
    {children}
  </a>
);
export const Logo = () => (
  <span className="font-display text-2xl">
    MUNCH<span className="text-orange">ORA</span>
  </span>
);
