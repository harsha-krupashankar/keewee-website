import type { PortableTextBlock } from "@portabletext/types";

/**
 * Shapes returned by the projections in `sanity/lib/queries.ts`.
 *
 * Written by hand so the app is type-safe without anyone having to run typegen
 * first, and so component props read as `HomePage` rather than
 * `HOME_PAGE_QUERY_RESULT`.
 *
 * KEEPING THESE HONEST: `npm run typegen` derives `sanity/sanity.types.ts` from
 * the real schema and the real GROQ. After changing either, run it and diff the
 * corresponding `*_QUERY_RESULT` against the type here. The two agree today,
 * apart from Portable Text: typegen emits the block shape from the schema, while
 * `@portabletext/react` needs its own nominal `PortableTextBlock`, so
 * `Headline` / `RichText` below are declared in the renderer's terms.
 *
 * Absent fields are `null`, not `undefined` — that is what the Content Lake
 * returns. Optional-and-nullable (`?: T | null`) is used throughout so both
 * spellings are accepted and every consumer just tests for falsiness.
 */

export type SanityImage = {
  asset?: { _ref: string; _type: "reference" };
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
  alt?: string | null;
  caption?: string | null;
  lqip?: string | null;
  dimensions?: { width: number; height: number; aspectRatio: number } | null;
};

export type Link = {
  label: string;
  href: string;
  openInNewTab?: boolean | null;
};

export type Cta = {
  primary?: Link | null;
  secondary?: Link | null;
};

export type Seo = {
  title?: string | null;
  description?: string | null;
  image?: SanityImage | null;
  noIndex?: boolean | null;
};

/** Portable text restricted to one line, carrying the highlight/green/rust marks. */
export type Headline = PortableTextBlock[];

export type RichText = PortableTextBlock[];

export type SectionHeader = {
  eyebrow?: string | null;
  headline?: Headline | null;
  sticker?: string | null;
  intro?: RichText | null;
};

export type PageHero = {
  badge?: string | null;
  headline?: Headline | null;
  intro?: RichText | null;
  cta?: Link | null;
  sticker?: string | null;
};

export type TitledCard = {
  title: string;
  description: string;
  tag?: string | null;
};

export type FaqItem = {
  question: string;
  answer: RichText;
};

export type FunnelStage = {
  title: string;
  tag?: string | null;
  description: string;
  bullets?: string[] | null;
  barWidth: number;
  href?: string | null;
};

// --- Global ---------------------------------------------------------------

export type FooterGroup = {
  title: string;
  links?: Link[] | null;
  /** Optional highlighted link under the column, e.g. "Book a call". */
  cta?: Link | null;
};

/** `platform` picks the mark; the icon set lives in `components/Footer.tsx`. */
export type SocialLink = {
  platform: string;
  href: string;
};

/**
 * A header item is either a destination or a label that opens a menu. The
 * `_type` discriminant comes straight from the array member in `headerNav`.
 */
export type NavItem =
  | ({ _type: "link" } & Link)
  | { _type: "navGroup"; label: string; links: Link[] };

export type CookieConsent = {
  enabled?: boolean | null;
  title?: string | null;
  message?: string | null;
  acceptLabel?: string | null;
  declineLabel?: string | null;
  policyLink?: Link | null;
};

export type SiteSettings = {
  title: string;
  logoMark?: string | null;
  tagline?: string | null;
  contactEmail: string;
  marqueeText: string;
  cookieConsent?: CookieConsent | null;
  headerNav?: NavItem[] | null;
  headerCta?: Link | null;
  footerGroups?: FooterGroup[] | null;
  footerNote?: string | null;
  socialLinks?: SocialLink[] | null;
  defaultSeo?: Seo | null;
  legalIndexSeo?: Seo | null;
};

// --- Pages ----------------------------------------------------------------

