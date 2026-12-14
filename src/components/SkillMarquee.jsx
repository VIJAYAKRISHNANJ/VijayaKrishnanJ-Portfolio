import { skills } from "../data/portfolio";

// Every skill from portfolio.js, split into two rows that scroll in opposite directions
const all = skills.flatMap((g) => g.items);
const half = Math.ceil(all.length / 2);
const rows = [all.slice(0, half), all.slice(half)];

function Row({ items, reverse }) {
  return (
    <div className="marquee flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      {/* The list is repeated twice so the loop is seamless */}
      <ul
        className={`marquee-track flex w-max shrink-0 gap-2 py-1 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {[...items, ...items].map((skill, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="whitespace-nowrap rounded-full border border-stroke bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 transition hover:border-violetGlow/60 hover:bg-violetGlow/15 hover:text-white"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SkillMarquee() {
  return (
    <div className="space-y-2" aria-label="Skills">
      <Row items={rows[0]} />
      <Row items={rows[1]} reverse />
    </div>
  );
}
