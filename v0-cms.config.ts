import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: 'Portfolio sections',
      schema: defaultSchema.extend({
        section: z.enum([
          'about',
          'education',
          'experience',
          'skills',
          'certifications',
          'languages',
          'projects',
          'research',
        ]),
        order: z.number().int().default(0),
        link: z.string().url().optional(),
      }),
    }),
  },
})
