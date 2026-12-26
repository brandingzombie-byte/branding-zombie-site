import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import SectionSeparator from "@/components/SectionSeparator";
import Reveal from "@/components/mailers/Reveal";
import ZombieHand from "@/components/ZombieHand";
import { HANDS } from "@/data/hands";
import ServiceLeadForm from "@/components/services/ServiceLeadForm";
import VenueWalkthrough from "@/components/event-graphics/VenueWalkthrough";
import { PRINT_PRODUCTS } from "@/data/print-catalog";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
// Server Component page: use the SSR-safe Phosphor entry (see vehicle-wraps).
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SITE_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const PAGE_PATH = "/services/event-graphics";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

// Prices and turnarounds are read from the live print catalog so this page can
// never disagree with /services/print-design. Anything not in the catalog
// (acrylic, Ultraboard, bar wraps, cutouts) is quote-only: no invented prices.
const PRICED_SLUGS = [
  "posters-outdoor-displays",
  "indoor-banners",
  "retractable-banners",
  "custom-tablecloths",
  "seg-display-frames",
  "pop-up-displays",
  "trade-show-booths",
];
const PRICED = PRICED_SLUGS.flatMap(
  (slug) => PRINT_PRODUCTS.find((p) => p.slug === slug) ?? [],
);

const RUNWAY = [
  {
    when: "Three weeks or more",
    what: "Everything is on the table",
    body: "Full room packages, trade show booths, custom fabric walls, and time for a printed proof before the full run.",
  },
  {
    when: "One to two weeks",
    what: "Signs, banners, and decals",
    body: "Posters and banners typically run 5–7 business days once you approve the proof. We design around what prints fast.",
  },
  {
    when: "Less than a week",
    what: "Call. Don't fill out a form.",
    body: "Some pieces can still make it and some can't. You'll get a straight yes or no, and any rush cost before you commit.",
  },
];

const FAQS = [
  {
    q: "How fast can you turn around event signs and graphics?",
    a: "Posters and banners typically take 5–7 business days from the moment you approve the proof. Table covers run 7–10 days, fabric frames and pop-up displays 10–14, and full trade show booths 14–21. If your date is closer than that, call (770) 744-2536 and we'll tell you what can realistically make it.",
  },
  {
    q: "What do event graphics cost?",
    a: "Posters start at $95, indoor banners at $145, and retractable banners at $185. Acrylic signs, seating charts, bar wraps, cutouts, and dance floor decals are quoted to size, because a two-foot sign and a ten-foot wall aren't the same job. You get one flat number covering design, print, and install if you need it.",
  },
  {
    q: "Do you install everything at the venue?",
    a: "Yes, when the job calls for it. Window vinyl, floor decals, bar wraps, and large backdrops should be installed by someone who does it regularly, so we quote installation with those. Easel signs, table signs, and retractable banners arrive ready to set up yourself.",
  },
  {
    q: "Will vinyl damage the venue's walls, windows, or floor?",
    a: "We use removable vinyl made for temporary installs and check the surface with your venue before printing. Glass and sealed floors are usually straightforward. Fresh paint, textured walls, and unsealed wood are not, and if we think a surface is risky we'll suggest a freestanding piece instead.",
  },
  {
    q: "What's the difference between foam board, Ultraboard, and acrylic?",
    a: "Foam board is light and inexpensive, and ideal for one indoor evening. Ultraboard has a tougher face and stays flatter, so it suits larger signs and anything that travels. Acrylic is the clear, polished one people take home afterward.",
  },
  {
    q: "Can you match my invitations or company branding?",
    a: "Yes. Send the invitation file, brand guide, or even a photo, and we'll build the signage from it. No design yet? We can create the event logo or monogram first, then carry it across every piece.",
  },
  {
    q: "Will there be zombies at my wedding?",
    a: "Only if you invite them. The zombie is our logo, not our style guide. Your event looks like your event.",
  },
];

const TITLE = "Event Signs & Graphics in Cumming, GA | Fast Print & Install";
const DESCRIPTION =
  "Custom event graphics for corporate events, mitzvahs, weddings & birthdays in Cumming, Alpharetta & North Atlanta. Backdrops, welcome signs, acrylic & floor decals.";
