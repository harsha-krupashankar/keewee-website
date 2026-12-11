import { defineArrayMember, defineField, defineType } from "sanity";

/** Singleton for `/about`. Sections run in the same order as the groups below. */
export const aboutPage = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "origin", title: "How it started" },
    { name: "services", title: "What we do" },
    { name: "founder", title: "Founder" },
    { name: "talk", title: "Talk to us" },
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
    defineField({ name: "heroLead", title: "Lead paragraph (bold)", type: "headline", group: "hero" }),
    defineField({ name: "heroIntro", title: "Intro", type: "richText", group: "hero" }),
    defineField({
      name: "heroCta",
      title: "Buttons",
      type: "cta",
      group: "hero",
      description: "The secondary one is a text link. #founder jumps to the founder section.",
    }),

    // --- How it started -------------------------------------------------------
    defineField({ name: "originHeadline", title: "Headline", type: "headline", group: "origin" }),
    defineField({
      name: "originLines",
      title: "Story lines",
      type: "array",
      group: "origin",
      description: "Big one-liners, each indented by its position in the list.",
      of: [
        defineArrayMember({
          name: "originLine",
          type: "object",
          fields: [
            defineField({ name: "text", type: "headline", validation: (rule) => rule.required() }),
            defineField({
              name: "aside",
              title: "Side note",
              type: "string",
              description: "Optional small typewriter note after the line.",
            }),
          ],
          preview: {
            select: { text: "text", subtitle: "aside" },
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
    defineField({ name: "originBody", title: "Body", type: "text", rows: 4, group: "origin" }),
    defineField({ name: "originClosing", title: "Closing line (lime)", type: "text", rows: 3, group: "origin" }),

    // --- What we do -----------------------------------------------------------
    defineField({ name: "servicesHeadline", title: "Headline", type: "headline", group: "services" }),
    defineField({ name: "servicesIntro", title: "Intro", type: "text", rows: 3, group: "services" }),
    defineField({
      name: "services",
      title: "Services",
      type: "array",
      group: "services",
      of: [
        defineArrayMember({
          name: "aboutService",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "description", type: "text", rows: 3, validation: (rule) => rule.required() }),
            defineField({
              name: "servicePage",
              title: "Service page",
              type: "reference",
              to: [{ type: "servicePage" }],
              description: "Optional. Makes the whole item a link.",
            }),
          ],
          preview: { select: { title: "title", subtitle: "description" } },
        }),
      ],
    }),

    // --- Founder --------------------------------------------------------------
    defineField({ name: "founderName", title: "Name", type: "string", group: "founder" }),
    defineField({ name: "founderRole", title: "Role line", type: "string", group: "founder" }),
    defineField({ name: "founderBio", title: "Bio", type: "richText", group: "founder" }),
    defineField({ name: "founderImage", title: "Portrait", type: "figure", group: "founder" }),
    defineField({ name: "founderQuote", title: "Quote", type: "headline", group: "founder" }),
    defineField({ name: "founderQuoteBy", title: "Quote attribution", type: "string", group: "founder" }),
    defineField({
      name: "founderNote",
      title: "Closing note",
      type: "richText",
      group: "founder",
      description: "Small lines under the quote, e.g. the LinkedIn and Instagram links.",
    }),
    defineField({
      name: "founderEventImage",
      title: "Wide photo",
      type: "figure",
      group: "founder",
      description: "Landscape. The caption shows under the photo.",
    }),

    // --- Talk to us -----------------------------------------------------------
    defineField({ name: "talkHeadline", title: "Headline", type: "headline", group: "talk" }),
    defineField({ name: "talkBody", title: "Body", type: "richText", group: "talk" }),
    defineField({ name: "talkButtons", title: "Buttons", type: "cta", group: "talk" }),
    defineField({
      name: "talkContacts",
      title: "Contact columns",
      type: "array",
      group: "talk",
      of: [
        defineArrayMember({
          name: "contactColumn",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "body", type: "richText", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),

    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: { prepare: () => ({ title: "About page" }) },
});