export type HomePage = {
  _updatedAt: string;
  heroBadge?: string | null;
  heroHeadline?: Headline | null;
  heroIntro?: RichText | null;
  heroCta?: Cta | null;
  heroFootnote?: string | null;
  heroStickerA?: string | null;
  heroStickerB?: string | null;

  problemHeader?: SectionHeader | null;
  problemBody?: RichText | null;
  lookalikes?: string[] | null;
  problemSticker?: string | null;
  problemCaption?: string | null;

  funnelHeader?: SectionHeader | null;
  funnelStages?: FunnelStage[] | null;
  funnelOutcomeSticker?: string | null;
  funnelOutcomeText?: string | null;
  funnelOutcomeCta?: Link | null;

  whyHeader?: SectionHeader | null;
  whyReasons?: TitledCard[] | null;

  whoHeader?: SectionHeader | null;
  whoSegments?: TitledCard[] | null;

  proofHeader?: SectionHeader | null;
  proofBody?: RichText | null;
  proofCta?: Link | null;
  proofSticker?: string | null;

  auditHeader?: SectionHeader | null;
  auditBody?: RichText | null;
  auditCta?: Link | null;
  auditSticker?: string | null;
  auditListTitle?: string | null;
  auditItems?: string[] | null;

  faqHeader?: SectionHeader | null;
  faqItems?: FaqItem[] | null;

  ctaHeadline?: Headline | null;
  ctaBody?: RichText | null;
  ctaButtons?: Cta | null;

  seo?: Seo | null;
};

export type Person = {
  _id: string;
  name: string;
  role: string;
  initials?: string | null;
  photo?: SanityImage | null;
  bio?: string | null;
  funFact?: { label?: string | null; text?: string | null } | null;
};

export type AboutPage = {
  heroHeadline?: Headline | null;
  heroLead?: Headline | null;
  heroIntro?: RichText | null;
  heroCta?: Cta | null;

  originHeadline?: Headline | null;
  originLines?: { _key: string; text: Headline; aside?: string | null }[] | null;
  originBody?: string | null;
  originClosing?: string | null;

  servicesHeadline?: Headline | null;
  servicesIntro?: string | null;
  services?: { title: string; description: string; href?: string | null }[] | null;

  founderName?: string | null;
  founderRole?: string | null;
  founderBio?: RichText | null;
  founderImage?: SanityImage | null;
  founderQuote?: Headline | null;
  founderQuoteBy?: string | null;
  founderNote?: RichText | null;
  founderEventImage?: SanityImage | null;

  talkHeadline?: Headline | null;
  talkBody?: RichText | null;
  talkButtons?: Cta | null;
  talkContacts?: { title: string; body: RichText }[] | null;

  seo?: Seo | null;
};

export type FaqGroup = {
  _id: string;
  title: string;
  navLabel: string;
  slug: string;
  items: FaqItem[];
};

export type FaqPage = {
  hero?: PageHero | null;
  ctaHeadline?: Headline | null;
  ctaBody?: RichText | null;
  ctaButtons?: Cta | null;
  seo?: Seo | null;
  groups: FaqGroup[];
};

export type FreeAuditPage = {
  hero?: PageHero | null;
  navCtaLabel?: string | null;
  coverHeader?: SectionHeader | null;
  coverCards?: TitledCard[] | null;
  forYouHeader?: SectionHeader | null;
  forYouPointers?: string[] | null;
  deliverablesHeader?: SectionHeader | null;
  deliverables?: TitledCard[] | null;
  formEyebrow?: string | null;
  formHeadline?: string | null;
  formIntro?: string | null;
  formSuccessSticker?: string | null;
  formSuccessText?: string | null;
  /** Labels the Calendly button. The URL itself only comes back from `/api/forms`. */
  bookingButtonLabel?: string | null;
  faqHeader?: SectionHeader | null;
  faqItems?: FaqItem[] | null;
  proofHeader?: SectionHeader | null;
  proofSticker?: string | null;
  proofBody?: string | null;
  ctaHeadline?: Headline | null;
  ctaBody?: RichText | null;
  ctaButton?: Link | null;
  seo?: Seo | null;
};

export type NewsletterPage = {
  hero?: PageHero | null;
  formTitle?: string | null;
  formButtonLabel?: string | null;
  formDisclaimer?: string | null;
  formSuccessSticker?: string | null;
  formSuccessText?: string | null;
  whyHeader?: SectionHeader | null;
  whyReasons?: TitledCard[] | null;
  insideHeader?: SectionHeader | null;
  insideItems?: TitledCard[] | null;
  afterHoursHeader?: SectionHeader | null;
  afterHoursBody?: RichText | null;
  ctaEyebrow?: string | null;
  ctaHeadline?: Headline | null;
  ctaBody?: RichText | null;
  ctaButton?: Link | null;
  ctaSecondaryLabel?: string | null;
  seo?: Seo | null;
};

