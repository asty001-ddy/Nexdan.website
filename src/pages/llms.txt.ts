// /llms.txt (https://llmstxt.org), generated at build time from src/i18n so it never drifts from the copy.
import type { APIRoute } from 'astro';
import { llmsTxt } from '../lib/llms';

export const GET: APIRoute = () =>
  new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
