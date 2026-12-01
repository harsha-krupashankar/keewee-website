import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Singleton for `/checklists` — the gated checklist pack. A hero with the email
 * form, a picker that previews each checklist, then a dark CTA band. One email
 * unlocks every PDF; the submission lands on the Subscribes tab.
 */
export const checklistsPage = defineType({
  name: "checklistsPage",
  title: "Checklists page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "form", title: "Email form" },
    { name: "pack", title: "Checklists" },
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
    defineField({ name: "heroIntro", title: "Intro", type: "richText", group: "hero" }),
    defineField({
      name: "heroFan",
      title: "Illustration",
      type: "object",
      group: "hero",
      description: "The fanned stack of PDF covers beside the headline.",
      fields: [
        defineField({ name: "backLeft", title: "Back-left cover (green)", type: "string" }),
        defineField({ name: "backRight", title: "Back-right cover (dark)", type: "string" }),
        defineField({ name: "frontTitle", title: "Front cover title", type: "string" }),
        defineField({
          name: "frontChecks",
          title: "Front cover checks",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
        }),
        defineField({
          name: "frontMeta",
          title: "Front cover footnote",
          type: "string",
          description: "e.g. “PDF, 30 checks”.",
        }),
      ],
    }),

    // --- Email form ----------------------------------------------------------
    defineField({ name: "emailLabel", title: "Email field label", type: "string", group: "form", description: "Read by screen readers, e.g. “Work email”." }),
    defineField({ name: "emailPlaceholder", title: "Email placeholder", type: "string", group: "form" }),
    defineField({ name: "heroButton", title: "Hero button", type: "string", group: "form" }),
    defineField({ name: "formNote", title: "Note under the hero form", type: "string", group: "form" }),
    defineField({ name: "submittingLabel", title: "Button while sending", type: "string", group: "form" }),
    defineField({ name: "successText", title: "Unlocked message", type: "text", rows: 2, group: "form" }),
    defineField({ name: "errorText", title: "Error message", type: "string", group: "form" }),
    defineField({ name: "throttledText", title: "Rate-limited message", type: "string", group: "form" }),

    // --- Checklists -----------------------------------------------------------
    defineField({ name: "packHeadline", title: "Headline", type: "string", group: "pack" }),
    defineField({ name: "packIntro", title: "Intro", type: "string", group: "pack" }),
    defineField({
      name: "checklists",
      title: "Checklists",
      type: "array",
      group: "pack",
      of: [defineArrayMember({ type: "checklistEntry" })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "defaultOpen",
      title: "Open by default",
      type: "number",
      group: "pack",
      description: "Position of the checklist previewed on load, counting from 1.",
      validation: (rule) => rule.integer().min(1),
    }),
    defineField({
      name: "previewSuffix",
      title: "Preview heading suffix",
      type: "string",
      group: "pack",
      description: "Follows the checklist name, e.g. “checklist” → “SEO audit checklist”.",
    }),
    defineField({ name: "restNote", title: "“More in the PDF” note", type: "string", group: "pack" }),
    defineField({ name: "lockedText", title: "Locked prompt", type: "string", group: "pack" }),
    defineField({ name: "unlockButton", title: "Unlock button", type: "string", group: "pack" }),
    defineField({ name: "downloadButton", title: "Download button", type: "string", group: "pack" }),

    // --- Final CTA ------------------------------------------------------------
    defineField({ name: "ctaHeadline", title: "Headline", type: "headline", group: "cta" }),
    defineField({ name: "ctaBody", title: "Body", type: "richText", group: "cta" }),
    defineField({ name: "ctaButton", title: "Button", type: "link", group: "cta" }),

    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Checklists page" }) },
});
