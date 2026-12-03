/* Hanflux Design Factory: currency by country.
   Runs only on page requests. Reads the visitor's country from Vercel's geo header and sets a small
   readable cookie (hx-cc) on the same response, so the inline head script picks rupees or dollars
   before the first paint. A manual choice (the price toggle, saved in localStorage) always wins. */
import { next } from '@vercel/functions';

export const config = {
  matcher: ['/', '/factory', '/factory/', '/factory/:a/', '/factory/:a/:b/']
};

export default function middleware(request) {
  const cc = (request.headers.get('x-vercel-ip-country') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);
  const have = (request.headers.get('cookie') || '').match(/(?:^|;\s*)hx-cc=([A-Z]{0,2})/);
  if (have && have[1] === cc) return next();
  return next({ headers: { 'set-cookie': `hx-cc=${cc}; Path=/; Max-Age=86400; SameSite=Lax; Secure` } });
}
