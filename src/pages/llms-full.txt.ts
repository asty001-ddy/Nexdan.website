// /llms-full.txt: the main pages as plain Markdown, both languages, generated from src/i18n.
import type { APIRoute } from 'astro';
import { llmsFullTxt } from '../lib/llms';

export const GET: APIRoute = () =>
  new Response(llmsFullTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
