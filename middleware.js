import { next } from '@vercel/functions';

// HTTP Basic Auth over every request. Set KB_USER and KB_PASS in Vercel.
export default function middleware(request) {
  const { KB_USER, KB_PASS } = process.env;

  // Fail closed: no credentials configured means nobody gets in.
  if (!KB_USER || !KB_PASS) {
    return new Response('Set KB_USER and KB_PASS, then redeploy.', { status: 503 });
  }

  const [scheme, encoded] = (request.headers.get('authorization') || '').split(' ');
  if (scheme === 'Basic' && encoded) {
    try {
      const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
      if (new TextDecoder().decode(bytes) === `${KB_USER}:${KB_PASS}`) return next();
    } catch {
      // Malformed base64 falls through to 401.
    }
  }

  return new Response('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Keyboard", charset="UTF-8"' },
  });
}
