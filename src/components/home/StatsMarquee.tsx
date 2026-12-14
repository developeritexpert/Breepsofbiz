import { Counter } from "@/components/common/Counter";
import { Marquee } from "@/components/common/Marquee";

const tickerItems = [
  "Web Engineering",
  "AI Integration & Agents",
  "UI/UX Design Systems",
  "Machine Learning",
  "Cloud & DevOps",
  "Data Analytics",
  "Digital Marketing & SEO",
  "Mobile App Development",
] as const;

const stats = [
  { to: 497, suffix: "+", label: "Projects Delivered" },
  { to: 34, suffix: "K", label: "Worldwide Clients" },
  { to: 35, suffix: "+", label: "Engineers & Designers" },
  { to: 10, suffix: "+", label: "Years Experience" },
  { to: 100, suffix: "%", label: "Quality Commitment" },
] as const;

export function StatsMarquee() {
  return (
    <section id="stats" className=" py-10">
      <div className="container-x">
        {/* Contained bordered marquee strip */}
        {/* <div className="rounded-xl border border-border bg-white px-4 py-3.5">
        <Marquee speed={36}>
          {tickerItems.map((item, i) => (
            <div key={item} className="flex shrink-0 items-center gap-3 whitespace-nowrap">
              <span
                className="size-2 rounded-full"
                style={{
                  background: i % 2 ? "var(--color-accent-orange)" : "var(--color-primary-blue)",
                }}
              />
              <span className="text-sm font-semibold uppercase tracking-[0.14em] text-navy">
                {item}
              </span>
            </div>
          ))}
        </Marquee>
      </div> */}

        {/* Contained 5-column white KPI counters strip */}
        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3 xl:grid-cols-5">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`bg-white px-4 py-4 sm:px-6 sm:py-5 ${i === stats.length - 1 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <p className="text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <span className="mt-1 block text-xs font-medium text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
