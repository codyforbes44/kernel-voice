/** Official parent-brand contacts; app navigation uses the separate app URL. */
export const BRAND_CONTACT = {
  name: 'Ʒʙɪ (3BI)',
  website: 'https://3bi.io',
  appWebsite: 'https://voice.3bi.io',
  phone: '580-217-8444',
  telephone: '+15802178444',
  telHref: 'tel:+15802178444',
  smsHref: 'sms:+15802178444',
  supportEmail: 'support@3bi.io',
  supportHref: 'mailto:support@3bi.io',
  outboundEmail: 'x@3bi.io',
  location: 'Durant, OK',
  serviceArea: 'Bryan County & Texoma region',
  bookMeWebsite: 'https://bookme.bet',
} as const;

export const PARENT_ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${BRAND_CONTACT.website}/#organization`,
  name: BRAND_CONTACT.name,
  alternateName: '3BI',
  url: BRAND_CONTACT.website,
  description: 'Local AI resources for small businesses and everyday operators, based in Durant, OK.',
  telephone: BRAND_CONTACT.telephone,
  email: BRAND_CONTACT.supportEmail,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Durant',
    addressRegion: 'OK',
    addressCountry: 'US',
  },
  areaServed: ['Durant, OK', 'Bryan County', 'Texoma region'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    telephone: BRAND_CONTACT.telephone,
    email: BRAND_CONTACT.supportEmail,
    availableLanguage: 'English',
  },
};