import { defineField, defineType } from 'sanity';

export const marketlyPageType = defineType({
  name: 'marketlyPage',
  title: 'Marketly Editable Page',
  type: 'document',
  groups: [
    { name: 'routing', title: 'Routing' },
    { name: 'seo', title: 'SEO / Head' },
    { name: 'content', title: 'Page HTML' },
    { name: 'rendering', title: 'Rendering' },
  ],
  fields: [
    defineField({
      name: 'siteKey',
      title: 'Site Key',
      type: 'string',
      description: 'nancy-shiba, frank-dunlap, or lauren-becker',
      group: 'routing',
      validation: (Rule) => Rule.required(),
      options: {
        list: [
          { title: 'Nancy Shiba', value: 'nancy-shiba' },
          { title: 'Frank Dunlap', value: 'frank-dunlap' },
          { title: 'Lauren Becker', value: 'lauren-becker' },
        ],
        layout: 'radio',
      },
    }),
    defineField({ name: 'path', title: 'Path', type: 'string', description: 'Public path, e.g. / or /about/', group: 'routing', validation: (Rule) => Rule.required() }),
    defineField({ name: 'title', title: 'Page Title', type: 'string', group: 'seo' }),
    defineField({ name: 'description', title: 'Meta Description', type: 'text', rows: 3, group: 'seo' }),
    defineField({ name: 'headHtml', title: 'Head HTML', type: 'text', rows: 12, group: 'seo', description: 'Advanced: raw HTML used inside <head>. Keep unless you know exactly what to change.' }),
    defineField({ name: 'bodyHtml', title: 'Body HTML', type: 'text', rows: 30, group: 'content', description: 'Raw page HTML. This makes the full mirrored site editable from Sanity while preserving the original visual output.' }),
    defineField({ name: 'bodyClass', title: 'Body Class', type: 'string', group: 'rendering', description: 'Preserved original <body> class. Required for legacy WEO CSS fidelity.' }),
    defineField({ name: 'leftMargin', title: 'Legacy Body Left Margin', type: 'string', group: 'rendering', description: 'Preserved original leftmargin attribute where present.' }),
    defineField({ name: 'topMargin', title: 'Legacy Body Top Margin', type: 'string', group: 'rendering', description: 'Preserved original topmargin attribute where present.' }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'path', siteKey: 'siteKey' },
    prepare({ title, subtitle, siteKey }) {
      return { title: title || subtitle || 'Untitled page', subtitle: `${siteKey || 'site'} · ${subtitle || ''}` };
    },
  },
});
