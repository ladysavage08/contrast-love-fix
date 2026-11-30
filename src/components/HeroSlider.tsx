import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useHeroSlides } from "@/hooks/useHeroSlides";
import { cn } from "@/lib/utils";

import communityCrowd from "@/assets/slide-community-crowd.jpg";
import mobileClinic from "@/assets/hero-mobile-clinic.jpg";
import immunization from "@/assets/slide-immunization.jpg";
import preparednessMonth from "@/assets/national-preparedness-month.jpg";
import diabetesAwareness from "@/assets/slide-diabetes-awareness-v2.jpg";
import breastCancerAwareness from "@/assets/slide-breast-cancer-awareness.jpg";
import worldAidsDay from "@/assets/world-aids-day-2026.jpg";

type Slide = {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Optional supporting sentence shown under the subtitle. */
  body?: string;
  /** Optional image source credit shown in the corner of the slide. */
  credit?: string;
  /** Optional classes for the text column, e.g. a narrower width so text stays clear of the photo's subject. */
  textClass?: string;
  /** Optional classes replacing the dark overlay gradient, for photos that are light behind the caption. */
  overlay?: string;
  cta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** Tailwind object-position classes, e.g. "object-center sm:object-right". Keeps focal subject visible across breakpoints. */
  focal?: string;
  /** ISO timestamp after which the slide is hidden automatically. */
  expiresAt?: string;
  /** ISO timestamp before which the slide is hidden. */
  startsAt?: string;
};

/** True when a slide is inside its scheduled window at time `now`. */
export const isSlideActive = (s: { startsAt?: string; expiresAt?: string }, now: number) =>
  (!s.startsAt || new Date(s.startsAt).getTime() <= now) &&
  (!s.expiresAt || new Date(s.expiresAt).getTime() > now);

