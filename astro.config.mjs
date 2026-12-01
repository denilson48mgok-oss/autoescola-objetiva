import { defineConfig } from 'astro/config';

const isDev = process.argv.includes('dev');
const site = process.env.SITE_URL || 'https://denilson48mgok-oss.github.io';
const base = isDev ? '/' : (process.env.BASE_PATH || '/autoescola-objetiva/');

export default defineConfig({
  output: 'static',
  site,
  base,
});
