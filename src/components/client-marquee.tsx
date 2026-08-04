import Image from "next/image";
import { clientLogos } from "@/lib/site";

/**
 * Continuous logo rail. The track holds two copies of the set and translates
 * -50%, so the loop is seamless. Pure CSS — pauses on hover, stops entirely
 * under prefers-reduced-motion.
 *
 * Each mark sits in a fixed-width cell so wide and narrow logos keep an even
 * rhythm, and the rail runs on paper-pure so the boxed white backgrounds the
 * source logos ship with disappear.
 */
export function ClientMarquee() {
  const lane = [...clientLogos, ...clientLogos];

  return (
    <div className="marquee overflow-hidden py-lg">
      <ul className="marquee-track items-center">
        {lane.map((src, i) => (
          <li
            key={`${src}-${i}`}
            className="flex w-[144px] shrink-0 items-center justify-center px-lg md:w-[178px]"
          >
            <Image
              src={src}
              alt=""
              aria-hidden={i >= clientLogos.length}
              width={180}
              height={72}
              className="h-[48px] w-auto object-contain opacity-60 grayscale transition-opacity duration-500 ease-[var(--ease-editorial)] hover:opacity-100 md:h-[60px]"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
