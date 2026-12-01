// sanity.config.ts
'use client'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { SINGLETON_TYPES, schemaTypes } from './schemaTypes'
import { structure } from './sanity.structure'

export default defineConfig({
  basePath: '/studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? 'awp2kac0',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
    // Singletons are opened from the sidebar only — never created from the "+" menu.
    templates: (templates) => [
      ...templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
      { id: 'post-news', title: '뉴스 (News)', schemaType: 'post', value: { kind: 'news' } },
      { id: 'post-story', title: '스토리 (Story)', schemaType: 'post', value: { kind: 'story' } },
    ],
  },
  document: {
    // A singleton can be edited and published, never duplicated or deleted.
    actions: (actions, { schemaType }) =>
      SINGLETON_TYPES.has(schemaType)
        ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },
})