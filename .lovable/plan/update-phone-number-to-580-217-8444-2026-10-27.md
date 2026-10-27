# Update phone number to 580-217-8444

The number lives in one shared contact file, so every page (header, footer, legal pages, structured data, call/text links) updates at once.

- `src/lib/brand-contact.ts`: `580-238-4777` -> `580-217-8444`, `+15802384777` -> `+15802178444` (tel and sms links too).
- `src/test/brand-contact.test.ts`: update expected values and run the test.
- Update the saved contact memory with the new number.
