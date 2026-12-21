export function PageHero({
  badge,
  title,
  text,
  breadcrumb,
  children,
}: {
  badge: string;
  title: React.ReactNode;
  text: string;
  breadcrumb?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section
      id="page-hero"
      data-header-theme="light"
      className="container-x bg-white pb-14 pt-36 md:pt-44"
    >
      <div className="border-b border-border pb-12">
        {breadcrumb && <div className="mb-5">{breadcrumb}</div>}
        {/* <span className="hero-badge"><span className="dot" />{badge}</span> */}
        <h1 className="mt-6 max-w-5xl">{title}</h1>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{text}</p>
        {children}
      </div>
    </section>
  );
}
