import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, ExternalLink, HeartHandshake, Home, MapPin, Ribbon, ShieldCheck, Check, X } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroImg from "@/assets/world-aids-day-2026.jpg";

/**
 * HIV & AIDS: Understanding, Prevention, Testing & Treatment (/health/hiv-aids).
 * Permanent educational page. Medical statements paraphrase the CDC and WHO pages in RESOURCES.
 * ECHD service details live on the linked service pages — no hours, prices or locations are stated here.
 */
const CDC = "https://www.cdc.gov/hiv";
const RESOURCES = [
  { href: "https://www.who.int/campaigns/world-aids-day/2026", label: "World Health Organization — World AIDS Day 2026" },
  { href: "https://www.cdc.gov/world-aids-day/index.html", label: "CDC — World AIDS Day" },
  { href: `${CDC}/about/index.html`, label: "CDC — About HIV" },
  { href: `${CDC}/causes/index.html`, label: "CDC — How HIV Spreads" },
  { href: `${CDC}/testing/index.html`, label: "CDC — HIV Testing" },
  { href: `${CDC}/prevention/index.html`, label: "CDC — Preventing HIV" },
  { href: `${CDC}/treatment/index.html`, label: "CDC — Treating HIV" },
  { href: `${CDC}/living-with/index.html`, label: "CDC — Living with HIV" },
];

const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ribbon";
const btnPrimary = `inline-flex min-h-11 items-center justify-center gap-2 rounded bg-ribbon px-5 py-2.5 text-sm font-semibold text-ribbon-foreground hover:bg-ribbon-hover ${focusRing}`;
const btnOutline = `inline-flex min-h-11 items-center justify-center gap-2 rounded border-2 border-ribbon bg-background px-5 py-2.5 text-sm font-semibold text-ribbon hover:bg-ribbon-soft ${focusRing}`;
const textLink = `inline-flex items-baseline gap-1 font-semibold text-ribbon underline underline-offset-4 hover:text-ribbon-hover ${focusRing}`;
const h2 = "flex items-center gap-3 text-2xl font-bold sm:text-3xl";
const prose = "mt-4 max-w-3xl space-y-3 text-lg leading-relaxed text-foreground/90";

