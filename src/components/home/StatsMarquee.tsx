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
        <div className="mt-6 grid grid-cols-2 divide-y divide-border rounded-xl border border-border bg-white sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="px-6 py-5">
              <p className="text-3xl font-bold text-navy md:text-4xl">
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
