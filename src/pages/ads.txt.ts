import type { APIRoute } from 'astro';
import { ADSENSE_ADS_TXT_ID } from '@/data/adsense';

/**
 * /ads.txt generado en build desde PUBLIC_ADSENSE_CLIENT.
 * Evita dejar un pub-id hardcodeado o desactualizado en /public.
 */
export const GET: APIRoute = () => {
  const body = ADSENSE_ADS_TXT_ID
    ? `google.com, ${ADSENSE_ADS_TXT_ID}, DIRECT, f08c47fec0942fa0\n`
    : [
        '# ads.txt pendiente de configuración.',
        '# Define PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX en el build',
        '# para que Google publique automáticamente el registro de AdSense.',
        '',
      ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