/** Fallback slides used when no admin-managed slides exist or fetch fails. */
export const defaultSlides: Slide[] = [
  {
    image: worldAidsDay,
    alt: "Two people's hands passing a medicine bottle marked with a red HIV awareness ribbon.",
    eyebrow: "",
    title: "World AIDS Day 2026",
    subtitle: "Ending AIDS Starts With Access.",
    body: "This December 1, join East Central Health District in raising awareness, reducing stigma, and expanding access to HIV prevention, testing, treatment, and care.",
    credit: "Image: World Health Organization",
    cta: { label: "Learn About HIV & AIDS", href: "/health/hiv-aids" },
    // Narrower text column so the caption stays clear of the ribbon, the arrows and the slide dots.
    textClass: "px-14 pt-10 sm:max-w-[31rem] sm:pb-20 sm:pl-16 md:pb-20 md:pl-16",
    // Dark behind the caption for AA contrast, clearer over the ribbon (beside the text on wide screens, below it on phones).
    overlay:
      "max-sm:bg-[linear-gradient(to_bottom,hsl(var(--foreground)/0.97)_0,hsl(var(--foreground)/0.97)_5.5rem,hsl(var(--foreground)/0.84)_9rem,hsl(var(--foreground)/0.82)_16.5rem,hsl(var(--foreground)/0.3)_18.5rem,hsl(var(--foreground)/0.3)_21rem,hsl(var(--foreground)/0.8)_23.5rem)] sm:bg-[linear-gradient(to_right,hsl(var(--foreground)/0.88)_0,hsl(var(--foreground)/0.82)_26rem,hsl(var(--foreground)/0)_40rem)]",
    // Keep the red ribbon visible beside (wide screens) or below (phones) the caption instead of under it.
    focal: "max-sm:top-24 max-sm:h-[110%] max-sm:object-[60%_center] sm:w-[max(100%,58rem)] sm:max-w-none",
    // Nov 30, 2026 12:00 a.m. through Dec 2, 2026 12:00 a.m. EST (America/New_York).
    startsAt: "2026-11-30T00:00:00-05:00",
    expiresAt: "2026-12-02T00:00:00-05:00",
  },
  {
    image: diabetesAwareness,
    alt: "A smiling multigenerational family in blue clothing in an autumn park beside a silver diabetes awareness ribbon with a blue circle.",
    eyebrow: "American Diabetes Month",
    title: "November Is American Diabetes Month",
    subtitle: "Know Your Risk. Protect Your Health.",
    cta: { label: "Learn More", href: "/diabetes-awareness-month" },
    focal: "object-right sm:object-center",
    // Nov 1, 2026 12:00 a.m. EDT through Dec 1, 2026 12:00 a.m. EST (America/New_York).
    startsAt: "2026-11-01T00:00:00-04:00",
    expiresAt: "2026-12-01T00:00:00-05:00",
  },
  {
    image: breastCancerAwareness,
    alt: "A pink awareness ribbon on a raspberry and pink background.",
    eyebrow: "Breast Cancer Awareness Month",
    title: "October Is Breast Cancer Awareness Month",
    subtitle: "Know the Signs. Understand Your Risk. Take Action.",
    cta: { label: "Learn More", href: "/breastcancer" },
    focal: "object-[85%_center] sm:object-center",
    // Hidden automatically from Nov 1, 2026 (Oct 31 11:59:59 p.m. Eastern, UTC-4). Entry is kept for review.
    expiresAt: "2026-10-31T23:59:59-04:00",
  },
  {
    image: preparednessMonth,
    alt: "Emergency supply kit with the words September is National Preparedness Month—Prepare Today. Stay Ready.",
    eyebrow: "Prepare Today. Stay Ready.",
    title: "September Is National Preparedness Month",
    cta: {
      label: "Learn How to Prepare",
      href: "/news/september-is-national-preparedness-month-2026",
    },
    // Keep the supply-kit photo in frame on small screens; text lives in the caption.
    focal: "object-[60%_center] sm:object-center",
    // Sept 30, 2026 at 11:59:59 p.m. Eastern (UTC-4)
    expiresAt: "2026-09-30T23:59:59-04:00",
  },
  {
    image: mobileClinic,
    alt: "East Central Public Health District Mobile Health Clinic vehicle with DPH branding and the slogan 'We Go Where You Are!'",
    eyebrow: "Care that comes to you",
    title: "The Mobile Health Clinic brings services to your neighborhood.",
    cta: { label: "See the schedule", href: "/wego/schedule" },
    focal: "object-[60%_center] sm:object-[70%_center]",
  },
  {
    image: communityCrowd,
    alt: "Illustration of a large, diverse crowd of people representing the communities served across East Central Georgia.",
    eyebrow: "Serving 13 Counties",
    title: "Public health for every person, every community.",
    cta: { label: "Explore our programs", href: "/programs" },
    focal: "object-[center_top] sm:object-[center_30%]",
  },
  {
    image: immunization,
    alt: "A nurse administering an immunization to a patient's arm.",
    eyebrow: "Immunizations",
    title: "Stay protected — vaccines for every age.",
    cta: { label: "Find a clinic near you", href: "/counties" },
  },
];


