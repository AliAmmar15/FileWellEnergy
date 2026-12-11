import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Callout, PageIntro, PricingTiers, Split, Steps } from "@/components/site/blocks";
import { seo, serviceSchema } from "@/lib/seo";

const PATH = "/boston-berdo-reporting";
const TITLE = "Boston BERDO Reporting Filing | Lakeline Energy";
const DESC =
  "Annual BERDO energy and water reporting for Boston buildings, filed remotely through Portfolio Manager. Flat price per building.";

export const Route = createFileRoute("/boston-berdo-reporting")({
  head: () =>
    seo({
      title: TITLE,
      description: DESC,
      path: PATH,
      crumb: "Boston BERDO Reporting",
      jsonLd: [
        serviceSchema({
          name: "Boston BERDO annual reporting filing",
          serviceType: "Energy and water benchmarking filing",
          description: DESC,
          path: PATH,
          area: "Boston",
          state: "Massachusetts",
        }),
      ],
    }),
  component: BostonPage,
});

function BostonPage() {
  return (
    <>
      <PageIntro photo={null} title="Boston BERDO reporting, filed for you">
        <p>
          Boston's BERDO requires covered buildings to report energy and water use every year. We
          prepare and submit the annual report remotely.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="cta" size="xl">
            <Link to="/free-check" search={{ city: "boston" }}>
              Get a free Boston check
            </Link>
          </Button>
        </div>
      </PageIntro>

      <section className="section-y">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <Callout title="What's at stake">
            <p>Fines for not reporting can reach $150 to $300 a day depending on building size.</p>
          </Callout>
          <Callout title="Verification years" tone="info">
            <p>
              BERDO also requires third-party verification by a qualified energy professional every
              five years (2026, 2031, ...).
            </p>
            <p>
              Lakeline handles the annual reporting. In a verification year, a qualified verifier
              must also review your data, and we'll get your report ready for that review.
            </p>
          </Callout>
        </div>
      </section>

      <Split
        title="How it works"
        intro="Fully remote, through ENERGY STAR Portfolio Manager."
        className="bg-card"
      >
        <Steps
          steps={[
            "Send us your building address and a contact for utility data.",
            "We gather the energy and water data and build or fix your Portfolio Manager property.",
            "We submit the annual report and send you the confirmation.",
          ]}
        />
      </Split>

      <section className="section-y">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-display text-[14px] font-bold uppercase tracking-wider text-primary">
              Flat pricing
            </p>
            <h2 className="mt-3">One flat price per building</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The same per-building pricing we use everywhere. The more buildings, the lower the
              rate.
            </p>
          </div>
          <PricingTiers className="mt-12" />
          <div className="mt-10 text-center">
            <Button asChild variant="cta" size="xl">
              <Link to="/free-check" search={{ city: "boston" }}>
                Get a free Boston check
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-card">
        <div className="container-page py-12">
          <h2 className="text-2xl">Also from Lakeline</h2>
          <ul className="mt-4 space-y-2 text-[17px]">
            <li>
              Own buildings in New York City too? We also file{" "}
              <Link to="/nyc-local-law-84-benchmarking" className="text-link">
                NYC Local Law 84 benchmarking
              </Link>
              .
            </li>
            <li>
              Paying too much for gas, electric or water? Our{" "}
              <Link to="/utility-bill-audit" className="text-link">
                utility bill audit
              </Link>{" "}
              is free unless we recover money.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
