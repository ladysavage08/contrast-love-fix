/**
 * Programs and Services — single source of truth.
 *
 * Drives the /programs index and the dynamic /programs/:slug pages.
 * To add a new program, append an entry here — the index tile and detail
 * page will appear automatically. Slugs are kept short, lowercase, and
 * URL-safe. Subtopic `href` is optional (placeholder for future deep-links).
 */

export interface ProgramSubtopic {
  label: string;
  href?: string;
  /** Optional plain-text description shown beneath the link/label. */
  description?: string;
}

export interface Program {
  slug: string;
  title: string;
  /** One-line summary used on the index tile. */
  summary: string;
  /** Longer intro shown at the top of the program page. */
  intro: string;
  subtopics: ProgramSubtopic[];
  /**
   * Optional override that points the index tile to a custom section route
   * (e.g. Environmental Health has its own dedicated section).
   */
  href?: string;
  /** Optional contact override; falls back to the district main line. */
  contact?: {
    phone?: string;
    email?: string;
    note?: string;
  };
}

export const programs: Program[] = [
  {
    slug: "birth-death-certificates",
    title: "Birth/Death Certificates",
    summary:
      "Request certified copies of Georgia birth and death certificates.",
    intro:
      "Vital records services for Georgia birth and death certificates. Eligible family members and legal representatives may request certified copies for school, travel, employment, and estate purposes.",
    subtopics: [
      { label: "Birth Certificate Information" },
      { label: "Death Certificate Information" },
    ],
  },
  {
    slug: "breastfeeding",
    title: "Breastfeeding",
    summary:
      "Education, peer support, and workplace resources for nursing families.",
    intro:
      "We promote breastfeeding as the healthiest start for babies and offer education, peer support, and resources for families and employers across the district.",
    subtopics: [
      { label: "Breastfeeding Promotion" },
      { label: "Breastfeeding Coalition" },
      { label: "BF Employer Information" },
      { label: "BF Mother Friendly Employers" },
      { label: "Are You Hungry?" },
      { label: "Fad diets" },
    ],
  },
  {
    slug: "child-adolescent-health",
    title: "Child/Adolescent Health",
    summary:
      "Well-child care, screenings, and support for infants through adolescents.",
    intro:
      "Programs and services that support healthy growth, development, and safety for infants, children, and adolescents — including specialized services for children with special health care needs.",
    subtopics: [
      { label: "Childhood Safety" },
      {
        label: "Children's Medical Services (CMS)",
        href: "https://dph.georgia.gov/CMS",
      },
      {
        label: "Early Hearing Detection and Intervention (EHDI) / Hearing Screening",
        href: "https://dph.georgia.gov/EHDI",
      },
      {
        label: "Children 1st",
        href: "https://dph.georgia.gov/children1st",
      },
      {
        label: "Babies Can't Wait",
        href: "https://dph.georgia.gov/babies-cant-wait",
      },
      { label: "Infants at High Risk" },
      {
        label: "Safe Sleep Flip Chart – English PDF",
        href: "https://dph.georgia.gov/document/document/safe-sleepflip-chartenglishpdf/download",
      },
      {
        label: "Georgia DPH School Health webpage",
        href: "https://dph.georgia.gov/about-dph/clinical-services/office-nursing/school-health",
        description:
          "DPH Form 3300 is required for children enrolling in a Georgia public school for the first time. The form documents that a child has received vision, hearing, dental, and nutrition screenings, supporting the early identification of health concerns that may affect their learning and overall well-being.",
      },
    ],
  },
  {
    slug: "chronic-disease-prevention",
    title: "Chronic Disease Prevention",
    summary:
      "Screenings, education, and management for long-term health conditions.",
    intro:
      "Resources and clinical services to help residents prevent and manage chronic diseases that affect quality of life and health outcomes across the district.",
    subtopics: [
      { label: "Arthritis" },
      { label: "Asthma" },
      { label: "Cancer" },
      { label: "Diabetes" },
      { label: "Heart Cardiovascular Disease" },
      { label: "Hypertension Management" },
    ],
  },
  {
    slug: "communicable-disease",
    title: "Communicable Disease",
    summary:
      "Surveillance, testing, and education for infectious diseases.",
    intro:
      "We monitor, investigate, and respond to communicable disease in the community, and offer testing, treatment, and education for residents and providers.",
    subtopics: [
      { label: "Diseases Notification Form" },
      { label: "HIV Prevention", href: "/programs/hiv-prevention" },
      { label: "Sexually Transmitted Disease (STD) Info" },
      { label: "Tuberculosis (TB) Info" },
    ],
  },
  {
    slug: "dental",
    title: "Dental",
    summary:
      "Oral health information, forms, and frequently asked questions.",
    intro:
      "Information and resources on oral health, including links, FAQs, and downloadable forms used by district dental services.",
    subtopics: [
      { label: "Dental Facts & Links" },
      { label: "Dental FAQ" },
      { label: "Dental Forms" },
    ],
  },
  {
    slug: "emergency-medical-services",
    title: "Emergency Medical Services",
    summary:
      "Pre-hospital emergency care coordination across the district.",
    intro:
      "Emergency Medical Services (EMS) supports pre-hospital emergency response, licensure, and coordination with local providers across our 13-county service area.",
    subtopics: [],
  },
  {
    slug: "emergency-preparedness",
    title: "Emergency Preparedness",
    summary:
      "Plan, prepare, and respond to public health emergencies.",
    intro:
      "Tools and information to help families, providers, and communities prepare for and respond to public health emergencies — from severe weather to disease outbreaks.",
    subtopics: [
      { label: "Are You Ready?" },
      { label: "Bio-terrorism agents/Diseases" },
      { label: "MRC" },
    ],
  },
  {
    slug: "environmental-health",
    title: "Environmental Health",
    summary:
      "Inspections and permitting that protect public safety.",
    intro:
      "Environmental Health protects public safety through restaurant and pool inspections, on-site sewage permitting, rabies control, and a range of other regulatory programs.",
    href: "/environmental-health",
    subtopics: [
      { label: "Foodservice", href: "/environmental-health/foodservice" },
      { label: "Wastewater Management", href: "/environmental-health/wastewater-management" },
      { label: "Hotels, Motels and Campgrounds", href: "/environmental-health/hotels-motels-campgrounds" },
      { label: "Public Swimming Pools", href: "/environmental-health/public-swimming-pools" },
      { label: "Rabies Control", href: "/environmental-health/rabies-control" },
      { label: "Injury Prevention", href: "/environmental-health/injury-prevention" },
      { label: "Tattoo and Body Piercing", href: "/environmental-health/tattoo-and-body-piercing" },
      { label: "Well Water", href: "/environmental-health/well-water" },
      { label: "Restaurant Scores", href: "/environmental-health/restaurant-scores" },
    ],
  },
  {
    slug: "epidemiology",
    title: "Epidemiology",
    summary:
      "Disease tracking and public health investigation.",
    intro:
      "Our epidemiology team tracks disease trends, investigates outbreaks, and serves as a liaison between providers, partners, and the public.",
    subtopics: [{ label: "Public Health Liaison" }],
  },
  {
    slug: "home-visiting-program",
    title: "DPH Home Visiting Program",
    summary:
      "Free home visiting services provided by public health nurses and trained staff to support expectant mothers during pregnancy through the first year of the baby's life.",
    intro:
      "Free home visiting services for expectant mothers from pregnancy through the first year of their baby's life, provided by public health nurses and trained staff at no cost to patients or providers.",
    href: "/programs/home-visiting-program",
    subtopics: [],
  },
  {
    slug: "hiv-prevention",
    title: "HIV Prevention",
    summary:
      "Free HIV testing, condoms, self-test information, PrEP education and referrals, linkage to care, and community outreach.",
    intro:
      "Confidential HIV testing and prevention resources available throughout the East Central Health District.",
    href: "/programs/hiv-prevention",
    subtopics: [
      { label: "FREE Walk-In HIV Testing", href: "/programs/hiv-prevention#testing" },
      { label: "FREE Condoms", href: "/programs/hiv-prevention#condoms" },
      { label: "FREE HIV Self-Test Kits", href: "/programs/hiv-prevention#self-test-kits" },
      { label: "PrEP Education & Referrals", href: "/programs/hiv-prevention#prep" },
      { label: "Linkage to Care", href: "/programs/hiv-prevention#linkage-to-care" },
      { label: "HIV Prevention Outreach", href: "/programs/hiv-prevention#outreach" },
      { label: "HIV & AIDS: The Basics", href: "/health/hiv-aids" },
    ],
  },
  {
    slug: "immunizations",
    title: "Immunizations",
    summary:
      "Vaccines for children, adolescents, and adults.",
    intro:
      "Routine and travel vaccines for all ages, plus seasonal flu information and Georgia immunization requirements for school and child care.",
    subtopics: [
      { label: "Immunization Resources" },
      { label: "Flu Information" },
    ],
  },
  {
    slug: "mosquito-control",
    title: "Mosquito Control",
    summary:
      "Surveillance, education, and integrated mosquito management.",
    intro:
      "An integrated mosquito management program serving residents through surveillance, education, inspections, and response to community requests.",
    subtopics: [
      { label: "Education & Outreach" },
      { label: "Mosquito and Tick Surveillance" },
      { label: "Integrated Mosquito Management" },
      { label: "Detention & Retention Pond Inspections" },
      { label: "311 Customer Requests for Mosquito Assessments" },
      { label: "Tire Clean-Up & Property Inspections" },
      { label: "Neglected Swimming Pool Inspections" },
    ],
  },
  {
    slug: "nutrition-and-wic",
    title: "Nutrition and WIC",
    summary:
      "Supplemental nutrition and education for women, infants, and children.",
    intro:
      "The Women, Infants, and Children (WIC) Supplemental Nutrition Program provides nutritious foods, education, and breastfeeding support to eligible families, alongside community-based nutrition services.",
    href: "/wic",
    subtopics: [
      { label: "WIC Program Overview", href: "/wic" },
      { label: "Qualifying for WIC", href: "/wic" },
      { label: "WIC Approved Foods", href: "/wic" },
      { label: "Population-Based Nutrition Services" },
      { label: "Community Activities" },
    ],
  },
  {
    slug: "project-impact-augusta",
    title: "Project Impact Augusta",
    summary:
      "Care connections, case management, housing assistance, and support for individuals living with HIV/AIDS.",
    intro:
      "Project Impact Augusta provides client-centered care connections, case management, housing assistance, and supportive services for individuals living with HIV/AIDS.",
    href: "/programs/project-impact-augusta",
    subtopics: [
      {
        label: "Request Free Condoms by Mail",
        href: "https://forms.cloud.microsoft/g/5avd7qg7TA",
        description:
          "Use the confidential online form to have free condoms mailed to you discreetly.",
      },
    ],
  },
  {
    slug: "teen-pregnancy-prevention",
    title: "Teen Pregnancy Prevention",
    summary:
      "Education, services, and resources for adolescents and providers.",
    intro:
      "Teen pregnancy prevention services include education, clinical care, training for adolescent health professionals, and links to trusted resources for teens and families.",
    subtopics: [
      { label: "Prevention Services" },
      { label: "Teen Links" },
      { label: "Adolescent Health Training" },
      { label: "Reproductive Health Care" },
      { label: "Stats" },
      { label: "Fact Sheets" },
    ],
  },
  {
    slug: "tobacco-use-prevention",
    title: "Tobacco Use Prevention",
    summary:
      "Education and resources to prevent and reduce tobacco use.",
    intro:
      "Education, cessation resources, and policy support to prevent tobacco use and protect community members from secondhand smoke.",
    subtopics: [],
  },
  {
    slug: "womens-health",
    title: "Women's Health",
    summary:
      "Preventive care and screenings for women — and resources for men.",
    intro:
      "Preventive services and screenings that support women's health across the lifespan, including breast and cervical cancer prevention, preconception health, and related resources for men.",
    href: "/womens-health",
    subtopics: [
      { label: "Breast and Cervical Cancer Prevention (BCCP)", href: "/womens-health/bccp" },
      { label: "Family Planning / Reproductive Health", href: "/womens-health/family-planning" },
      { label: "Preconception Health", href: "/womens-health/preconception-health" },
      { label: "Healthy Pregnancy Support", href: "/healthy-pregnancy-support" },
      { label: "Breast Health", href: "/womens-health/breast-health" },
      { label: "Cervical Health", href: "/womens-health/cervical-health" },
      { label: "Cancer Screening Services", href: "/womens-health/cancer-screening-services" },
      { label: "Men's Health", href: "/womens-health/mens-health" },
    ],
  },
];

export const getProgramBySlug = (slug: string): Program | undefined =>
  programs.find((p) => p.slug === slug);
