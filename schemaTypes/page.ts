import { defineField, defineType } from 'sanity';

export const pageType = defineType({
  name: 'page',
  title: 'Generic Page',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'client', title: 'Client', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 } }),
    defineField({ name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }] }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'client' },
  },
});
