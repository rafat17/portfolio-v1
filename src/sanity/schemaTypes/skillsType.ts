import { defineField, defineType } from "sanity";

// The Skills shown under the About text. Add a sub-heading for each group,
// e.g. "Languages", "Frameworks", and list its skills underneath.
// Each sub-heading becomes one card on the site, in the order listed here.
const skillsType = defineType({
  name: "skills",
  title: "Skills",
  type: "document",
  fields: [
    defineField({
      name: "subHeadings",
      title: "Skill Sub-headings",
      description: 'Add one per group, e.g. "Languages", "Frameworks". Drag to reorder.',
      type: "array",
      of: [
        {
          type: "object",
          name: "skillSubHeading",
          title: "Sub-heading",
          fields: [
            defineField({
              name: "heading",
              title: "Sub-heading",
              description: 'e.g. "Languages", "Frameworks", "Testing & tools".',
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "skills",
              title: "Skills",
              description: 'The skills under this sub-heading, e.g. "JavaScript", "TypeScript". Press Enter after each.',
              type: "array",
              of: [{ type: "string" }],
              options: { layout: "tags" },
            }),
            defineField({
              name: "icon",
              title: "Icon",
              description:
                'Shown after the sub-heading. Left on "Code </>", the site picks one from the sub-heading\'s wording where it can (e.g. Languages → Braces).',
              type: "string",
              options: {
                list: [
                  { title: "Code </>", value: "code" },
                  { title: "Braces { }", value: "braces" },
                  { title: "Layers", value: "layers" },
                  { title: "Wrench", value: "wrench" },
                  { title: "Infinity loop (DevOps)", value: "infinity" },
                  { title: "Sparkles (AI)", value: "sparkles" },
                  { title: "Accessibility", value: "accessibility" },
                ],
                layout: "radio",
                direction: "horizontal",
              },
              initialValue: "code",
            }),
          ],
          preview: {
            select: { title: "heading", skills: "skills" },
            prepare: ({ title, skills }) => ({
              title,
              subtitle: (skills ?? []).join(", "),
            }),
          },
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Skills" }),
  },
});

export default skillsType;
