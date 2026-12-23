import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Case Study: BitChill — bitcoin DCA dApp on Rootstock",
  description:
    "I built BitChill's bitcoin DCA protocol on Rootstock. V1 executed over 1,000 automated purchases in its first year, and v2 completed two independent audits.",
};

export default function BitChillCaseStudy() {
  return (
    <div className="space-y-10 pt-10 pb-8">
      <div className="space-y-6">
        <Link
          href="/#work"
          className="text-sm text-muted hover:text-foreground transition-colors inline-flex items-center gap-1"
        >
          ← Back to work
        </Link>

        <div className="panel p-6 sm:p-8">
          <a href="https://bitchill.app" target="_blank" rel="noopener noreferrer">
            <Image
              src="/bitchill.svg"
              alt="BitChill"
              width={250}
              height={70}
              className="h-16 w-auto mb-6"
              priority
            />
          </a>

          <p className="text-lg text-foreground/90 leading-relaxed mb-6 max-w-3xl">
            BitChill automates non-custodial bitcoin purchases on Rootstock. I built the v1
            contracts, tests, back end, infrastructure, and front end as the sole engineer. I also
            built the v2 updates for the relaunch.
          </p>

          <div className="grid sm:grid-cols-3 gap-6">
            <div>
              <h3 className="font-mono text-xs text-muted uppercase tracking-wider mb-2">Role</h3>
              <p>Founder &amp; Engineer</p>
            </div>
            <div>
              <h3 className="font-mono text-xs text-muted uppercase tracking-wider mb-2">
                Development
              </h3>
              <p>February 2024 — Present</p>
            </div>
            <div>
              <h3 className="font-mono text-xs text-muted uppercase tracking-wider mb-2">
                Funding
              </h3>
              <p>Rootstock grant recipient</p>
            </div>
          </div>

          <div
            className="border-t border-white/10"
            style={{ marginTop: "2rem", paddingTop: "1.5rem" }}
          >
            <div
              className="flex flex-wrap items-baseline justify-between gap-2"
              style={{ marginBottom: "1.25rem" }}
            >
              <h2 className="text-sm font-semibold">V1 production history</h2>
            </div>
            <p className="font-mono text-sm text-foreground/90" style={{ marginBottom: "1.25rem" }}>
              Mainnet private beta in November 2024 · Public launch in September 2025
            </p>
            <p className="text-2xl font-semibold">1,000+</p>
            <p className="font-mono text-xs text-muted mt-1">
              Automated purchases in the first year
            </p>
            <p className="text-sm text-muted mt-4">
              BitChill announced the v1 wind-down in October 2026. New deposits and schedules are
              paused.
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="panel p-6">
            <h2 className="text-xl font-semibold mb-4">What changed in v2</h2>
            <ul className="space-y-2 text-muted leading-relaxed list-disc pl-5 marker:text-white/30">
              <li>Added LayerBank lending and an idle mode that keeps deposits out of lending.</li>
              <li>Added the option to pause purchases without withdrawing funds.</li>
              <li>Combined scheduled purchases across multiple routes in one transaction.</li>
              <li>
                Changed the purchase fee from a flat 1% to a rate that falls toward 0.2% on larger
                purchases.
              </li>
              <li>
                DOC is planned for launch. USDRIF and USDT0 deposits will open after their price
                controls are in place.
              </li>
              <li>
                The{" "}
                <a
                  href="https://kannaudits.com/audits/bitchill-bitcoin-dca-december-2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  Kann Audits report
                </a>{" "}
                lists six low-severity and 30 informational findings, with zero medium, high, or
                critical findings.
              </li>
              <li>
                The{" "}
                <a
                  href="https://www.zealynx.io/audits/bitchill/dca-v2-q4-2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  Zealynx Security report
                </a>{" "}
                lists one low-severity and four informational findings. BitChill fixed four and
                acknowledged one.
              </li>
              <li>
                The{" "}
                <a
                  href="https://gov.rootstockcollective.xyz/t/2611-grant-bitchill-v2-audit-and-relaunch-of-non-custodial-bitcoin-dca/1022"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  RootstockCollective grant proposal
                </a>{" "}
                describes the v2 changes and the milestones for the audit and relaunch.
              </li>
            </ul>
          </div>

          <div className="panel p-6">
            <h2 className="text-xl font-semibold mb-4">V1 smart contract architecture</h2>
            <ul className="space-y-2 text-muted leading-relaxed list-disc pl-5 marker:text-white/30">
              <li>One core contract as the main entry point.</li>
              <li>
                One handler per stablecoin–lending protocol combination, so new assets and protocols
                can be added without touching the core.
              </li>
              <li>
                The original implementation supported DOC and USDRIF, with yield integrations for
                Tropykus and Sovryn and purchase paths through Money on Chain or Uniswap V3.
              </li>
              <li>
                After Tropykus wound down, v1 used DOC with Sovryn and Money on Chain redemption for
                rBTC purchases.
              </li>
            </ul>
          </div>

          <div className="panel p-6">
            <h2 className="text-xl font-semibold mb-4">V1 back end and operations</h2>
            <ul className="space-y-2 text-muted leading-relaxed list-disc pl-5 marker:text-white/30">
              <li>PostgreSQL database, REST API, and event indexers.</li>
              <li>Monitoring and automation for weekly purchases.</li>
              <li>Production services deployed with Docker and Traefik.</li>
              <li>Safe admin multisig setup and protocol documentation.</li>
            </ul>
          </div>

          <div className="panel p-6">
            <h2 className="text-xl font-semibold mb-4">V1 testing and security</h2>
            <ul className="space-y-2 text-muted leading-relaxed list-disc pl-5 marker:text-white/30">
              <li>Unit and integration tests with Foundry.</li>
              <li>Invariant testing for core protocol mechanics.</li>
              <li>Gas-optimized.</li>
              <li>
                Audited by{" "}
                <a
                  href="https://github.com/IvanFitro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  Ivan Fitro
                </a>
                .
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="panel p-6">
            <h3 className="text-lg font-semibold mb-4">Links</h3>
            <div className="space-y-3">
              <a
                href="https://bitchill.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-md px-4 py-2 text-sm transition-colors"
              >
                View project status
              </a>
              <a
                href="https://github.com/BitChillRSK/dca-contracts"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-md px-4 py-2 text-sm transition-colors"
              >
                View v2 contracts
              </a>
            </div>
          </div>

          <div className="panel p-6">
            <h3 className="text-lg font-semibold mb-3">Impact</h3>
            <p className="text-sm text-muted leading-relaxed">
              First DCA protocol on Rootstock, enabling automated bitcoin accumulation with yield
              generation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
