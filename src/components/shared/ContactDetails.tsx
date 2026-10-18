import { BRAND_CONTACT } from '@/lib/brand-contact';

export function ContactDetails() {
  return (
    <address className="not-italic">
      <a href={BRAND_CONTACT.website}>{BRAND_CONTACT.name}</a>
      <br />
      Local AI resources in {BRAND_CONTACT.location}, serving {BRAND_CONTACT.serviceArea}.
      <br />
      Email <a href={BRAND_CONTACT.supportHref}>{BRAND_CONTACT.supportEmail}</a>
      <br />
      <a href={BRAND_CONTACT.telHref}>Call {BRAND_CONTACT.phone}</a>
      {' or '}<a href={BRAND_CONTACT.smsHref}>send us a text</a>.
    </address>
  );
}