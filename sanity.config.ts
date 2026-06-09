import { defineConfig } from 'sanity';
import { deskTool } from 'sanity/desk';
import { schemaTypes } from './schemaTypes';
import { structure } from './sanity/structure';

export default defineConfig({
  name: 'marketly',
  title: 'Marketly Content Studio',
  projectId: 'w3m6cdo3',
  dataset: 'production',
  plugins: [deskTool({ structure })],
  schema: {
    types: schemaTypes,
  },
});
