import Image from "next/image";
import { clientLogos } from "@/lib/site";

/**
 * Continuous logo rail. The track holds two copies of the set and translates
 * -50%, so the loop is seamless. Pure CSS — pauses on hover, stops entirely
 * under prefers-reduced-motion.
 *
 * Each mark sits in a fixed box with object-contain. The source files were
 * trimmed to their ink (scripts/normalize-logos.mjs) so the box is actually
 * filled: before that, marks floated inside 250x250 transparent canvases and
 * rendered at wildly different optical weights with dead air between them.
 * The box also equalises a 1:1 symbol against a 4:1 wordmark — the wide one
 * hits the width limit and sits shorter, which is what the eye wants.
 */
export function ClientMarquee() {
  const lane = [...clientLogos, ...clientLogos];

  return (
    <div className="marquee overflow-hidden py-lg">
      <ul className="marquee-track items-center gap-xl md:gap-2xl">
        {lane.map((src, i) => (
          <li
            key={`${src}-${i}`}
            className="flex h-[40px] w-[112px] shrink-0 items-center justify-center md:h-[48px] md:w-[136px]"
          >
            <Image
              src={src}
              alt=""
              aria-hidden={i >= clientLogos.length}
              width={640}
              height={240}
              className="max-h-full w-auto max-w-full object-contain opacity-60 grayscale transition-opacity duration-500 ease-[var(--ease-editorial)] hover:opacity-100"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
