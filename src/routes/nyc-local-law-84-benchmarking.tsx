import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Callout, PageIntro, PricingTiers, Split, Steps } from "@/components/site/blocks";
import { seo, serviceSchema } from "@/lib/seo";

const PATH = "/nyc-local-law-84-benchmarking";
const TITLE = "NYC Local Law 84 Benchmarking Filing | Lakeline Energy";
const DESC =
  "We file your NYC Local Law 84 benchmarking report in ENERGY STAR Portfolio Manager, fully remotely. Flat price per building.";

export const Route = createFileRoute("/nyc-local-law-84-benchmarking")({
  head: () =>
    seo({
      title: TITLE,
      description: DESC,
      path: PATH,
      crumb: "NYC Local Law 84 Benchmarking",
      jsonLd: [
        serviceSchema({
          name: "NYC Local Law 84 benchmarking filing",
          serviceType: "Energy and water benchmarking filing",
          description: DESC,
          path: PATH,
          area: "New York City",
          state: "New York",
        }),
      ],
    }),
  component: NycPage,
});

function NycPage() {
  return (
    <>
      <PageIntro photo={null} title="NYC Local Law 84 benchmarking, filed for you">
        <p>
          Covered NYC buildings must submit an annual energy and water benchmarking report through
          ENERGY STAR Portfolio Manager by May 1. We handle the whole filing remotely: utility data,
          Portfolio Manager setup, and submission.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="cta" size="xl">
            <Link to="/free-check" search={{ city: "nyc" }}>
              Get a free NYC check
            </Link>
          </Button>
        </div>
      </PageIntro>

      <section className="section-y">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <Callout title="What happens if you miss it">
            <p>
              A missed May 1 deadline brings a $500 violation, then another $500 at each quarterly
              checkpoint (Aug 1, Nov 1, Feb 1), up to $2,000 a year per building.
            </p>
            <p>
              Buildings must also post their energy grade each October; not posting it can bring a
              $1,250 fine.
            </p>
          </Callout>
          <Callout title="Already have a violation?" tone="info">
            <p>We can file the missing report so no further quarterly violations are added.</p>
            <p>
              <Link to="/free-check" search={{ city: "nyc" }} className="text-link">
                Tell us about the building
              </Link>{" "}
              and we'll confirm what's outstanding.
            </p>
          </Callout>
        </div>
      </section>

      <Split
        title="How it works"
        intro="Fully remote. You don't need to be in New York, and neither do we."
        className="bg-card"
      >
        <Steps
          steps={[
            "Send us your building address or BBL and a contact for utility data.",
            "We gather the data and build or fix your Portfolio Manager property.",
            "We submit and send you the confirmation.",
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
              <Link to="/free-check" search={{ city: "nyc" }}>
                Get a free NYC check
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
              Own buildings in Boston too? We also handle{" "}
              <Link to="/boston-berdo-reporting" className="text-link">
                Boston BERDO reporting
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