const HeroSlider = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const { slides: dbSlides, loading } = useHeroSlides();
  // Re-check the schedule every minute so timed slides start/stop without a page refresh.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  // Map DB slides into the existing Slide shape so the render code below stays unchanged.
  const slides: Slide[] =
    !loading && dbSlides && dbSlides.length > 0
      ? dbSlides.map((s) => ({
          image: s.image_url || mobileClinic,
          alt: s.image_alt || "",
          eyebrow: s.eyebrow ?? "",
          title: s.title,
          subtitle: s.subtitle ?? undefined,
          cta: {
            label: s.cta_label ?? "",
            href: s.cta_href ?? "#",
          },
          secondaryCta:
            s.secondary_cta_label && s.secondary_cta_href
              ? { label: s.secondary_cta_label, href: s.secondary_cta_href }
              : undefined,
          focal: s.focal ?? undefined,
        }))
      : defaultSlides.filter((s) => isSlideActive(s, now));

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured public health programs"
      className="relative overflow-hidden rounded-lg border border-border"
    >
      <Carousel
        opts={{ loop: true }}
        setApi={setApi}
        className="w-full"
      >
        <CarouselContent>
          {slides.map((slide, i) => (
            <CarouselItem
              key={`${i}-${slide.image}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${i + 1} of ${slides.length}`}
            >
              {/* Editorial mobile aspect; image as background, content stacked at bottom.
                  Mobile uses min-height instead of fixed aspect so long captions/CTA never clip. */}
              <div className="relative w-full min-h-[420px] sm:min-h-0 sm:aspect-[16/9] md:aspect-[16/7]">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  width={1280}
                  height={576}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding={i === 0 ? "sync" : "async"}
                  className={`absolute inset-0 h-full w-full object-cover ${slide.focal ?? "object-center"}`}
                />
                {/* Stronger bottom gradient on phones for readable caption; sides on desktop. */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/75 to-foreground/20 sm:bg-gradient-to-r sm:from-foreground/85 sm:via-foreground/55 sm:to-transparent",
                    slide.overlay,
                  )}
                />
                {/* Mouse-only convenience: whole slide links to the same place as the button.
                    Hidden from keyboard/AT so the visible button stays the single stop. */}
                {slide.cta.href && slide.cta.href !== "#" ? (
                  <a
                    href={slide.cta.href}
                    aria-hidden="true"
                    tabIndex={-1}
                    className="absolute inset-0"
                  >
                    <span className="sr-only">{slide.title}</span>
                  </a>
                ) : null}
                {slide.credit ? (
                  <p className="absolute right-2 top-2 rounded bg-foreground/80 px-2 py-1 text-xs text-background">
                    {slide.credit}
                  </p>
                ) : null}
                {/* pb-20 on mobile clears the dots pill so the CTA is always fully visible. */}
                <div className={cn("relative flex h-full w-full min-w-0 max-w-2xl flex-col justify-end gap-2.5 p-4 pb-20 text-background sm:justify-center sm:gap-3 sm:p-8 sm:pb-8 md:p-10", slide.textClass)}>
                  {slide.eyebrow ? (
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-background/90 sm:text-sm">
                      {slide.eyebrow}
                    </p>
                  ) : null}
                  <h2 className="break-words text-lg font-bold leading-snug sm:text-3xl sm:leading-tight md:text-4xl">
                    {slide.title}
                  </h2>
                  {slide.subtitle ? (
                    <p className="max-w-xl text-sm text-background/90 sm:text-base">
                      {slide.subtitle}
                    </p>
                  ) : null}
                  {slide.body ? (
                    <p className="max-w-xl text-sm text-background">{slide.body}</p>
                  ) : null}
                  <div className="mt-1 flex flex-wrap items-center gap-2 sm:mt-2">
                    {slide.cta.label ? (
                      <a
                        href={slide.cta.href}
                        className="inline-flex w-fit max-w-full items-center gap-2 rounded bg-background px-4 py-2.5 text-sm font-semibold text-primary hover:bg-background/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background sm:py-3"
                      >
                        <span className="truncate">{slide.cta.label}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : null}
                    {slide.secondaryCta ? (
                      <a
                        href={slide.secondaryCta.href}
                        className="inline-flex w-fit max-w-full items-center gap-2 rounded border border-background/80 px-4 py-2.5 text-sm font-semibold text-background hover:bg-background/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background sm:py-3"
                      >
                        <span className="truncate">{slide.secondaryCta.label}</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Prev/Next — overridden to use brand tokens with strong contrast */}
        <CarouselPrevious
          aria-label="Previous slide"
          className="left-2 h-9 w-9 border-0 bg-brand text-brand-foreground hover:bg-brand-hover hover:text-brand-foreground sm:left-3 sm:h-11 sm:w-11"
        />
        <CarouselNext
          aria-label="Next slide"
          className="right-2 h-9 w-9 border-0 bg-brand text-brand-foreground hover:bg-brand-hover hover:text-brand-foreground sm:right-3 sm:h-11 sm:w-11"
        />
      </Carousel>

      <div className="absolute bottom-3 left-1/2 flex max-w-[calc(100%-1rem)] -translate-x-1/2 items-center gap-3 rounded-full bg-foreground/70 px-3 py-2 backdrop-blur">
        <ul className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
          {slides.map((_, i) => (
            <li key={i}>
              <button
                type="button"
                role="tab"
                aria-selected={current === i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => api?.scrollTo(i)}
                className={`block h-2 min-h-[44px] rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background ${
                  current === i
                    ? "w-8 bg-background sm:w-11"
                    : "w-8 bg-background/60 hover:bg-background/90 sm:w-11"
                }`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HeroSlider;