const Ext = ({ href, label, className = textLink }: { href: string; label: string; className?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    <ExternalLink className="h-4 w-4 shrink-0 self-center" aria-hidden="true" />
    {label}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

const Heading = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className={h2}>
    <Ribbon className="h-7 w-7 shrink-0 text-ribbon" aria-hidden="true" />
    <span>{children}</span>
  </h2>
);

const onThisPage = [
  { href: "#what-is-hiv", label: "What Is HIV?" },
  { href: "#hiv-vs-aids", label: "HIV vs. AIDS" },
  { href: "#transmission", label: "How HIV Is Transmitted" },
  { href: "#testing", label: "Why Testing Matters" },
  { href: "#prevention", label: "HIV Prevention" },
  { href: "#living-with-hiv", label: "Living With HIV" },
  { href: "#echd-services", label: "HIV Services at ECHD" },
  { href: "#faq", label: "Frequently Asked Questions" },
];

const spreads = [
  "Anal or vaginal sex with someone who has HIV, without a condom or medicine to prevent or treat HIV",
  "Sharing needles, syringes, or other injection equipment",
  "Less commonly, from a mother to her baby during pregnancy, birth, or breastfeeding",
];
const doesNotSpread = [
  "Hugging, shaking hands, or other everyday contact",
  "Sharing food, drinks, or dishes",
  "Sharing toilets, or through air or water",
  "Saliva, tears, or sweat",
  "Mosquitoes, ticks, or other insects",
];

const prevention = [
  { title: "Condoms", body: "Using condoms the right way every time you have sex lowers the chance of getting or passing on HIV and other sexually transmitted infections." },
  { title: "PrEP (pre-exposure prophylaxis)", body: "Medicine that people who do not have HIV can take to help prevent getting it. A health care provider can help you decide whether PrEP is right for you." },
  { title: "PEP (post-exposure prophylaxis)", body: "Medicine taken after a possible exposure to HIV. PEP is for emergencies and must be started within 72 hours, so contact a health care provider or emergency room right away." },
  { title: "Never sharing injection equipment", body: "Using new, sterile needles and syringes every time, and never sharing them, prevents HIV from passing through blood." },
];

const services = [
  { to: "/programs/hiv-prevention", icon: ShieldCheck, title: "HIV Prevention Program", body: "Testing information, free condoms, self-test kits, PrEP education and referrals, and connection to care." },
  { to: "/wego/schedule", icon: CalendarDays, title: "Mobile Health Clinic Schedule", body: "Rapid HIV testing is available on the Mobile Health Clinic. See confirmed dates and stops." },
  { to: "/programs/project-impact-augusta", icon: HeartHandshake, title: "Project Impact Augusta", body: "Care connections, case management, and supportive services for people living with HIV." },
  { to: "/hopwa", icon: Home, title: "HOPWA Services", body: "Housing assistance and supportive services for individuals and families affected by HIV/AIDS." },
  { to: "/counties", icon: MapPin, title: "County Health Departments", body: "Find the location and contact information for your local health department." },
];

const faqs = [
  { q: "Can HIV be treated?", a: "Yes. There is currently no cure for HIV, but it can be treated. HIV medicine, called antiretroviral therapy (ART), controls the virus. People who start treatment and stay on it can live long, healthy lives." },
  { q: "Who should get tested for HIV?", a: "CDC recommends that everyone between the ages of 13 and 64 get tested for HIV at least once. People with certain risk factors should get tested more often. A health care provider can help you decide how often is right for you." },
  { q: "Are HIV and AIDS the same thing?", a: "No. HIV is the virus. AIDS is the most advanced stage of HIV infection. A person living with HIV does not automatically have AIDS, and with treatment many people never develop it." },
  { q: "How can I protect myself from HIV?", a: "Use condoms the right way every time you have sex, never share needles or other injection equipment, and ask a health care provider about PrEP. If you think you were recently exposed, ask about PEP right away — it must be started within 72 hours. Getting tested and knowing your status is also an important step." },
];

const HivAids = () => {
  useEffect(() => {
    document.title = "HIV & AIDS: Understanding, Prevention, Testing & Treatment | East Central Health District";
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <SiteHeader />
      <main id="main">
        <section className="border-b border-border bg-ribbon-soft">
          <div className="container py-10 sm:py-14">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
              <Link to="/" className="text-primary underline-offset-2 hover:underline">Home</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link to="/programs" className="text-primary underline-offset-2 hover:underline">Programs &amp; Services</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span aria-current="page">HIV &amp; AIDS</span>
            </nav>
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-ribbon">
                  <Ribbon className="h-5 w-5" aria-hidden="true" />Public health education
                </p>
                <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-5xl">
                  HIV &amp; AIDS: Understanding, Prevention, Testing &amp; Treatment
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-foreground/90">
                  HIV can be prevented, and it can be treated. Knowing the facts, knowing your status, and having
                  access to care make a difference for you and for our community.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href="#echd-services" className={btnPrimary}>Find HIV Services Near You<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                  <Link to="/wego/schedule" className={btnOutline}><CalendarDays className="h-4 w-4" aria-hidden="true" />Mobile Health Clinic Schedule</Link>
                </div>
              </div>
              <figure>
                <img src={heroImg} width={1600} height={750} alt="Two people's hands passing a medicine bottle marked with a red HIV awareness ribbon." className="h-auto w-full rounded-lg shadow-sm" />
                <figcaption className="mt-2 text-sm text-muted-foreground">
                  World AIDS Day 2026 campaign image: “Ending AIDS starts with access.” Source: World Health Organization.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <div className="container max-w-5xl space-y-14 py-12">
          <nav aria-labelledby="on-this-page" className="rounded-lg border border-border bg-card p-5 sm:p-6">
            <h2 id="on-this-page" className="text-lg font-semibold">On this page</h2>
            <ul className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {onThisPage.map((l) => (
                <li key={l.href}><a href={l.href} className={`${textLink} min-h-11 items-center font-medium`}>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="what-is-hiv" className="scroll-mt-24">
            <Heading id="what-is-hiv">What Is HIV?</Heading>
            <div className={prose}>
              <p>HIV (human immunodeficiency virus) is a virus that attacks the body's immune system — the system that helps the body fight off infections and illness.</p>
              <p>Without treatment, HIV can progress to AIDS. There is currently no cure, but HIV can be controlled with medical care. People who get on and stay on effective HIV treatment can live long, healthy lives.</p>
            </div>
          </section>

          <section aria-labelledby="hiv-vs-aids" className="scroll-mt-24">
            <Heading id="hiv-vs-aids">What's the Difference Between HIV and AIDS?</Heading>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border-t-4 border-ribbon bg-card p-6 ring-1 ring-border">
                <h3 className="text-xl font-semibold">HIV is the virus</h3>
                <p className="mt-2 leading-relaxed text-foreground/90">HIV is the virus that causes infection. A person can live with HIV for many years, and with treatment the virus can be kept under control.</p>
              </div>
              <div className="rounded-lg border-t-4 border-ribbon bg-card p-6 ring-1 ring-border">
                <h3 className="text-xl font-semibold">AIDS is the most advanced stage</h3>
                <p className="mt-2 leading-relaxed text-foreground/90">AIDS (acquired immunodeficiency syndrome) is the most advanced stage of HIV infection, when the immune system has been badly damaged.</p>
              </div>
            </div>
            <p className="mt-5 max-w-3xl rounded-lg border-l-4 border-ribbon bg-ribbon-soft p-4 text-lg leading-relaxed">
              <strong>A person living with HIV does not automatically have AIDS.</strong> HIV treatment can slow or prevent
              the virus from progressing, and many people who take treatment as prescribed never develop AIDS.
            </p>
          </section>

          <section aria-labelledby="transmission" className="scroll-mt-24">
            <Heading id="transmission">How Is HIV Transmitted?</Heading>
            <div className={prose}>
              <p>HIV is passed through certain body fluids — blood, semen, pre-seminal fluid, rectal fluids, vaginal fluids, and breast milk — from a person who has HIV. Most people who get HIV get it in one of these ways:</p>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="text-xl font-semibold">HIV can spread through</h3>
                <ul className="mt-3 space-y-2">
                  {spreads.map((t) => (
                    <li key={t} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-ribbon" /><span>{t}</span></li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-muted/40 p-6">
                <h3 className="text-xl font-semibold">HIV does <span className="underline">not</span> spread through</h3>
                <ul className="mt-3 space-y-2">
                  {doesNotSpread.map((t) => (
                    <li key={t} className="flex gap-3"><X className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" /><span>{t}</span></li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-5 max-w-3xl leading-relaxed text-foreground/90">
              You cannot get HIV from being around, working with, or caring for someone who is living with HIV.
              Understanding how HIV does and does not spread helps reduce fear and stigma.{" "}
              <Ext href={`${CDC}/causes/index.html`} label="Read CDC's guide to how HIV spreads" />
            </p>
          </section>

          <section aria-labelledby="testing" className="scroll-mt-24 rounded-lg border border-ribbon-medium bg-ribbon-soft p-6 sm:p-8">
            <Heading id="testing">Why HIV Testing Matters</Heading>
            <div className={prose}>
              <p><strong>The only way to know if you have HIV is to get tested.</strong> Some people have flu-like symptoms a few weeks after infection, but many have no symptoms at all, and those symptoms can be caused by other illnesses. You cannot rely on how you feel.</p>
              <p>Knowing your status gives you information to protect your health. If your result is positive, you can start treatment early, which helps you stay healthy and protects your partners. If your result is negative, you can take steps to stay that way.</p>
              <p>CDC recommends that everyone between the ages of 13 and 64 get tested at least once, and that people with certain risk factors get tested more often.</p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/programs/hiv-prevention#testing" className={btnPrimary}>HIV Testing Through ECHD<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Ext href={`${CDC}/testing/index.html`} label="CDC: HIV Testing" className={btnOutline} />
            </div>
          </section>

          <section aria-labelledby="prevention" className="scroll-mt-24">
            <Heading id="prevention">HIV Prevention</Heading>
            <p className={prose}>Today, more tools than ever are available to prevent HIV. You can use one or combine several.</p>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {prevention.map((p) => (
                <li key={p.title} className="flex gap-3 rounded-lg border border-border bg-card p-5">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-ribbon" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold">{p.title}</h3>
                    <p className="mt-1 leading-relaxed text-foreground/90">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5"><Ext href={`${CDC}/prevention/index.html`} label="Read CDC's HIV prevention guidance" /></p>
          </section>

          <section aria-labelledby="living-with-hiv" className="scroll-mt-24">
            <Heading id="living-with-hiv">Living With HIV</Heading>
            <div className={prose}>
              <p>HIV is no longer the diagnosis it once was. HIV treatment, called antiretroviral therapy (ART), is medicine taken as prescribed by a health care provider. Starting treatment as soon as possible after diagnosis, and staying on it, helps people living with HIV live long, healthy lives.</p>
              <p>Treatment lowers the amount of HIV in the blood, known as the viral load. It can become so low that a test cannot detect it. This is called an undetectable viral load.</p>
            </div>
            <div className="mt-5 max-w-3xl rounded-lg bg-ribbon p-6 text-ribbon-foreground sm:p-8">
              <h3 className="text-xl font-bold sm:text-2xl">Undetectable = Untransmittable (U=U)</h3>
              <p className="mt-2 text-lg leading-relaxed">
                People living with HIV who achieve and maintain an undetectable viral load through treatment do not
                transmit HIV to their sexual partners.
              </p>
            </div>
            <p className="mt-5 max-w-3xl leading-relaxed text-foreground/90">
              People living with HIV deserve respect, support, and care — never judgment.{" "}
              <Ext href={`${CDC}/living-with/index.html`} label="CDC: Living with HIV" />
            </p>
          </section>

          <section aria-labelledby="echd-services" className="scroll-mt-24">
            <Heading id="echd-services">HIV Services at East Central Health District</Heading>
            <div className={prose}>
              <p>East Central Health District connects people with HIV prevention resources, testing, and support. Our Mobile Health Clinic offers rapid HIV testing, bringing this service directly into the communities we serve.</p>
              <p>Please check the schedule or contact us before you visit to confirm what is available at a specific location.</p>
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(({ to, icon: Icon, title, body }) => (
                <li key={to}>
                  <Link to={to} className={`group flex h-full flex-col rounded-lg border border-border bg-card p-5 hover:border-ribbon hover:bg-ribbon-soft ${focusRing}`}>
                    <Icon className="h-6 w-6 text-ribbon" aria-hidden="true" />
                    <span className="mt-3 text-lg font-semibold text-ribbon underline-offset-4 group-hover:underline">{title}</span>
                    <span className="mt-1 text-foreground/90">{body}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="faq" className="scroll-mt-24">
            <Heading id="faq">Frequently Asked Questions</Heading>
            <Accordion type="multiple" className="mt-4 rounded-lg border border-border bg-card px-4 sm:px-6">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`}>
                  <AccordionTrigger className={`min-h-11 text-left text-lg font-semibold ${focusRing}`}>{f.q}</AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-foreground/90">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <section aria-labelledby="resources" className="border-t border-border pt-8">
            <h2 id="resources" className="text-xl font-semibold">Resources</h2>
            <p className="mt-2 text-sm text-muted-foreground">The information on this page is based on these official sources.</p>
            <ul className="mt-3 space-y-2">
              {RESOURCES.map((s) => <li key={s.href}><Ext href={s.href} label={s.label} /></li>)}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              This page provides general information and is not medical advice. Talk with a health care provider about
              your own health.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default HivAids;
