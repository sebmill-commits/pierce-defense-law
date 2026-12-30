import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import {
  SITE_CONFIG,
  COURT_PRICING,
  COURT_PAGES,
  GUARANTEE,
} from "@/lib/constants";
import TrackedLink from "@/components/ui/TrackedLink";

type Params = { court: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return COURT_PAGES.map((c) => ({ court: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { court } = await params;
  const page = COURT_PAGES.find((c) => c.slug === court);
  if (!page) return {};
  const fee = COURT_PRICING[page.court]?.base ?? COURT_PRICING.default.base;
  return {
    title: `${page.place} Traffic Ticket Lawyer | ${page.court}`,
    description: `Ticket in ${page.court}? Flat fee from $${fee}, no court appearance in most cases, and a full refund if your ticket is not dismissed.`,
    alternates: { canonical: `/traffic-tickets/${page.slug}` },
  };
}

export default async function CourtPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { court } = await params;
  const page = COURT_PAGES.find((c) => c.slug === court);
  if (!page) notFound();
  const fee = COURT_PRICING[page.court]?.base ?? COURT_PRICING.default.base;

  const steps = [
    {
      title: "Send me your ticket",
      body: "Take a photo of the ticket or type in the details. It takes about two minutes and you see your flat fee before you pay.",
    },
    {
      title: "I take it from there",
      body: `I file a notice of appearance in ${page.court}, request the evidence and appear at the hearing for you.`,
    },
    {
      title: "Dismissed, or your money back",
      body: GUARANTEE.short,
    },
  ];

  return (
    <main className="min-h-screen">
      <section className="bg-slate-900 px-4 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-wide text-emerald-400">
            {page.court}
          </p>
          <h1
            className="mb-6 text-3xl font-bold lg:text-5xl"
            style={{ fontFamily: "var(--font-dm-serif)" }}
          >
            {page.place} Traffic Ticket Lawyer
            <span className="block text-emerald-400">
              Dismissed, or Your Money Back.
            </span>
          </h1>
          <p className="mb-8 text-lg text-slate-300 lg:text-xl">
            Flat fee from ${fee} for a ticket in {page.court}. I appear in
            court for you. {GUARANTEE.short}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <TrackedLink
              href="/fight-my-ticket"
              location={`court-${page.slug}`}
              className="btn-primary inline-flex items-center justify-center gap-2 text-lg"
            >
              Fight My Ticket
              <ArrowRight className="h-5 w-5" />
            </TrackedLink>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="btn-secondary inline-flex items-center justify-center gap-2 text-lg"
            >
              <Phone className="h-5 w-5" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 lg:py-16">
        <div className="mx-auto max-w-4xl">
          <h2
            className="mb-4 text-2xl font-bold text-slate-900 lg:text-3xl"
            style={{ fontFamily: "var(--font-dm-serif)" }}
          >
            Is this your court?
          </h2>
          <p className="text-slate-600">
            The court handling your ticket is printed on the ticket itself. If
            it says {page.court}, this page is for you. If it names a different
            court, the{" "}
            <Link
              href="/traffic-tickets"
              className="font-medium text-emerald-600 hover:underline"
            >
              traffic tickets page
            </Link>{" "}
            lists the others I cover.
          </p>
        </div>
      </section>

      <section className="bg-slate-100 px-4 py-12 lg:py-16">
        <div className="mx-auto max-w-4xl">
          <h2
            className="mb-6 text-2xl font-bold text-slate-900 lg:text-3xl"
            style={{ fontFamily: "var(--font-dm-serif)" }}
          >
            How it works
          </h2>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <div key={step.title} className="flex gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-600 text-lg font-bold text-white">
                  {i + 1}
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-slate-600">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-50 px-4 py-12 lg:py-16">
        <div className="mx-auto max-w-4xl">
          <h2
            className="mb-4 flex items-center gap-3 text-2xl font-bold text-slate-900 lg:text-3xl"
            style={{ fontFamily: "var(--font-dm-serif)" }}
          >
            <ShieldCheck className="h-8 w-8 text-emerald-600" />
            The Money-Back Guarantee
          </h2>
          <ul className="space-y-2 text-slate-700">
            {GUARANTEE.terms.map((term) => (
              <li key={term} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-600" />
                {term}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-4 py-12 lg:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-6 text-lg text-slate-700">
            Flat fee from ${fee}. Final price depends on the violation and is
            shown before you pay.
          </p>
          <TrackedLink
            href="/fight-my-ticket"
            location={`court-${page.slug}-bottom`}
            className="btn-primary inline-flex items-center gap-2 text-lg"
          >
            Start Now
            <ArrowRight className="h-5 w-5" />
          </TrackedLink>
        </div>
      </section>
    </main>
  );
}
