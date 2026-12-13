/**
 * Configuración única de Google AdSense.
 *
 * Se alimenta con variables de entorno de build (Coolify / Dokploy):
 *   PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
 *   PUBLIC_ADSENSE_SLOT_TOOL_TOP=1234567890
 *   PUBLIC_ADSENSE_SLOT_TOOL_BOTTOM=1234567891
 *   PUBLIC_ADSENSE_SLOT_HOME_BOTTOM=1234567892
 *   PUBLIC_ADSENSE_SLOT_CATEGORY=1234567893
 *
 * Si falta el client o el slot, el componente AdSlot muestra el marcador
 * neutro (sin anuncio) y el sitio sigue funcionando sin errores en consola.
 */

const read = (value: string | undefined): string => (value ?? '').trim();

const clientRaw = read(import.meta.env.PUBLIC_ADSENSE_CLIENT);

/** Valida el formato oficial de editor: ca-pub- + 10 a 20 dígitos. */
export const ADSENSE_CLIENT = /^ca-pub-\d{10,20}$/.test(clientRaw) ? clientRaw : '';

/** Los IDs de bloque de AdSense son numéricos. */
export const isNumericSlot = (value: string): boolean => /^\d{6,20}$/.test(value.trim());

export const ADSENSE_SLOTS = {
  homeBottom: read(import.meta.env.PUBLIC_ADSENSE_SLOT_HOME_BOTTOM),
  toolTop: read(import.meta.env.PUBLIC_ADSENSE_SLOT_TOOL_TOP),
  toolBottom: read(import.meta.env.PUBLIC_ADSENSE_SLOT_TOOL_BOTTOM),
  category: read(import.meta.env.PUBLIC_ADSENSE_SLOT_CATEGORY),
} as const;

/** ID de editor sin el prefijo `ca-`, tal como lo exige ads.txt. */
export const ADSENSE_ADS_TXT_ID = ADSENSE_CLIENT.replace(/^ca-/, '');
