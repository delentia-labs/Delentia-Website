# The old waitlist form, archived on 2026-12-11

The follow dialog (`components/sections/follow-dialog.tsx`) replaced this form in Round 120M. Since then, no page has used these files.

The form showed checks that never happened, such as "Kernel Verification Complete", and offered an interest in "reducing hallucination", a claim that has since been withdrawn. When submitted, it stored the email in Supabase and called a Hugging Face "gatekeeper".

Before any real sign-up is built, the following have to exist:
- a mailbox that someone watches;
- SPF, DKIM and DMARC records for delentia.com;
- a privacy statement for the data collected.

The Supabase webhook route `app/api/webhooks/waitlist/route.ts` is left in place. Supabase calls it on the server side, and it is not linked from any page.