const OG_IMAGE = `${SITE_URL}/assets/event-graphics/og.png`;
const OG_ALT =
  "Illustrated event venue with branded doors, welcome sign, photo backdrop, seating chart, bar wrap, and dance floor decal";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "event signs Cumming GA",
    "event graphics Atlanta",
    "step and repeat Alpharetta",
    "mitzvah signs Atlanta",
    "wedding welcome sign Cumming GA",
    "acrylic seating chart Atlanta",
    "dance floor decal Atlanta",
    "corporate event signage Alpharetta",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Branding Zombie Designs",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function JsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Event Signs & Graphics",
      serviceType: "Event signage design, printing, and installation",
      provider: {
        "@type": "LocalBusiness",
        name: "Branding Zombie Designs",
        telephone: "+1-770-744-2536",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Cumming",
          addressRegion: "GA",
          addressCountry: "US",
        },
      },
      areaServed: [
        "Cumming GA",
        "Alpharetta GA",
        "Forsyth County GA",
        "North Metro Atlanta",
      ],
      url: PAGE_URL,
      description: DESCRIPTION,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 2, name: "Event Graphics", item: PAGE_URL },
      ],
    },
  ];
  return blocks.map((b) => (
    <script
      key={b["@type"]}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(b) }}
    />
  ));
}

const H2 =
  "font-[family-name:var(--font-display)] text-[length:var(--text-h2)] leading-tight";
const LINK =
  "underline decoration-[var(--color-dark-border-strong)] underline-offset-4 hover:text-[var(--color-toxic-text)]";

