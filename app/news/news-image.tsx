import Image from "next/image";
import { cn } from "@/lib/utils";
import { showsWhole } from "./news-utils";

/**
 * A 16:9 article image, the shape most of our artwork is drawn in. Photos that
 * must not be cropped sit whole on the sun-and-black split our partnership
 * artwork uses.
 */
export default function NewsImage({
  src,
  alt = "",
  sizes,
  priority,
  className,
}: {
  src: string;
  /** Leave empty where the headline is part of the same link. */
  alt?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const whole = showsWhole(src);

  return (
    <div
      className={cn(
        "relative aspect-video overflow-hidden rounded-sm bg-muted",
        // A hairline, so white screenshots keep an edge on a white page.
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-sm after:ring-1 after:ring-inset after:ring-foreground/10",
        className,
      )}
      style={
        whole
          ? {
              background:
                "linear-gradient(119deg, #ffb70b 0 50%, #000 50.2% 100%)",
            }
          : undefined
      }
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(
          "motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]",
          // Heads and signage sit high in our photos, so trim more from below;
          // wide screenshots keep their left edge.
          whole ? "object-contain" : "object-cover object-[0%_30%]",
        )}
      />
    </div>
  );
}
