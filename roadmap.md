# SEO findings
- [x] Verify the assistant page has one descriptive H1 on desktop and mobile; preview build is clean.
- [ ] Add a focused product-specific AI voice assistant guide — awaiting approval of this optional content expansion.

# Google Search Console setup
- [x] Confirm linked Google account access and inspect verified properties.
- [x] Confirm published sitemap contains six URLs on https://voice.3bi.io.
- [x] Publish Google verification tag with user approval and confirm it in live root HTML.
- [x] Verify ownership, add https://voice.3bi.io/ to Search Console with siteOwner access, and submit its sitemap successfully.

# Anthropic key migration
- [x] Identify direct Anthropic-key calls: reasoning endpoint and widget chat.
- [x] Verify Lovable AI key is configured and inspect the authenticated model catalog.
- [x] Migrate both calls to Claude Sonnet 5; deployed reasoning SSE and real widget replies both returned 200, including after key deletion; analytics still work and four regression tests pass.
- [x] Remove ANTHROPIC_API_KEY after both replacements were deployed and verified; secret listing confirms removal and runtime source has no remaining dependency.

# Contact and brand alignment
- [x] Audit customer-facing contacts, parent links, legal disclosures, email delivery, and metadata.
- [x] Apply official contacts consistently and preserve app navigation and internal account identifiers.
- [x] Verify public-page links and Organization metadata on desktop/mobile; nine tests passed and preview build is clean.
- [ ] Activate outbound sender x@3bi.io — blocked: no email domain is configured; sender-domain setup and verification are required. No contact form, support lead sender, BookMe integration, or Twilio consent flow exists in this project.