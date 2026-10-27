import { describe, expect, it } from 'vitest';
import { BRAND_CONTACT, PARENT_ORGANIZATION } from '@/lib/brand-contact';

describe('Official contact destinations', () => {
  it('routes calls to the official phone number', () => {
    expect(BRAND_CONTACT.telHref).toBe('tel:+15802178444');
  });
  it('routes texts to the official SMS number', () => {
    expect(BRAND_CONTACT.smsHref).toBe('sms:+15802178444');
  });
  it('routes support messages to the support inbox', () => {
    expect(BRAND_CONTACT.supportHref).toBe('mailto:support@3bi.io');
  });
  it('keeps outbound email separate from support', () => {
    expect(BRAND_CONTACT.outboundEmail).toBe('x@3bi.io');
  });
  it('uses the parent homepage for parent backlinks', () => {
    expect(BRAND_CONTACT.website).toBe('https://3bi.io');
  });
  it('preserves the Voice app canonical domain', () => {
    expect(BRAND_CONTACT.appWebsite).toBe('https://voice.3bi.io');
  });
  it('uses BookMe’s production domain', () => {
    expect(BRAND_CONTACT.bookMeWebsite).toBe('https://bookme.bet');
  });
  it('identifies Durant and its service area in organization data', () => {
    expect(PARENT_ORGANIZATION.address.addressLocality).toBe('Durant');
    expect(PARENT_ORGANIZATION.address.addressRegion).toBe('OK');
    expect(PARENT_ORGANIZATION.areaServed).toEqual(['Durant, OK', 'Bryan County', 'Texoma region']);
  });
});