export type NotFoundPage = {
  sticker?: string | null;
  headline?: Headline | null;
  intro?: string | null;
  signoff?: string | null;
  blogHeadline?: string | null;
  blogButton?: Link | null;
  socialsHeadline?: string | null;
};

/** Every label, step title and message on the referral form. */
export type ReferralFormCopy = {
  stepLabel?: string | null;
  step1Title?: string | null;
  step2Title?: string | null;
  step3Title?: string | null;
  nameLabel?: string | null;
  emailLabel?: string | null;
  phoneLabel?: string | null;
  linkedinLabel?: string | null;
  companyLabel?: string | null;
  websiteLabel?: string | null;
  contactNameLabel?: string | null;
  contactRoleLabel?: string | null;
  contactEmailLabel?: string | null;
  contactPhoneLabel?: string | null;
  contactLinkedinLabel?: string | null;
  spokeQuestion?: string | null;
  spokeYesLabel?: string | null;
  spokeNoLabel?: string | null;
  mentionQuestion?: string | null;
  mentionYesLabel?: string | null;
  mentionNoLabel?: string | null;
  notesLabel?: string | null;
  agreeLabel?: string | null;
  requiredError?: string | null;
  emailError?: string | null;
  linkedinError?: string | null;
  pickOneError?: string | null;
  agreeError?: string | null;
  genericError?: string | null;
  throttledError?: string | null;
  backLabel?: string | null;
  nextLabel?: string | null;
  submitLabel?: string | null;
  submittingLabel?: string | null;
};

export type ReferralPage = {
  eyebrow?: string | null;
  sticker?: string | null;
  headline?: Headline | null;
  intro?: string | null;
  note?: string | null;
  form?: ReferralFormCopy | null;
  stepsHeadline?: Headline | null;
  steps?: TitledCard[] | null;
  earnHeadline?: string | null;
  earnAmount?: string | null;
  earnBody?: string | null;
  earnNote?: string | null;
  whoHeadline?: string | null;
  whoAmount?: string | null;
  whoBody?: string | null;
  termsHeadline?: string | null;
  terms?: string[] | null;
  faqHeadline?: string | null;
  faqItems?: FaqItem[] | null;
  ctaHeadline?: Headline | null;
  ctaBody?: string | null;
  ctaButton?: Link | null;
  ctaContact?: RichText | null;
  thankYouSticker?: string | null;
  thankYouHeadline?: Headline | null;
  thankYouBody?: string | null;
  thankYouCompanyFallback?: string | null;
  thankYouNote?: string | null;
  anotherHeadline?: string | null;
  anotherBody?: string | null;
  anotherButton?: Link | null;
  callHeadline?: string | null;
  callBody?: RichText | null;
  seo?: Seo | null;
};

/** Which of the five shapes the design gives a category band on `/services`. */
export type ServiceCategoryLayout =
  | "feature"
  | "rows"
  | "split"
  | "dark"
  | "numbered";

export type ServiceCategory = {
  name: string;
  headline?: Headline | null;
  intro?: RichText | null;
  layout: ServiceCategoryLayout;
  featureSticker?: string | null;
  items: TitledCard[];
};

export type CheckboxGroup = {
  title: string;
  options: string[];
};

export type ServicesPage = {
  hero?: PageHero | null;
  heroSecondaryCta?: Link | null;
  categories?: ServiceCategory[] | null;
  auditHeadline?: Headline | null;
  auditBody?: RichText | null;
  auditButton?: Link | null;
  quoteEyebrow?: string | null;
  quoteHeadline?: Headline | null;
  quoteIntro?: RichText | null;
  quoteGoalsLabel?: string | null;
  quoteGoals?: string[] | null;
  quoteServicesLabel?: string | null;
  quoteServiceGroups?: CheckboxGroup[] | null;
  quoteMessagePlaceholder?: string | null;
  quoteButtonLabel?: string | null;
  quoteNote?: string | null;
  quoteSuccessSticker?: string | null;
  quoteSuccessText?: string | null;
  seo?: Seo | null;
};

export type PromptEntry = {
  title: string;
  bestTool?: string | null;
  useCase: string;
  promptText: string;
  tip?: string | null;
};

export type PromptCategory = {
  name: string;
  tagline: string;
  prompts: PromptEntry[];
};

