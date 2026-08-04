import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHeader } from "@/components/ui";
import { process, site } from "@/lib/site";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Start a project with Sky Events — corporate events, weddings, luxury interiors and 3D visualization. Lahore, Pakistan.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get a quote"
        title="Start a project."
        lede="Six fields. Enough to scope the night, quote it honestly, and come back with a first concept."
      />

      <section className="shell pb-3xl md:pb-4xl">
        <div className="grid gap-2xl md:grid-cols-12">
          <div className="md:col-span-7">
            <InquiryForm />
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <div className="border-t border-ink pt-md" {...reveal()}>
              <p className="eyebrow text-ink-55">Direct</p>
              <ul className="mt-lg flex flex-col gap-md text-lg">
                <li>
                  <a href={`mailto:${site.email}`} className="link-rule">
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phoneHref}`} className="link-rule">
                    {site.phone}
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-2xl border-t border-rule pt-md" {...reveal(80)}>
              <p className="eyebrow text-ink-55">Studio</p>
              <address className="mt-lg text-base not-italic text-ink-80">
                {site.address.line1}
                <br />
                {site.address.line2}
              </address>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(site.address.full)}`}
                target="_blank"
                rel="noreferrer noopener"
                className="eyebrow link-rule mt-lg inline-block"
              >
                Open in maps &nbsp;&rarr;
              </a>
            </div>

            <div className="mt-2xl border-t border-rule pt-md" {...reveal(160)}>
              <p className="eyebrow text-ink-55">Follow</p>
              <ul className="mt-lg flex flex-col gap-sm text-base">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="link-rule"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* --- What happens next --------------------------------------------- */}
      <section className="bg-ink-07">
        <div className="shell py-2xl md:py-3xl">
          <p className="eyebrow text-ink-55" {...reveal()}>
            What happens next
          </p>
          <ol className="mt-xl grid gap-xl md:grid-cols-4">
            {process.map((s, i) => (
              <li
                key={s.step}
                className="border-t border-ink pt-md"
                {...reveal(i * 80)}
              >
                <p className="eyebrow text-ink-55">{s.step}</p>
                <h2 className="display mt-lg text-xl">{s.title}</h2>
                <p className="mt-md text-sm text-ink-80">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
