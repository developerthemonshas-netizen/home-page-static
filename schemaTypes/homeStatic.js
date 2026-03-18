export default {
  name: 'homeStatic',
  type: 'document',
  title: 'Home Page Static',
 
  fields: [
    /* =======================
       BASIC SEO
    ======================= */

    {
      name: 'pageTitle',
      type: 'string',
      title: 'Page Title (H1)',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'link',
      type: 'url',
      title: 'Page Link',
      validation: (Rule) => Rule.required(),
    },

    {
      name: 'metaTitle',
      type: 'string',
      title: 'Meta Title',
      description: 'Max 60 characters',
      validation: (Rule) => Rule.max(60).required(),
    },

    {
      name: 'metaDescription',
      type: 'text',
      title: 'Meta Description',
      description: 'Max 160 characters',
      validation: (Rule) => Rule.max(160).required(),
    },

    {
      name: 'canonical',
      type: 'url',
      title: 'Canonical URL',
    validation: (Rule) => Rule.required(),
    },

    /* =======================
       KEYWORDS (SEO INTERNAL)
    ======================= */

    {
      name: 'mainKeyword',
      type: 'string',
      title: 'Main Keyword',
      description: 'Primary SEO keyword',
      validation: (Rule) => Rule.required(),
    },

    {
      name: 'keyword',
      type: 'text',
      title: 'Meta Tags',
      validation: (Rule) => Rule.required(),
    },

    /* =======================
       SOCIAL / OPEN GRAPH
    ======================= */

    {
      name: 'ogImage',
      type: 'image',
      title: 'Open Graph Image',
      options: {hotspot: true},
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          validation: (Rule) => Rule.required(),
        },
      ],
    },

    /* =======================
       PAGE CONTENT
    ======================= */

    {
      name: 'content',
      type: 'array',
      title: 'SEO Content',
      of: [
        {
          type: 'block',
        },
        {
          type: 'image',
          fields: [
            {
              type: 'text',
              name: 'alt',
              title: 'Alt Text',
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
    },

    /* =======================
       FAQ SECTION (MAX 10)
    ======================= */

    {
      name: 'faq',
      type: 'array',
      title: 'FAQ Section',
      description: 'Maximum  FAQs (SEO Rich Results)',
      of: [
        {
          type: 'object',
          title: 'FAQ Item',
          fields: [
            {
              name: 'question',
              type: 'string',
              title: 'Question',
              // validation: (Rule) => Rule.required(),
            },
            {
              name: 'answer',
              type: 'text',
              title: 'Answer',
              // validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
      validation: (Rule) => Rule.max(10),
    },
  ],
}
