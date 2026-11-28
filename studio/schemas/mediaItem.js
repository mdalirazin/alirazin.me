import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'mediaItem',
  title: 'Media feature',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'publication', title: 'Publication / platform', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'date', type: 'date' }),
    defineField({ name: 'url', title: 'Link', type: 'url', validation: (r) => r.required() }),
    defineField({ name: 'type', type: 'string', options: { list: ['Written by me', 'About me', 'Featuring my work'], layout: 'radio' }, validation: (r) => r.required() }),
    defineField({ name: 'category', type: 'string', options: { list: ['National media', 'Newspaper article', 'Interview', 'Podcast', 'Social media feature', 'Industry publication', 'Event appearance', 'Other mention'] } }),
    defineField({ name: 'description', title: 'One-line description', type: 'text', rows: 2 }),
    defineField({ name: 'quote', title: 'Pull quote (optional)', type: 'string' }),
    defineField({ name: 'image', title: 'Thumbnail', type: 'image', options: { hotspot: true } })
  ],
  preview: { select: { title: 'title', subtitle: 'publication', media: 'image' } }
})
