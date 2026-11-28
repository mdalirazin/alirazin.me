import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemas/index.js'

// Set SANITY_STUDIO_PROJECT_ID (and optionally SANITY_STUDIO_DATASET) in Vercel → Settings → Environment Variables.
export default defineConfig({
  name: 'alirazin',
  title: 'alirazin.me',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool()],
  schema: { types: schemaTypes }
})
