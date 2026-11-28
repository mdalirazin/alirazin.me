import { defineField, defineType } from 'sanity'

const CATEGORIES = ['Entire', 'Business Management', 'Marketing & Growth', 'Entrepreneurship', 'BOT Engineers', 'Robotics & Technology', 'Personal Journey', 'Projects', 'Lessons from Failure', 'Freelance Marketing']
const VENTURES = [
  { title: 'Entire', value: 'entire' },
  { title: 'Ki Business Korbo', value: 'ki-business' },
  { title: 'BOT Engineers', value: 'bot-engineers' },
  { title: 'ATENSION', value: 'atension' },
  { title: 'Foodius', value: 'foodius' },
  { title: 'Freedom to Fail', value: 'freedom-to-fail' },
  { title: 'OpsFly', value: 'opsfly' }
]
const CHAPTERS = [
  { title: '01 Keep Smiling', value: 'keep-smiling' },
  { title: '02 Code, classrooms and curiosity', value: 'university' },
  { title: '03 Making robotics visible (Mongol-Tori)', value: 'mongol-tori' },
  { title: '04 911 Kitchen', value: '911-kitchen' },
  { title: '05 Foodius', value: 'foodius' },
  { title: '06 Marketing global technology products', value: 'freelance' },
  { title: '07 BOT Engineers', value: 'bot-engineers' },
  { title: '08 Building Entire', value: 'now' }
]

export default defineType({
  name: 'post',
  title: 'Blog',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title', maxLength: 90 }, validation: (r) => r.required() }),
    defineField({ name: 'category', type: 'string', options: { list: CATEGORIES }, validation: (r) => r.required() }),
    defineField({ name: 'excerpt', title: 'Short summary', type: 'text', rows: 3 }),
    defineField({ name: 'coverImage', title: 'Cover image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'publishedAt', title: 'Published on', type: 'datetime', initialValue: () => new Date().toISOString() }),
    defineField({ name: 'featured', title: 'Feature on homepage', type: 'boolean', initialValue: false }),
    defineField({ name: 'venture', title: 'Related venture', description: 'The blog also appears on this venture page.', type: 'string', options: { list: VENTURES } }),
    defineField({ name: 'chapter', title: 'Related journey chapter', type: 'string', options: { list: CHAPTERS } }),
    defineField({
      name: 'body', type: 'array',
      of: [
        { type: 'block', styles: [{ title: 'Normal', value: 'normal' }, { title: 'Heading', value: 'h2' }, { title: 'Subheading', value: 'h3' }, { title: 'Quote', value: 'blockquote' }] },
        { type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt text' }, { name: 'caption', type: 'string' }] }
      ]
    }),
    defineField({ name: 'seoDescription', title: 'SEO description', type: 'text', rows: 2, validation: (r) => r.max(160) })
  ],
  orderings: [{ title: 'Newest first', name: 'newest', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'category', media: 'coverImage' } }
})
