import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

type Point = { title: string; description: string };

/** The unreleased products say the same thing about when they launch. */
export function ComingSoon() {
  return (
    <p className="flex items-start gap-3 text-base">
      <span
        aria-hidden="true"
        className="mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 border-foreground"
      />
      <span>
        <strong className="font-semibold">Coming soon.</strong>{" "}
        <span className="text-foreground/80">
          Launch details will be announced soon.
        </span>
      </span>
    </p>
  );
}

/**
 * One product: what it is and what you can do about it on the left, a picture
 * of how it works on the right, and its three points underneath.
 */
export function ProductSection({
  id,
  title,
  kind,
  summary,
  status,
  actions,
  picture,
  pictureClassName,
  points,
}: {
  id: string;
  title: React.ReactNode;
  kind: string;
  summary: string;
  status?: React.ReactNode;
  actions: React.ReactNode;
  picture: React.ReactNode;
  pictureClassName?: string;
  points: Point[];
}) {
  return (
    <Section className="mx-auto w-full max-w-6xl px-4 py-6 md:px-6 lg:py-8">
      <div id={id} className="scroll-mt-32">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h2>
            <p className="mt-3 text-lg font-semibold">{kind}</p>
            <p className="mt-4 max-w-xl text-pretty text-lg text-foreground/80">
              {summary}
            </p>
            {status && <div className="mt-6">{status}</div>}
            <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
          </div>
          <div className={cn("overflow-hidden rounded-lg", pictureClassName)}>
            {picture}
          </div>
        </div>

        <dl className="mt-10 grid gap-6 md:grid-cols-3 md:gap-10">
          {points.map((point) => (
            <div key={point.title}>
              <dt className="font-galano text-lg font-semibold">
                {point.title}
              </dt>
              <dd className="mt-1 text-base text-foreground/80">
                {point.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
