// /.well-known/security.txt (RFC 9116), generated at build so Expires is always about a year
// ahead of the last deploy (the RFC asks for less than a year) and Canonical follows siteUrl.
// If the site goes a year without a deploy the file expires: redeploy, or confirm the contact.
import type { APIRoute } from 'astro';
import { siteUrl, contactEmail } from '../../i18n/site';

export const GET: APIRoute = () => {
  const expires = new Date(Date.now() + 360 * 24 * 60 * 60 * 1000);
  expires.setUTCHours(0, 0, 0, 0);
  const body = [
    `Contact: mailto:${contactEmail}`,
    `Expires: ${expires.toISOString()}`,
    'Preferred-Languages: ar, en',
    `Canonical: ${siteUrl}/.well-known/security.txt`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
