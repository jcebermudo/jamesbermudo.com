// @ts-check
import { defineConfig } from 'astro/config';
import kapi from 'kapi-ui/astro';

// https://astro.build/config
export default defineConfig({
  integrations: [kapi({ agent: 'claude' })],
});
