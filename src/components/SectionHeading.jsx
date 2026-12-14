import { motion } from "framer-motion";

// Shared heading used at the top of every section
export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto mb-14 max-w-2xl text-center"
    >
      <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-violet-200">
        <span className="h-1.5 w-1.5 rounded-full bg-violetGlow" />
        {eyebrow}
      </span>
      <h2 className="mt-5 text-balance font-display text-3xl font-bold leading-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-400">{subtitle}</p>
      )}
    </motion.div>
  );
}
