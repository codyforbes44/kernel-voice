# Anthropic key migration
- [x] Identify direct Anthropic-key calls: reasoning endpoint and widget chat.
- [x] Verify Lovable AI key is configured and inspect the authenticated model catalog.
- [ ] Migrate both calls and verify deployed responses — blocked: existing Claude Sonnet 4 model is absent from Lovable AI's catalog; user must choose a supported replacement.
- [ ] Remove ANTHROPIC_API_KEY only after both replacements are deployed, tested, and no dependencies remain.

# Contact and brand alignment
- [x] Audit customer-facing contacts, parent links, legal disclosures, email delivery, and metadata.
- [x] Apply official contacts consistently and preserve app navigation and internal account identifiers.
- [x] Verify public-page links and Organization metadata on desktop/mobile; nine tests passed and preview build is clean.
- [ ] Activate outbound sender x@3bi.io — blocked: no email domain is configured; sender-domain setup and verification are required. No contact form, support lead sender, BookMe integration, or Twilio consent flow exists in this project.