export default function EventGraphicsPage() {
  const hand = HANDS["zh34-highfive-l"];
  return (
    <>
      <Navbar />
      <JsonLd />
      <main id="main-content" tabIndex={-1}>
        {/* ── Hero ── */}
        <Section theme="dark" pad="spacious" className="overflow-hidden">
          <div className="grid grid-cols-1 items-center gap-x-14 gap-y-12 pt-20 lg:grid-cols-12 lg:pt-24">
            <div className="lg:col-span-7">
              <h1 style={{ lineHeight: 1.3 }} className="font-[family-name:var(--font-display)] text-[length:clamp(2.4rem,1.7rem+2.6vw,4rem)] tracking-tight text-[var(--color-dark-text-primary)]">
                Your event has a date.{" "}
                <span className="text-[var(--color-toxic-text)]">
                  Your graphics will be there.
                </span>
              </h1>
              <p className="measure mt-7 text-[length:var(--text-lead)] leading-relaxed text-[var(--color-dark-text-secondary)]">
                Backdrops, welcome signs, acrylics, window vinyl, and dance floor
                decals for corporate events, mitzvahs, weddings, and birthdays
                across Cumming, Alpharetta, and North Atlanta. One studio designs
                it, prints it, and gets it installed.
              </p>
              <p className="mt-8 text-[length:var(--text-body)] text-[var(--color-dark-text-primary)]">
                Event inside a week?{" "}
                <a href={PHONE_HREF} className="font-semibold text-[var(--color-toxic-text)] underline underline-offset-4">
                  Call {PHONE_DISPLAY}
                </a>
              </p>
            </div>
            <div id="event-quote" className="scroll-mt-28 lg:col-span-5">
              <div className="border border-[var(--color-dark-border-strong)] bg-[var(--color-surface)] p-6 md:p-8">
                <ServiceLeadForm
                  slug="event-graphics"
                  serviceName="Event Graphics"
                  variant="hero"
                  tone="dark"
                />
              </div>
            </div>
          </div>
        </Section>

        {/* ── The room ── */}
        <Section theme="parchment" pad="spacious">
          <h2 style={{ lineHeight: 1.3 }} className={`${H2} text-[var(--color-text-primary)]`}>
            Walk the room before you book it.
          </h2>
          <p className="measure mb-7 mt-4 text-[length:var(--text-lead)] leading-relaxed text-[var(--color-text-secondary)]">
            Pick your event and see where print does the work. Order one piece or
            the whole set.
          </p>
          <VenueWalkthrough />
        </Section>

        {/* ── Runway ── */}
        <Section theme="dark" pad="spacious">
          <h2 style={{ lineHeight: 1.3 }} className={H2}>How close is your date?</h2>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {RUNWAY.map((r, i) => (
              <Reveal key={r.when} delay={i * 60}>
                <div className="border-t-2 border-[var(--color-toxic)] pt-5">
                  <p className="text-[length:var(--text-secondary)] font-semibold text-[var(--color-toxic-text)]">
                    {r.when}
                  </p>
                  <h3 className="mt-2 text-[length:var(--text-h4)] font-semibold leading-snug">
                    {r.what}
                  </h3>
                  <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-[var(--color-dark-text-secondary)]">
                    {r.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 style={{ lineHeight: 1.3 }} className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] leading-tight">
                Starting prices, out in the open.
              </h2>
              <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-[var(--color-dark-text-secondary)]">
                Acrylic, Ultraboard, bar wraps, cutouts, and floor decals are
                quoted to size. See the rest of the{" "}
                <a href="/services/print-design" className={LINK}>print catalog</a>{" "}
                or our{" "}
                <a href="/window-clings" className={LINK}>window graphics</a>.
              </p>
            </div>
            <table className="w-full text-left lg:col-span-8">
              <thead>
                <tr className="border-b border-[var(--color-dark-border-strong)] text-[length:var(--text-secondary)] text-[var(--color-dark-text-secondary)]">
                  <th scope="col" className="py-3 pr-4 font-medium">Piece</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Starts</th>
                  <th scope="col" className="py-3 font-medium">Turnaround</th>
                </tr>
              </thead>
              <tbody>
                {PRICED.map((p) => (
                  <tr key={p.slug} className="border-b border-[var(--color-dark-border)] text-[length:var(--text-body)]">
                    <th scope="row" className="py-3.5 pr-4 font-medium">{p.name}</th>
                    <td className="tabular whitespace-nowrap py-3.5 pr-4 text-[var(--color-toxic-text)]">{p.startingPrice}</td>
                    <td className="tabular whitespace-nowrap py-3.5 text-[var(--color-dark-text-secondary)]">{p.turnaround}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── Planners & venues ── */}
        <Section theme="light" pad="spacious" className="overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-x-clip lg:block">
            <ZombieHand
              src={hand.src}
              width={hand.width}
              height={hand.height}
              edge="left"
              behaviors={["peek", "idle"]}
              offset="24%"
              bleed="-30px"
              displayWidth={250}
              rotate={-4}
            />
          </div>
          <div className="relative lg:ml-[30%]">
            <h2 style={{ lineHeight: 1.3 }} className={`${H2} text-[var(--color-text-primary)]`}>
              Planners and venues: you run the show. We&rsquo;ll print it.
            </h2>
            <p className="measure mt-5 text-[length:var(--text-lead)] leading-relaxed text-[var(--color-text-secondary)]">
              We don&rsquo;t plan, cater, or rent furniture, so we&rsquo;re never
              after your client. Send a sketch, a mood board, or finished files.
              We&rsquo;ll handle the artwork, printing, and install under your
              name and stay out of the photos.
            </p>
            <a
              href="#event-quote"
              className="mt-8 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[var(--color-text-primary)] px-7 font-semibold text-white transition-transform duration-150 hover:bg-[var(--color-neon-text)] active:scale-[0.97]"
            >
              Tell us about your events
              <ArrowRight size={16} weight="bold" />
            </a>
          </div>
        </Section>

        {/* ── FAQ + close ── */}
        <SectionSeparator id={7} />
        <Section theme="dark" pad="spacious">
          <div className="mx-auto max-w-3xl">
            <h2 style={{ lineHeight: 1.3 }} className={H2}>Before you order</h2>
            <Accordion className="mt-8 w-full border-t border-[var(--color-dark-border)]">
              {FAQS.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-[length:var(--text-body)] font-semibold text-[var(--color-dark-text-primary)]">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[length:var(--text-secondary)] leading-relaxed text-[var(--color-dark-text-secondary)]">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="mt-16 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p style={{ lineHeight: 1.3 }} className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)]">
                Send the date. We&rsquo;ll work backward.
              </p>
              <a
                href="#event-quote"
                className="inline-flex min-h-[52px] shrink-0 items-center gap-2 rounded-full bg-[var(--color-toxic)] px-7 font-semibold text-[var(--color-grave)] transition-transform duration-150 hover:bg-[var(--color-toxic-deep)] active:scale-[0.97]"
              >
                Get my event quote
                <ArrowRight size={16} weight="bold" />
              </a>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
