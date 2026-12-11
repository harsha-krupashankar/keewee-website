import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Singleton for `/fractional-cmo` — the landing page for hiring the founder as a
 * part-time CMO. Sections run in the same order as the groups below.
 */
export const fractionalCmoPage = defineType({
  name: "fractionalCmoPage",
  title: "Fractional CMO page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "what", title: "What it is" },
    { name: "signs", title: "Signs" },
    { name: "duties", title: "Responsibilities" },
    { name: "steps", title: "How it works" },
    { name: "compare", title: "Comparison" },
    { name: "founder", title: "Founder" },
    { name: "faq", title: "FAQ" },
    { name: "cta", title: "Final CTA" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    // --- Hero ---------------------------------------------------------------
    defineField({
      name: "heroHeadline",
      title: "Headline",
      type: "headline",
      group: "hero",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "heroLead", title: "Lead paragraph (bold)", type: "text", rows: 3, group: "hero" }),
    defineField({ name: "heroIntro", title: "Intro", type: "richText", group: "hero" }),
    defineField({ name: "heroCta", title: "Buttons", type: "cta", group: "hero" }),
    defineField({
      name: "heroImage",
      title: "Photo",
      type: "figure",
      group: "hero",
      description: "Portrait. The caption shows under the photo.",
    }),
    defineField({ name: "heroSticker", title: "Sticker on the photo", type: "string", group: "hero" }),
    defineField({
      name: "heroPlan",
      title: "Plan card on the photo",
      type: "object",
      group: "hero",
      fields: [
        defineField({ name: "title", type: "string" }),
        defineField({
          name: "items",
          type: "array",
          of: [
            defineArrayMember({
              name: "planItem",
              type: "object",
              fields: [
                defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
                defineField({ name: "done", title: "Ticked", type: "boolean", initialValue: true }),
              ],
            }),
          ],
          validation: (rule) => rule.max(4),
        }),
      ],
    }),
    defineField({
      name: "heroChartTitle",
      title: "Chart card title",
      type: "string",
      group: "hero",
      description: "The bars are an illustration, not real data. Leave empty to hide the card.",
    }),

    // --- What it is -----------------------------------------------------------
    defineField({ name: "whatHeadline", title: "Headline", type: "headline", group: "what" }),
    defineField({ name: "whatBody", title: "Body", type: "richText", group: "what" }),
    defineField({ name: "whatImage", title: "Photo", type: "figure", group: "what" }),

    // --- Signs ----------------------------------------------------------------
    defineField({ name: "signsHeadline", title: "Headline", type: "headline", group: "signs" }),
    defineField({ name: "signsIntro", title: "Intro", type: "string", group: "signs" }),
    defineField({
      name: "signs",
      title: "Signs",
      type: "array",
      group: "signs",
      description: "Visitors can tick these. Nothing is saved.",
      of: [
        defineArrayMember({
          name: "sign",
          type: "object",
          fields: [
            defineField({ name: "text", type: "headline", validation: (rule) => rule.required() }),
            defineField({ name: "tag", title: "Pill under the text", type: "string" }),
          ],
          preview: {
            select: { text: "text", subtitle: "tag" },
            prepare: ({ text, subtitle }) => ({
              title: (text as { children?: { text?: string }[] }[] | undefined)?.[0]?.children
                ?.map((child) => child.text ?? "")
                .join(""),
              subtitle,
            }),
          },
        }),
      ],
    }),
    defineField({ name: "signsClosing", title: "Closing line", type: "text", rows: 2, group: "signs" }),

    // --- Responsibilities -----------------------------------------------------
    defineField({ name: "dutiesHeadline", title: "Headline", type: "headline", group: "duties" }),
    defineField({ name: "dutiesIntro", title: "Intro", type: "string", group: "duties" }),
    defineField({
      name: "duties",
      title: "Responsibilities",
      type: "array",
      group: "duties",
      of: [defineArrayMember({ type: "titledCard" })],
    }),

    // --- How it works ---------------------------------------------------------
    defineField({ name: "stepsHeadline", title: "Headline", type: "headline", group: "steps" }),
    defineField({
      name: "steps",
      title: "Steps",
      type: "array",
      group: "steps",
      description: "Numbered by their order here.",
      of: [defineArrayMember({ type: "titledCard" })],
    }),

    // --- Comparison -----------------------------------------------------------
    defineField({ name: "compareHeadline", title: "Headline", type: "headline", group: "compare" }),
    defineField({ name: "compareIntro", title: "Intro", type: "string", group: "compare" }),
    defineField({ name: "compareFractionalLabel", title: "First column heading", type: "string", group: "compare" }),
    defineField({ name: "compareFullTimeLabel", title: "Second column heading", type: "string", group: "compare" }),
    defineField({
      name: "compareRows",
      title: "Rows",
      type: "array",
      group: "compare",
      of: [
        defineArrayMember({
          name: "compareRow",
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "fractional", title: "First column", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "fullTime", title: "Second column", type: "string", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "label", subtitle: "fractional" } },
        }),
      ],
    }),

    // --- Founder --------------------------------------------------------------
    defineField({ name: "founderHeadline", title: "Headline", type: "headline", group: "founder" }),
    defineField({ name: "founderRole", title: "Name and role", type: "string", group: "founder" }),
    defineField({ name: "founderBio", title: "Bio", type: "richText", group: "founder" }),
    defineField({
      name: "founderNote",
      title: "Closing note",
      type: "richText",
      group: "founder",
      description: "Small line under the bio, e.g. the LinkedIn link.",
    }),
    defineField({ name: "founderImage", title: "Photo", type: "figure", group: "founder" }),

    // --- FAQ ------------------------------------------------------------------
    defineField({ name: "faqHeadline", title: "Headline", type: "headline", group: "faq" }),
    defineField({
      name: "faqItems",
      title: "Questions",
      type: "array",
      group: "faq",
      of: [defineArrayMember({ type: "faqItem" })],
    }),

    // --- Final CTA ------------------------------------------------------------
    defineField({ name: "ctaHeadline", title: "Headline", type: "headline", group: "cta" }),
    defineField({ name: "ctaBody", title: "Body", type: "richText", group: "cta" }),
    defineField({ name: "ctaButtons", title: "Buttons", type: "cta", group: "cta" }),

    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Fractional CMO page" }) },
});
