type Stat = { value: string; label: string };

const lead: Stat = {
  value: "Testnet Complete",
  label: "L2 and Yield Dashboard run end to end on public testnet",
};

const stats: Stat[] = [
  {
    value: "30+",
    label: "Confirmed ecosystem partnerships, with more in the pipeline",
  },
  {
    value: "1st Place",
    label:
      "Institutional Track, Paris Blockchain Week 2026 (3rd overall, 1,000+ companies)",
  },
  {
    value: "3",
    label: "Independent audits completed",
  },
];

export function Traction() {
  return (
    <section aria-label="Traction">
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <div className="flex flex-col justify-center bg-primary px-4 py-10 text-black md:px-6 lg:py-16 lg:pl-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))]">
          <p className="font-galano text-4xl font-bold leading-none tracking-tight md:text-5xl">
            {lead.value}
          </p>
          <p className="mt-4 max-w-[22rem] text-lg leading-snug">
            {lead.label}
          </p>
        </div>
        <dl className="grid divide-y divide-foreground/15 bg-secondary px-4 sm:grid-cols-[1fr_1.35fr_1fr] sm:divide-x sm:divide-y-0 sm:px-0 md:px-0 lg:pr-[max(0px,calc((100vw-1400px)/2))]">
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="flex flex-col-reverse justify-end py-7 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
            >
              <dt className="mt-3 text-foreground/75">{stat.label}</dt>
              <dd className="whitespace-nowrap font-galano text-5xl font-bold leading-none tracking-tight">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
