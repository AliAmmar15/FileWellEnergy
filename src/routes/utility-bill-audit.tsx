import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageIntro, Split, Steps } from "@/components/site/blocks";
import { auditFeePercent } from "@/lib/rules";
import { seo, serviceSchema } from "@/lib/seo";

const PATH = "/utility-bill-audit";
const TITLE = "Utility Bill Audit for Commercial & Apartment Buildings | Lakeline Energy";
const DESC =
  "We review your gas, electric and water bills for overcharges and billing errors. You pay nothing unless we recover money.";

export const Route = createFileRoute("/utility-bill-audit")({
  head: () =>
    seo({
      title: TITLE,
      description: DESC,
      path: PATH,
      crumb: "Utility Bill Audit",
      jsonLd: [
        serviceSchema({
          name: "Utility bill audit",
          serviceType: "Utility bill audit and overcharge recovery",
          description: DESC,
          path: PATH,
          area: "United States",
        }),
      ],
    }),
  component: AuditPage,
});

function AuditCta() {
  return (
    <Button asChild variant="cta" size="xl">
      <Link to="/free-check" search={{ service: "utility-bill-audit" }}>
        Get a free bill review
      </Link>
    </Button>
  );
}

function AuditPage() {
  return (
    <>
      <PageIntro photo={null} title="Find the money hiding in your utility bills">
        <p>
          Utility bills for larger buildings are complicated, and errors happen: wrong rate classes,
          misread meters, charges that don't apply, and taxes or fees billed in error. We review 12
          to 24 months of your gas, electric and water bills and go after refunds and credits for
          you.
        </p>
        <p className="mt-4 font-semibold">
          Works for buildings in Detroit and anywhere in the U.S. — fully remote.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <AuditCta />
        </div>
      </PageIntro>

      <Split title="How it works">
        <Steps
          steps={[
            "Send us your recent bills (PDF or online-account access).",
            "We review every line against your utility's published rates.",
            "If we find errors, we file the claims and you get the refund or credit.",
          ]}
        />
      </Split>

      <section className="section-y bg-card">
        <div className="container-page max-w-3xl text-center">
          <p className="font-display text-[14px] font-bold uppercase tracking-wider text-primary">
            Pricing
          </p>
          <h2 className="mt-3">Free review. You only pay if we recover money.</h2>
          <div className="mt-8 rounded-xl bg-background p-8">
            <p className="tnum font-display text-6xl font-extrabold text-primary">
              {auditFeePercent}
            </p>
            <p className="mt-2 text-muted-foreground">of what you get back</p>
            <p className="mx-auto mt-6 max-w-xl text-lg">
              Free review. If we recover money, our fee is {auditFeePercent} of what you get back.
              If we find nothing, you owe nothing.
            </p>
          </div>
          <p className="mt-8 text-lg">
            Already a Lakeline benchmarking client? We already have your bills, so your audit is
            fast.
          </p>
          <div className="mt-8">
            <AuditCta />
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-12">
          <h2 className="text-2xl">Need your benchmarking filed too?</h2>
          <p className="mt-3 text-[17px]">
            We file{" "}
            <Link to="/detroit-benchmarking-guide" className="text-link">
              Detroit benchmarking
            </Link>
            ,{" "}
            <Link to="/nyc-local-law-84-benchmarking" className="text-link">
              NYC Local Law 84
            </Link>{" "}
            and{" "}
            <Link to="/boston-berdo-reporting" className="text-link">
              Boston BERDO
            </Link>{" "}
            reports for a flat price per building.
          </p>
        </div>
      </section>
    </>
  );
}
