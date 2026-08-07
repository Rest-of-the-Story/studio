import {defineField, defineType} from 'sanity'

// Backing store for the dashboard blog-assist "idea shelf". Eric (or the
// client) adds ideas as seasons turn; the dashboard reads unused ones at
// runtime and seeds a post draft from the chosen idea. Editable without a
// deploy — that's why it lives here rather than in the dashboard repo.
export default defineType({
  name: 'postIdea',
  title: 'Post idea',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Working title',
      type: 'string',
      validation: (Rule) => Rule.required().max(90),
    }),
    defineField({
      name: 'angle',
      title: 'Angle',
      description: 'One or two sentences describing what the post actually does.',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      description: 'Must match the site blog categories.',
      type: 'string',
      options: {
        list: [
          {title: 'Community', value: 'community'},
          {title: 'Faith', value: 'faith'},
          {title: 'Parenting', value: 'parenting'},
          {title: 'Thrifting', value: 'thrifting'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'pillar',
      title: 'Merchandise pillar',
      description: 'Secondary tag. Which side of the shop this touches.',
      type: 'string',
      options: {
        list: [
          {title: 'Kids consignment', value: 'kids'},
          {title: 'Homeschool nook', value: 'homeschool'},
          {title: 'Maternity', value: 'maternity'},
          {title: 'General / shop-wide', value: 'general'},
        ],
      },
    }),
    defineField({
      name: 'seasons',
      title: 'Seasonal months',
      description: 'Leave empty for evergreen. Drives ordering on the shelf.',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          'jan', 'feb', 'mar', 'apr', 'may', 'jun',
          'jul', 'aug', 'sep', 'oct', 'nov', 'dec',
        ],
      },
    }),
    defineField({
      name: 'audience',
      title: 'Write to',
      type: 'string',
      options: {
        list: [
          {title: 'Young mom (16–20)', value: 'youngMom'},
          {title: 'Parent (20–40)', value: 'parent'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'needsOwnerStory',
      title: 'Requires a real story from Andy or Heather',
      description: 'Flags ideas the draft frame must not invent its way through.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'used',
      title: 'Used',
      description: 'Set true when a draft has been created from this idea.',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'category', used: 'used'},
    prepare({title, subtitle, used}) {
      return {
        title: used ? `✓ ${title}` : title,
        subtitle,
      }
    },
  },
})
