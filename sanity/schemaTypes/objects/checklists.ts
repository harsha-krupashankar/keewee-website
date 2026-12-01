import { defineArrayMember, defineField, defineType } from "sanity";

/** One check shown in the free preview of a checklist. */
export const checklistCheck = defineType({
  name: "checklistCheck",
  title: "Check",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "detail", type: "text", rows: 2 }),
  ],
  preview: { select: { title: "title", subtitle: "detail" } },
});

/**
 * One downloadable checklist on `/checklists`. Its number in the picker is
 * derived from array position, so reordering renumbers it.
 */
export const checklistEntry = defineType({
  name: "checklistEntry",
  title: "Checklist",
  type: "object",
  fields: [
    defineField({
      name: "name",
      type: "string",
      description: "e.g. “SEO audit”. The preview heading appends the suffix set on the page.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "covers",
      title: "What it covers",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "previewChecks",
      title: "Preview checks",
      type: "array",
      of: [defineArrayMember({ type: "checklistCheck" })],
      description: "The few checks shown before the email gate. The rest live in the PDF.",
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "pdf",
      title: "PDF",
      type: "file",
      options: { accept: "application/pdf" },
      description: "Downloaded once a visitor unlocks the pack. No PDF, no download button.",
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "covers", pdf: "pdf.asset" },
    prepare: ({ title, subtitle, pdf }) => ({
      title: title ?? "Checklist",
      subtitle: `${pdf ? "" : "No PDF yet · "}${subtitle ?? ""}`,
    }),
  },
});
