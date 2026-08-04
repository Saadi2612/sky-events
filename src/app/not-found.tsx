import { ButtonLink, PageHeader } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader
        eyebrow="404"
        title="That page has been struck."
        lede="The link is dead or the set has been packed away. The portfolio is still standing."
      />
      <section className="shell pb-4xl">
        <div className="flex flex-wrap gap-md border-t border-ink pt-xl">
          <ButtonLink href="/portfolio">View the portfolio</ButtonLink>
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </section>
    </>
  );
}