export type PromptLibraryPage = {
  heroBadge?: string | null;
  heroStickerA?: string | null;
  heroStickerB?: string | null;
  heroHeadline?: Headline | null;
  heroIntro?: RichText | null;
  heroCta?: Link | null;
  heroBadges?: string[] | null;

  whyLabel?: string | null;
  whyHeadline: string;
  whyBody?: RichText | null;

  aiLabel?: string | null;
  aiHeadline?: string | null;
  aiIntro?: string | null;
  aiPlatforms?: TitledCard[] | null;

  warningHeadline?: string | null;
  warningBody?: string | null;

  categories: PromptCategory[];

  ctaLabel?: string | null;
  ctaHeadline?: Headline | null;
  ctaBody?: RichText | null;
  ctaButton?: Link | null;

  seo?: Seo | null;
};

// --- Checklists page -----------------------------------------------------

export type ChecklistCheck = { title: string; detail?: string | null };

export type ChecklistEntry = {
  name: string;
  covers: string;
  previewChecks: ChecklistCheck[];
  pdfUrl?: string | null;
};

export type ChecklistsPage = {
  heroHeadline: Headline;
  heroIntro?: RichText | null;
  heroFan?: {
    backLeft?: string | null;
    backRight?: string | null;
    frontTitle?: string | null;
    frontChecks?: string[] | null;
    frontMeta?: string | null;
  } | null;

  emailLabel?: string | null;
  emailPlaceholder?: string | null;
  heroButton?: string | null;
  formNote?: string | null;
  submittingLabel?: string | null;
  successText?: string | null;
  errorText?: string | null;
  throttledText?: string | null;

  packHeadline?: string | null;
  packIntro?: string | null;
  checklists: ChecklistEntry[];
  defaultOpen?: number | null;
  previewSuffix?: string | null;
  restNote?: string | null;
  lockedText?: string | null;
  unlockButton?: string | null;
  downloadButton?: string | null;

  ctaHeadline?: Headline | null;
  ctaBody?: RichText | null;
  ctaButton?: Link | null;

  seo?: Seo | null;
};

// --- Links page -----------------------------------------------------------

/**
 * One post in the `/links` grid: a picture and a destination.
 *
 * `image` is uploaded, not scraped — Instagram serves no post metadata to an
 * unauthenticated fetch. `href` is the single link; a tile meant to point at the
 * post itself simply takes the post's URL.
 */
export type FeedTile = {
  _key: string;
  image: SanityImage;
  href: string;
};

export type LinksPage = {
  /** The logo mark and wordmark are hardcoded in `LinksProfile`, not fields. */
  cta?: Link | null;

  feedTiles?: FeedTile[] | null;

  footerLinks?: Link[] | null;
  footerNote?: string | null;

  seo?: Seo | null;
};

// --- Collections ----------------------------------------------------------

export type Category = {
  _id: string;
  title: string;
  slug: string;
};

export type PostSummary = {
  _id: string;
  title: string;
  slug: string;
  dek: string;
  publishedAt: string;
  readTime: number;
  heroImage?: SanityImage | null;
  category?: Category | null;
};

export type Post = PostSummary & {
  _updatedAt: string;
  body?: RichText | null;
  author?: Person | null;
  seo?: Seo | null;
  related?: PostSummary[] | null;
};

export type BlogIndexPage = {
  hero?: PageHero | null;
  topReadsHeader?: SectionHeader | null;
  archiveHeader?: SectionHeader | null;
  newsletterHeadline?: Headline | null;
  newsletterBody?: RichText | null;
  newsletterCta?: Link | null;
  ctaHeadline?: Headline | null;
  ctaBody?: RichText | null;
  ctaButtons?: Cta | null;
  seo?: Seo | null;
  topReads: PostSummary[];
  posts: PostSummary[];
  categories: Category[];
};

export type ServicePage = {
  _id: string;
  category: string;
  slug: string;
  heroHeadline?: Headline | null;
  heroSub: string;
  problemHeadline: string;
  problemBody?: RichText | null;
  offerings: TitledCard[];
  differently?: string[] | null;
  testimonial?: string | null;
  faq?: FaqItem[] | null;
  quoteHeadline: string;
  serviceScope?: string | null;
  serviceCheckboxes?: string[] | null;
  talkHeadline?: string | null;
  talkBody?: string | null;
  seo?: Seo | null;
};

