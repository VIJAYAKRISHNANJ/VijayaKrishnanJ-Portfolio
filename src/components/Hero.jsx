import { motion } from "framer-motion";
import { ArrowRight, Code2, Download, Github, Linkedin, Mail } from "lucide-react";
import { floatingTech, heroStats, profile } from "../data/portfolio";
import SkillMarquee from "./SkillMarquee";

// A tech badge placed on a circle around the photo, gently bobbing
function FloatingBadge({ tech, index, total }) {
  const angle = (index / total) * Math.PI * 2;
  const x = Math.cos(angle) * 150;
  const y = Math.sin(angle) * 150;

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs font-medium text-violet-100 shadow-neon backdrop-blur md:block"
      animate={{ x: [x, x + 10, x], y: [y, y - 10, y] }}
      transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
    >
      {tech}
    </motion.div>
  );
}

// Opens Gmail's compose window in the browser, so it works even
// when the visitor has no email app set up (mailto: needs one).
const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodeURIComponent(
  "Hello Vijaya Krishnan"
)}`;

const socials = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Codolio", href: profile.codolio, icon: Code2 },
  { label: "Email", href: gmailCompose, icon: Mail },
];

// Scroll to the Contact section once it exists; until then open Gmail
function handleContact(event) {
  const section = document.getElementById("contact");
  if (section) {
    event.preventDefault();
    section.scrollIntoView({ behavior: "smooth" });
  }
}

// Children fade up one after another
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28"
    >
      {/* Background grid + glow blobs */}
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-violetGlow/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-orchidGlow/20 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        {/* Photo — first on mobile, right side on desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="relative order-first mx-auto flex w-full max-w-[540px] items-center justify-center lg:order-last"
        >
          {/* Glow, outer ring and spinning dashed orbit */}
          <div className="absolute h-[320px] w-[320px] rounded-full bg-violetGlow/25 blur-3xl sm:h-[420px] sm:w-[420px]" />
          <div className="absolute h-[360px] w-[360px] rounded-full border border-violet-400/10 sm:h-[500px] sm:w-[500px]" />
          <div className="orbit-ring absolute h-[300px] w-[300px] rounded-full border border-dashed border-violet-300/20 sm:h-[420px] sm:w-[420px]" />

          {floatingTech.map((tech, index) => (
            <FloatingBadge
              key={tech}
              tech={tech}
              index={index}
              total={floatingTech.length}
            />
          ))}

          {/* Floating glass frame */}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-[2rem] border border-white/10 bg-white/[0.08] p-4 shadow-panel backdrop-blur-2xl"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-violet-400/15 via-transparent to-fuchsia-500/10" />
            <div className="absolute inset-3 rounded-[1.6rem] border border-white/10" />
            <div className="relative flex h-[220px] w-[220px] items-center justify-center overflow-hidden rounded-full border border-violet-300/30 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.22),_rgba(69,24,107,0.35),_rgba(11,0,26,0.95))] shadow-[0_0_60px_rgba(139,92,246,0.35)] sm:h-[300px] sm:w-[300px] md:h-[350px] md:w-[350px] lg:h-[380px] lg:w-[380px]">
              <div className="absolute inset-4 rounded-full border border-white/15" />
              <div className="animate-spin-slow absolute inset-0 bg-[conic-gradient(from_180deg,_rgba(168,85,247,0.2),_transparent,_rgba(139,92,246,0.35),_transparent)]" />
              <img
                src={profile.photo}
                alt={profile.name}
                className="relative z-10 h-[88%] w-[88%] rounded-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Text */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left"
        >
          <motion.span
            variants={item}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-violet-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-violetGlow" />
            {profile.badge}
          </motion.span>

          <motion.p
            variants={item}
            className="mt-6 text-sm font-medium uppercase tracking-[0.35em] text-slate-400"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-3 text-balance font-display text-4xl font-extrabold leading-tight sm:text-5xl xl:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.h2
            variants={item}
            className="mt-3 bg-gradient-to-r from-violet-300 via-orchidGlow to-fuchsia-300 bg-clip-text font-display text-xl font-semibold text-transparent sm:text-2xl"
          >
            {profile.title}
          </motion.h2>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0"
          >
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mx-auto mt-6 max-w-xl lg:mx-0">
            <SkillMarquee />
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
          >
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violetGlow to-orchidGlow px-6 py-3 text-sm font-semibold shadow-neon transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href={gmailCompose}
              target="_blank"
              rel="noreferrer"
              onClick={handleContact}
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-violetGlow/60"
            >
              Contact Me <ArrowRight size={16} />
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-6 flex justify-center gap-3 lg:justify-start"
          >
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                className="glass rounded-full p-3 text-slate-300 transition hover:-translate-y-0.5 hover:text-white hover:shadow-neon"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>

          <motion.dl
            variants={item}
            className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-3 lg:mx-0 lg:max-w-lg"
          >
            {heroStats.map(({ value, label }) => (
              <div key={label} className="glass rounded-2xl px-3 py-4 text-center">
                <dt className="font-display text-2xl font-bold text-white">{value}</dt>
                <dd className="mt-1 text-xs text-slate-400">{label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>
    </section>
  );
}
