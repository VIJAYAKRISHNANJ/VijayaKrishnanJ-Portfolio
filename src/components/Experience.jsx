import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experience } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

// One card on the timeline. On desktop cards alternate left and right.
function TimelineItem({ job, index }) {
  const left = index % 2 === 0;

  return (
    <li className="relative pl-12 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0">
      {/* Dot on the line */}
      <span className="absolute left-0 top-6 flex h-9 w-9 items-center justify-center rounded-full border border-violetGlow/50 bg-midnight shadow-neon lg:left-1/2 lg:-translate-x-1/2">
        <Briefcase size={16} className="text-violet-200" />
      </span>

      <motion.article
        initial={{ opacity: 0, x: left ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        whileHover={{ y: -4 }}
        className={`glass group rounded-3xl p-6 shadow-panel transition-colors hover:border-violetGlow/50 ${
          left ? "lg:col-start-1" : "lg:col-start-2"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violetGlow/20 px-3 py-1 text-violet-200">
            <Calendar size={12} />
            {job.dates}
          </span>
          <span className="rounded-full border border-stroke px-3 py-1 text-slate-400">
            {job.type}
          </span>
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold text-white">
          {job.role}
        </h3>
        <p className="mt-1 bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text font-medium text-transparent">
          {job.company}
        </p>
        <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-400">
          <MapPin size={13} />
          {job.location}
        </p>

        {job.points.length > 0 && (
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
            {job.points.map((point) => (
              <li key={point} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orchidGlow" />
                {point}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-5 flex flex-wrap gap-2">
          {job.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-stroke bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition group-hover:border-violetGlow/40"
            >
              {t}
            </li>
          ))}
        </ul>
      </motion.article>
    </li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 px-4 py-24">
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-orchidGlow/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="Hands-On Experience"
          subtitle="Internships and training where I turned classroom concepts into working code."
        />

        <div className="relative">
          {/* The vertical line */}
          <div className="absolute bottom-0 left-[17px] top-0 w-px bg-gradient-to-b from-violetGlow via-orchidGlow/50 to-transparent lg:left-1/2" />

          {/* On desktop the cards overlap vertically so the zig-zag has no big gaps */}
          <ol className="space-y-10 lg:-space-y-16">
            {experience.map((job, index) => (
              <TimelineItem key={job.company + job.role} job={job} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