export type FractionalCmoPage = {
  heroHeadline: Headline;
  heroLead?: string | null;
  heroIntro?: RichText | null;
  heroCta?: Cta | null;
  heroImage?: SanityImage | null;
  heroSticker?: string | null;
  heroPlan?: {
    title?: string | null;
    items?: { label: string; done?: boolean | null }[] | null;
  } | null;
  heroChartTitle?: string | null;

  whatHeadline?: Headline | null;
  whatBody?: RichText | null;
  whatImage?: SanityImage | null;

  signsHeadline?: Headline | null;
  signsIntro?: string | null;
  signs?: { _key: string; text: Headline; tag?: string | null }[] | null;
  signsClosing?: string | null;

  dutiesHeadline?: Headline | null;
  dutiesIntro?: string | null;
  duties?: TitledCard[] | null;

  stepsHeadline?: Headline | null;
  steps?: TitledCard[] | null;

  compareHeadline?: Headline | null;
  compareIntro?: string | null;
  compareFractionalLabel?: string | null;
  compareFullTimeLabel?: string | null;
  compareRows?: { label: string; fractional: string; fullTime: string }[] | null;

  founderHeadline?: Headline | null;
  founderRole?: string | null;
  founderBio?: RichText | null;
  founderNote?: RichText | null;
  founderImage?: SanityImage | null;

  faqHeadline?: Headline | null;
  faqItems?: FaqItem[] | null;

  ctaHeadline?: Headline | null;
  ctaBody?: RichText | null;
  ctaButtons?: Cta | null;

  seo?: Seo | null;
};

// --- AI discovery ---------------------------------------------------------

export type DiscoveryPageType =
  | "homePage"
  | "aboutPage"
  | "servicesPage"
  | "blogIndexPage"
  | "faqPage"
  | "freeAuditPage"
  | "newsletterPage"
  | "promptLibraryPage"
  | "checklistsPage"
  | "fractionalCmoPage";

export type Discovery = {
  settings?: {
    title: string;
    contactEmail: string;
    socialLinks?: SocialLink[] | null;
    defaultSeo?: { title?: string | null; description?: string | null } | null;
    aiDiscovery?: {
      summary?: string | null;
      pagesHeading?: string | null;
      servicesHeading?: string | null;
      postsHeading?: string | null;
      faqHeading?: string | null;
    } | null;
  } | null;
  pages: {
    _type: DiscoveryPageType;
    title?: string | null;
    description?: string | null;
  }[];
  services: {
    category: string;
    slug: string;
    heroSub: string;
    description?: string | null;
    offerings?: { title: string }[] | null;
  }[];
  posts: {
    title: string;
    slug: string;
    dek: string;
    publishedAt: string;
    _updatedAt: string;
    author?: string | null;
    category?: string | null;
  }[];
  faqs: FaqItem[];
};

export type LlmsFull = {
  services: {
    category: string;
    slug: string;
    heroSub: string;
    problemHeadline?: string | null;
    problemBody?: RichText | null;
    offerings?: TitledCard[] | null;
    differently?: string[] | null;
    faq?: FaqItem[] | null;
  }[];
  posts: {
    title: string;
    slug: string;
    dek: string;
    publishedAt: string;
    author?: string | null;
    body?: RichText | null;
  }[];
};

// --- Legal ----------------------------------------------------------------

export type LegalBlock =
  | { _type: "legalParagraph"; _key: string; text: string }
  | { _type: "legalClause"; _key: string; number: string; heading: string; text: string }
  | { _type: "legalSubheading"; _key: string; number: string; heading: string }
  | { _type: "legalDefinition"; _key: string; term: string; text: string }
  | { _type: "legalList"; _key: string; items: string[] }
  | { _type: "legalNote"; _key: string; text: string }
  | {
      _type: "legalContact";
      _key: string;
      name: string;
      city?: string | null;
      email: string;
    };

export type LegalSection = {
  _key: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalDoc = {
  _id: string;
  title: string;
  slug: string;
  label?: string | null;
  eyebrow?: string | null;
  entity?: string | null;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
  seo?: Seo | null;
};

export type LegalDocSummary = {
  _id: string;
  title: string;
  slug: string;
  label?: string | null;
  intro: string;
  updatedAt: string;
};
