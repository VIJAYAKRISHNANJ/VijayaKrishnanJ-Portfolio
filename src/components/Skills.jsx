import { motion } from "framer-motion";
import { Braces, Brain, Database, Monitor, Server, Wrench } from "lucide-react";
import { skills } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

// Icon shown on each group card
const icons = {
  Languages: Braces,
  Frontend: Monitor,
  Backend: Server,
  Databases: Database,
  Tools: Wrench,
  Core: Brain,
};

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const card = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 px-4 py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-violetGlow/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I Use to Build Applications"
          subtitle="The tools I build with — across backend, frontend, databases and everything in between."
        />

        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skills.map(({ group, items }) => {
            const Icon = icons[group] ?? Braces;
            return (
              <motion.article
                key={group}
                variants={card}
                whileHover={{ y: -6 }}
                className="glass group relative overflow-hidden rounded-3xl p-6 shadow-panel transition-colors hover:border-violetGlow/50"
              >
                {/* Glow that appears on hover */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orchidGlow/0 blur-2xl transition-colors duration-500 group-hover:bg-orchidGlow/25" />

                <div className="relative flex items-center gap-3">
                  <span className="rounded-2xl bg-gradient-to-br from-violetGlow to-orchidGlow p-2.5 shadow-neon">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{group}</h3>
                </div>

                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-stroke bg-white/5 px-3 py-1.5 text-sm text-slate-200 transition hover:border-violetGlow/60 hover:bg-violetGlow/15 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
