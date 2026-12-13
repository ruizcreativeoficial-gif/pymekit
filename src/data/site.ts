/**
 * Datos públicos del sitio.
 * EDITAR AQUÍ si cambian el email de contacto, el titular o la fecha de las páginas legales.
 */
export const SITE = {
  name: 'PymeKit',
  domain: 'pymekit.tech',
  url: 'https://pymekit.tech',
  email: 'contacto@pymekit.tech',
  legalName: 'Ruiz Creative',
  legalUrl: 'https://ruizcreative.com.ar/',
  country: 'Argentina',
  legalUpdatedAt: '2026-12-12',
} as const;

export const LEGAL_LINKS = [
  { href: '/acerca-de/', label: 'Acerca de PymeKit' },
  { href: '/privacidad/', label: 'Política de privacidad' },
  { href: '/contacto/', label: 'Contacto' },
] as const;
