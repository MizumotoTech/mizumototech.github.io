# Checkpoint 000: Cloudflare Pages Preview Baseline

## Produced

- Root-level `PRD.md` for the Cloudflare migration product requirements.
- Root-level `CONTEXT.md` for future engineering and Codex context.
- Root-level `checkpoint.md` for the current baseline and next-action ledger.

## Verified

- The repository contains the current static website entry points, including `index.html`, `docs.html`, and `zh.html`.
- No root `README.md` is present at this checkpoint.
- The existing English and Chinese contact sections are static sections, not real forms.
- The current Cloudflare Pages preview renders the same public content as the current `https://www.mizumoto.tech` site.
- No website behavior changes are part of this checkpoint.

## Known Gaps

- Contact section is not a real form.
- No `/api/contact` endpoint.
- No Turnstile validation.
- No email delivery.
- Production domain is not yet confirmed on Cloudflare Pages.
- DNS/email migration must be handled carefully later.

## Bugs Caught

- The contact path can be mistaken for complete because the page has a visible contact section. It is only static content today.
- DNS migration can be mistaken as the next step because the Cloudflare Pages preview works. The next engineering step should be contact form implementation first.
- Email delivery can be conflated with DNS or email migration. It should be designed and implemented as a separate controlled step.

## Next Actions

1. Implement the main-site contact form frontend.
2. Add a same-origin `/api/contact` endpoint.
3. Add server-side validation for contact submissions.
4. Add Cloudflare Turnstile with server-side verification.
5. Choose and implement an explicit email delivery path that does not expose a real personal email address.
6. Prepare a production domain migration checkpoint after the contact path is understood.
7. Handle DNS and email migration as careful, separate changes.

## Open Questions

- What fields should the first contact form collect beyond name, organization, reply contact, and message?
- What email delivery provider should be used with Cloudflare Pages?
- What sender and reply-to model should be used without exposing a real personal email address?
- What rate limits, logging limits, and retention expectations should apply to `/api/contact`?
- What rollback checklist should be used before production domain migration?

# Checkpoint 001: Agent Instruction Simplification

## Produced

- `AGENTS.md` was simplified into a short principles-only operating contract.
- Project facts, safety boundaries, imported-content rules, deployment workflow facts, and content discipline were consolidated into `CONTEXT.md`.
- The Cloudflare migration product direction remains in `PRD.md`.

## Verified

- `AGENTS.md` now points agents to `CONTEXT.md`, `PRD.md`, and `checkpoint.md` instead of carrying detailed project state itself.
- The next engineering step remains contact form implementation, not DNS migration.
- No public website behavior changes are part of this checkpoint.

## Known Gaps

- Contact section is still not a real form.
- No `/api/contact` endpoint.
- No Turnstile validation.
- No email delivery.
- Production domain migration remains a later controlled step.

# Checkpoint 002: Contact Form Frontend Only

## Produced

- Replaced the English contact section static email path with an accessible frontend form in `index.html`.
- Applied the equivalent Chinese frontend form in `zh.html`.
- Added contact-form-only styling in the existing site stylesheet.
- Added frontend submit interception in the existing page scripts.

## Verified

- The contact forms include name, company, work email, service area, message, consent checkbox, hidden honeypot field, and submit button.
- Required fields use native frontend validation for name, work email, message, and consent.
- Submitting a valid form is intercepted on the frontend and displays an inline endpoint-disabled status message.
- No fake success message is shown.
- No real personal email address is exposed in the updated contact sections.
- No backend file, Cloudflare Function, Worker, Turnstile, email delivery, DNS, dependency, CRM, database, or analytics change is part of this checkpoint.

## Known Gaps

- No `/api/contact` endpoint yet.
- No Turnstile validation yet.
- No email delivery yet.
- Form submission is intentionally intercepted on the frontend.
- Production contact path is not live yet.

## Bugs Caught

- The previous contact section could be mistaken for an active contact path because it showed a contact instruction. The new form explicitly reports that the endpoint is not enabled.
- The old contact copy exposed an obfuscated email-like address. The frontend form removes that from the main contact path.

## Next Actions

- Checkpoint 003: Contact Endpoint Skeleton.

# Checkpoint 003 - Contact Endpoint Skeleton

## Produced

- Added a minimal Cloudflare Pages Function at `functions/api/contact.js`.
- Updated the English contact form to POST JSON to `/api/contact`.
- Updated the Chinese contact form to POST JSON to `/api/contact`.
- Preserved native frontend validation and inline contact status messaging.

## Verified

- `POST /api/contact` accepts JSON request bodies.
- Non-POST methods return controlled 405 JSON.
- Missing required fields return controlled 400 JSON.
- Honeypot-filled submissions return generic success-like JSON without exposing anti-spam handling.
- Valid human submissions return `CONTACT_DELIVERY_NOT_ENABLED` JSON.
- The frontend does not navigate away on submit and does not show a fake success message.
- No email, Turnstile, DNS, dependency, CRM, database, analytics, queue, or storage behavior is part of this checkpoint.

## Known Gaps

- No Turnstile validation yet.
- No email delivery yet.
- No rate limiting beyond honeypot/basic validation.
- Contact endpoint intentionally returns delivery-not-enabled status for real submissions.
- Production contact path is not live for message delivery yet.

## Bugs Caught

- The frontend-only checkpoint could not prove same-origin endpoint wiring. This checkpoint adds the Pages Function route while keeping delivery disabled.
- The frontend field name for work email previously used a generic `email` key. It now sends the endpoint contract field `workEmail`.

## Next Actions

- Checkpoint 004: Turnstile Frontend and Server-Side Validation.

# Checkpoint 004 - Turnstile Frontend and Server-Side Validation

## Produced

- Added the Cloudflare Turnstile script to `index.html` and `zh.html`.
- Added Turnstile widgets inside both contact forms using the public site key.
- Updated frontend JSON submission to include the token from `cf-turnstile-response`.
- Added server-side Turnstile Siteverify validation in `functions/api/contact.js`.
- Kept email delivery disabled after successful verification.

## Verified

- `functions/api/contact.js` still returns controlled JSON for non-POST methods.
- Required field validation still runs before Turnstile validation.
- Honeypot-filled submissions still return generic success-like JSON without calling Turnstile.
- Missing Turnstile tokens return controlled `TURNSTILE_VALIDATION_FAILED` JSON.
- Missing `TURNSTILE_SECRET_KEY` returns controlled `TURNSTILE_NOT_CONFIGURED` JSON.
- Successful Turnstile validation continues to `CONTACT_DELIVERY_NOT_ENABLED`.
- No email, DNS, dependency, CRM, database, analytics, queue, or storage behavior is part of this checkpoint.

## Known Gaps

- No email delivery yet.
- No rate limiting beyond Turnstile, honeypot, and basic validation.
- Contact endpoint still intentionally returns delivery-not-enabled status for real submissions.
- Production contact path is not live for message delivery yet.

## Bugs Caught

- The contact endpoint skeleton accepted valid-looking human submissions without human verification. This checkpoint requires a Turnstile token and validates it server-side.
- The frontend payload previously had no verification token. It now includes the value generated as `cf-turnstile-response`.

## Next Actions

- Checkpoint 005: D1 Contact Inquiry Storage.

# Checkpoint 005 - D1 Contact Inquiry Storage

## Produced

- Added `db/contact_inquiries.sql` with the `contact_inquiries` D1 table and indexes.
- Updated `/api/contact` to insert verified human submissions into the `CONTACT_DB` D1 binding after Turnstile validation succeeds.
- Added controlled JSON responses for missing D1 binding and D1 insert failure.
- Updated English and Chinese form status handling for `CONTACT_INQUIRY_RECORDED`.

## Verified

- Non-POST methods still return controlled 405 JSON.
- Missing required fields still return `VALIDATION_ERROR`.
- Honeypot-filled submissions short-circuit without Turnstile validation or D1 insert.
- Missing Turnstile secret, missing Turnstile token, and failed Turnstile validation still return controlled JSON.
- Missing `CONTACT_DB` returns `CONTACT_DB_NOT_CONFIGURED`.
- Successful Turnstile validation plus successful D1 insert returns `CONTACT_INQUIRY_RECORDED`.
- D1 insert failure returns `CONTACT_STORAGE_FAILED`.
- Turnstile token is not stored.
- Raw user agent is not stored; only a SHA-256 hash is stored when hashing is available.
- No email, webhook, DNS, dependency, CRM, analytics, queue, KV, R2, or Durable Object behavior is part of this checkpoint.

## Known Gaps

- Internal notification webhook is not implemented yet.
- No email delivery.
- No customer auto-reply.
- No admin dashboard.
- Contact path should not be considered fully live until internal notification is implemented and copy is updated.

## Bugs Caught

- The previous contact endpoint could validate humans but still discarded valid inquiries. This checkpoint records validated inquiries in D1.
- The previous success path could only report delivery-not-enabled. The new success path reports storage only and avoids implying live handling.

## Next Actions

- Checkpoint 006: Internal Notification Webhook.

# Checkpoint 006 - Internal Notification Webhook

## Produced

- Added a best-effort Telegram internal notification attempt after successful D1 contact inquiry storage.
- Kept D1 as the source of truth; Telegram is only an internal alert channel.
- Added D1 status updates for notification outcomes: `notified` when Telegram succeeds and `stored_notification_failed` when Telegram is missing or fails.
- Kept the Telegram message to a minimal internal summary without the full inquiry message body, Turnstile token, or raw User-Agent.
- Updated the `/api/contact` success response message to state that internal notification status is tracked separately.

## Verified

- D1 insert still succeeds before any Telegram notification attempt.
- Telegram success does not change the user-facing response code; the endpoint still returns `CONTACT_INQUIRY_RECORDED`.
- Missing Telegram environment variables do not fail the contact submission.
- Telegram API failure does not fail the contact submission.
- Inquiry status becomes `notified` when Telegram succeeds.
- Inquiry status becomes `stored_notification_failed` when Telegram environment variables are missing or Telegram fails.
- Full inquiry message body is not sent to Telegram.
- No email, customer auto-reply, DNS, dependency, CRM, analytics, queue, KV, R2, Durable Object, or admin dashboard behavior is part of this checkpoint.

## Known Gaps

- No customer auto-reply.
- No email delivery.
- No admin dashboard.
- No formal CRM.
- Contact form live copy is not finalized until webhook behavior is verified on Cloudflare Pages preview.

## Bugs Caught

- The previous stored-in-D1 success path had no internal alert channel, so new inquiries could be recorded without an operator-facing notification.
- Notification failure could have been coupled to the user submission path. This checkpoint keeps the inquiry recorded and tracks notification failure in D1 instead.

## Next Actions

- Checkpoint 007: Contact Form Live Copy.

# Checkpoint 006A - Contact Submit Pending State

## Produced

- Added localized pending status text for the English and Chinese contact forms.
- Added a visible CSS-only spinner in the existing contact status area while submission is pending.
- Added a form-level pending guard to prevent duplicate submissions while `/api/contact` is in flight.
- Added `aria-busy` on the form during pending submission and restored it after a terminal response or network error.
- Kept existing response-code mapping and form data preservation behavior.
- Added best-effort Turnstile reset after failed requests so normal retries do not require a page refresh when reset is available.

## Verified

- `git diff --check` passes.
- Inline scripts in `index.html` and `zh.html` parse successfully.
- A local DOM harness using the real inline contact script verifies that the English pending state shows `Submitting...` with a spinner immediately after submit.
- A local DOM harness using the real inline contact script verifies that the Chinese pending state shows `正在提交……` with a spinner immediately after submit.
- The same harness verifies that the submit button is disabled while pending and duplicate submit attempts are ignored while pending.
- The same harness verifies that final success responses replace pending text with the existing recorded/status message.
- The same harness verifies that error responses restore submit ability, keep the existing localized error/status mapping, and call best-effort Turnstile reset when available.
- Browser preview loading confirms the contact form remains present and visible; full synthetic click submission was limited by the in-app browser control layer and should still be checked on Cloudflare Pages preview.
- No backend, D1, Telegram, DNS, dependency, CRM, analytics, queue, KV, R2, Durable Object, email, or customer auto-reply behavior is part of this checkpoint.

## Known Gaps

- Contact form live copy is still not finalized.
- No customer auto-reply.
- No admin dashboard.
- No formal CRM.
- Turnstile retry behavior may still require widget reset depending on error type.

## Bugs Caught

- The contact form could appear frozen while Turnstile, D1, or Telegram processing was in flight.
- The previous frontend disabled the button during fetch, but did not have a form-level pending guard for duplicate submit events.

## Next Actions

- Checkpoint 007: Contact Form Live Copy.

# Checkpoint 006B - Contact Submit Blocking Overlay

## Produced

- Added one full-viewport contact submit overlay to the English page.
- Added one full-viewport contact submit overlay to the Chinese page.
- Replaced the inline pending spinner behavior with overlay show/hide behavior while preserving the existing final status area.
- Added restrained overlay, loading card, and CSS-only spinner styles with reduced-motion support.
- Preserved pending guard, disabled submit button behavior, `aria-busy`, existing response-code mapping, and best-effort Turnstile reset after failures.

## Verified

- `git diff --check` passes.
- Inline scripts in `index.html` and `zh.html` parse successfully.
- A local DOM harness using the real inline contact script verifies that the English overlay becomes visible during pending submission and hides after success.
- A local DOM harness using the real inline contact script verifies that the Chinese overlay becomes visible during pending submission and hides after success.
- The same harness verifies overlay hide behavior after error, duplicate-submit prevention, submit button restoration, and existing success/error status mapping.
- Browser preview loading confirms the contact form and overlay markup are present; full synthetic form submission should still be checked on Cloudflare Pages preview with the real browser environment.
- No backend, D1, Telegram, DNS, dependency, CRM, analytics, queue, KV, R2, Durable Object, email, or customer auto-reply behavior is part of this checkpoint.

## Known Gaps

- Contact form live copy is still not finalized.
- No customer auto-reply.
- No admin dashboard.
- No formal CRM.

## Bugs Caught

- The inline pending state did not fully block background interaction while the request was in flight.
- Pending feedback could be too easy to miss because it appeared only inside the contact form status area.

## Next Actions

- Checkpoint 007: Contact Form Live Copy.

# Checkpoint 007 - Contact Form Live Copy and Submitted State

## Produced

- Updated English and Chinese contact section helper copy for live use.
- Updated English and Chinese success messages to conservative received-and-review copy.
- Removed user-facing references to internal notification, D1, Telegram, and backend implementation details from the active contact form path.
- Added a submitted state after `CONTACT_INQUIRY_RECORDED`.
- Disabled all form controls after successful submission and changed the submit button text to a submitted-state label.
- Added submitted-state styling that greys out the form controls while keeping the final status message visible.
- Aligned the `/api/contact` success response message with the live frontend success copy without changing endpoint logic.

## Verified

- `git diff --check` passes.
- Inline scripts in `index.html` and `zh.html` parse successfully.
- `node --check functions/api/contact.js` passes.
- A local DOM harness using the real inline contact script verifies that successful English submissions show the conservative success message, disable all controls, preserve input values, and change the submit button to `Request submitted`.
- A local DOM harness using the real inline contact script verifies that successful Chinese submissions show the conservative success message, disable all controls, preserve input values, and change the submit button to `已提交`.
- The same harness verifies that error responses do not enter submitted state and remain retryable.
- Pending overlay behavior remains present in the submit path.
- Browser preview loading confirms the English and Chinese live copy renders, the form is not submitted by default, and static-server error responses keep the form editable and retryable.
- No email, customer auto-reply, DNS, dependency, CRM, analytics, queue, KV, R2, Durable Object, or admin dashboard behavior is part of this checkpoint.

## Known Gaps

- No customer auto-reply.
- No admin dashboard.
- No formal CRM.
- No rate limiting beyond Turnstile, honeypot, and basic validation.
- No production-domain cutover yet if `mizumoto.tech` is not already pointed to Cloudflare Pages.

## Bugs Caught

- Previous live-path copy still described internal notification state instead of a customer-safe received-and-review message.
- Previous successful submissions allowed the form to become editable again after the backend returned success, which could invite accidental duplicate submissions.

## Next Actions

- Checkpoint 008: Production Domain and DNS Cutover Planning.

# Checkpoint 009 - Homepage and Sales Page Contact Path Cleanup

## Produced

- Updated English homepage contact copy to direct users to the live contact form.
- Added service and entry-pack CTA links from the English homepage to `#contact`.
- Added equivalent Chinese homepage service and entry-pack CTA links to `#contact`.
- Updated English and Chinese company location facts to distinguish registered base from Japan-side execution without claiming a Tokyo office.
- Updated canonical sales sheet Markdown and generated HTML contact CTAs to use `/#contact`.
- Updated sales concept pages `v1`, `v2`, and `v3` so contact CTAs use `/#contact` instead of local email placeholders.
- Replaced sales-page obfuscated email contact boxes with contact-form CTA links.
- Added a stable extensionless sales route at `sales/mizumoto-tech-one-page-appeal-sheet/index.html`.
- Updated `sales/index.html` to point to the extensionless sales sheet route.
- Removed the stale one-page appeal sheet PDF artifact because no finalized PDF export workflow exists in the repository.

## Verified

- `git diff --check` passes.
- Inline scripts in `index.html`, `zh.html`, and `docs.html` parse successfully.
- `functions/api/contact.js` and `db/contact_inquiries.sql` have no diff.
- Search confirms no `mailto:`, obfuscated email, `replace # with @`, or old sales PDF link remains in public homepage, docs, or sales pages.
- Browser preview confirms the English homepage contact copy points to the form, service CTAs route to `#contact`, and no old email contact copy remains.
- Browser preview confirms the Chinese homepage has matching contact-form CTAs and safer location wording.
- Browser preview confirms the extensionless sales route opens and resolves to the generated sales sheet.
- Browser preview confirms the sales sheet contact CTAs point to `/#contact`, with no old email or PDF link visible.
- Local file checks confirm the stale PDF artifact is removed and the extensionless route file exists.

## Known Gaps

- No full Privacy Notice page yet.
- No customer auto-reply.
- No admin dashboard.
- No formal CRM.
- No finalized PDF export workflow for the one-page appeal sheet.
- Bundle/combo package positioning remains under review.

## Bugs Caught

- Sales concept pages still exposed an obfuscated email pattern even after the main contact form became live.
- The homepage service-card flow explained service packs but did not give users a direct path from service interest to the live form.
- The sales sheet had an extension-based route but no stable directory route for `/sales/mizumoto-tech-one-page-appeal-sheet`.
- A stale generated PDF artifact existed without a maintained export workflow.

## Next Actions

- Minimal Privacy Notice.
- Optional one-page appeal sheet PDF export workflow.
- Optional homepage service-package CTA refinement.
- Optional rate-limit hardening.
- Optional later: rate-limit hardening.
- Optional later: admin/review workflow.

# Checkpoint 007A - Contact Success Dialog and Privacy Consent Copy

## Produced

- Added localized success confirmation dialogs to the English and Chinese contact forms.
- Opened the success dialog only after `CONTACT_INQUIRY_RECORDED`.
- Preserved the inline success message after successful submission.
- Preserved the submitted state after success: disabled controls, greyed-out form, and submitted button label.
- Added dialog close behavior that does not re-enable the submitted form.
- Replaced the scope-fit consent checkbox copy with privacy/contact-data processing consent copy.
- Added restrained contact success dialog styling without new dependencies or external assets.

## Verified

- `git diff --check` passes.
- Inline scripts in `index.html` and `zh.html` parse successfully.
- A local DOM harness using the real inline contact script verifies that successful English and Chinese submissions open the localized success dialog.
- The same harness verifies that closing the dialog keeps the form submitted, disabled, and greyed out.
- The same harness verifies that error responses do not open the success dialog and remain retryable.
- Browser verification with a same-origin mock endpoint confirms updated English and Chinese consent copy renders.
- Browser verification confirms successful English and Chinese submissions show inline success and the localized success dialog.
- Browser verification confirms the dialog close button works and the form remains disabled after close.
- Browser verification with an error response confirms the success dialog does not open and the form remains editable.
- Browser verification with a delayed same-origin mock endpoint confirms the pending overlay still appears while submitting.
- No backend, D1, Telegram, DNS, dependency, CRM, analytics, queue, KV, R2, Durable Object, email, or customer auto-reply behavior is part of this checkpoint.

## Known Gaps

- No full Privacy Notice page yet.
- No customer auto-reply.
- No admin dashboard.
- No formal CRM.
- No rate limiting beyond Turnstile, honeypot, and basic validation.
- No production-domain cutover yet if `mizumoto.tech` is not already pointed to Cloudflare Pages.

## Bugs Caught

- The previous consent copy described scope-fit review, but did not explicitly state contact-data processing consent.
- The previous successful submission state relied only on inline status, which made the completion signal easier to miss.

## Next Actions

- Checkpoint 008: Production Domain and DNS Cutover Planning.

# Checkpoint 007B - FinOps Case Study Page

## Produced

- Added `case-studies/finops-cost-audit/` — a de-identified FinOps cost-audit case study page
  (static HTML on site tokens, six static PNG charts, no new scripts or dependencies).
- The page states de-identification explicitly: client anonymized, absolute spend withheld,
  figures shown as percentages or indexed values; findings validated read-only against the
  client's billing export.
- Linked the case study from the Cloud Cost Hygiene Pack service card on `index.html`
  ("Read the case study") and `zh.html` ("查看案例研究（英文）").
- Added a proof line linking the case study to the Cloud Cost Hygiene Review card on the
  sales appeal sheet.

## Verified

- Browser verification (local): the case-study page renders with site styling — sticky header,
  hero fact cards, de-identification callout, figures, dark CTA panel; homepage card shows the
  new link in the existing doc-link style.
- Sensitive-content scan over all touched files: no client names, project IDs, absolute spend,
  currency amounts, or service identifiers; the only matches are pre-existing generic skill
  mentions (ArgoCD) not introduced by this change.
- No new dependencies, third-party scripts, analytics, or backend behavior.

## Known Gaps

- Case study is English-only; the Chinese page links to it with an "(English)" label.
- Charts are static, illustrative, de-identified renders; regenerated per engagement.

## Next Actions

- Checkpoint 008: Production Domain and DNS Cutover Planning (unchanged).

# Checkpoint 010 - Launch & Handover Restructure and Production Facts

## Produced

- Restructured the homepage Service Packs section (EN + ZH) per the mizutech decision
  2026-07-11 "Launch & Handover 双路径结构": Terraform Foundation and CI/CD Bootstrap are no
  longer presented as two standalone SKUs. New structure: Launch Bootstrap (pre-launch
  foundation; Terraform + gated CI/CD promotion + basic handover; the two former pack briefs
  linked as scope references) · Runbook & Handover (deep day-2 for existing systems;
  day-2 pack brief linked) · Cloud Cost Hygiene Pack (unchanged).
- Added a one-line umbrella note above the grid: the two paths form one commercial entry,
  routed or combined through one discovery conversation.
- Added an honest lab-validation line to Launch Bootstrap copy ("validated end-to-end in our
  own GCP lab") — factual per launch-bootstrap-runbook CP-0..CP-4 + phase-2; no client or
  commercial validation implied.
- Contact form service-area select: added "Launch Bootstrap"; renamed "Runbook and Handover
  Pack" to "Runbook and Handover" (EN + ZH). The endpoint treats serviceArea as free text, so
  no function change is needed.
- Sales appeal sheet card 3 rewritten to the two-path structure; removed the
  "CI/CD as an add-on" line that contradicted the decision; added the lab-validation note.
- `.service-grid` 4 → 3 columns; new `.service-entry-note` style.
- PRD Current Status and CONTEXT facts updated: production served via Cloudflare Pages
  (operator-confirmed 2026-07-11); contact path live; stale "not yet a working form" and
  "production migration not confirmed" statements removed.

## Verified

- Browser verification (local, EN + ZH): three-card grid renders with the umbrella note;
  card links point to existing imported files, and the contact select shows the new option.
  The Day-2 reader fallback was identified and fixed in Checkpoint 011.
- Sensitive-content scan over touched files: no client names, internal endpoints, or
  non-public facts; lab claim matches the runbook repos' checkpoint state.
- No new dependencies, scripts, or backend changes.

## Known Gaps

- No unified Launch & Handover public brief yet; the section links the two scope briefs and
  the day-2 pack brief. A dedicated brief can follow through the sre-runbooks import flow.
- Sales sheet price ranges predate a frozen price book (tracked in mizutech).

## Next Actions

- Optional: unified launch-and-handover pack brief via the import flow.

# Checkpoint 011 - Tier 1 Website Facts and Links (2026-12-07)

## Produced

- Aligned the bilingual site operator and contact consent with the confirmed registered name.
- Added both Day-2 briefs to the Docs allowlist. Relative Markdown links now resolve from the
  active document and open the Docs reader when the target is allowlisted.
- Aligned homepage metadata and sales redirects with the canonical `www.mizumoto.tech` URLs.
- Recorded both deployment paths and the live contact flow from Turnstile to D1 to a
  best-effort Telegram notification.

## Verified

- A local Node harness reproduced the original fallback to the English service positioning
  brief. Both homepage links now open their respective Day-2 briefs, and all four template
  links open allowlisted documents. Unsafe and unlisted targets remain escaped text.
- The same harness checked the bilingual consent and Tokyo location copy, homepage metadata,
  and both sales redirects. The production extensionless sales URL returned the sales sheet
  directly. The GitHub Pages build and deploy jobs for the baseline completed successfully.
- `git diff --check` passed. The worktree contains no obsolete company name or pricing draft references.

## Known Gaps

- The contact data retention and deletion policy is pending.

# Checkpoint 012 - Tier 2A Service and Sales Copy (2026-12-07)

## Produced

- Both homepages and the public briefs lead with the read-only GCP FinOps Cost Audit and
  Launch Bootstrap. Runbook & Handover is available on request for existing systems.
  Architecture Review is marked paused in Docs.
- The HTML and Markdown sales sheets use the current services. Pricing, delivery schedule,
  and contracting party are confirmed in the written scope and agreement. Sales concepts
  v1–v3 carry archive notices and `noindex, nofollow`.

## Verified

- A local Node harness called the contact handler with all four options per language using
  mocked Turnstile and D1. All eight submissions passed with their service values intact.
- The same harness rendered all 19 existing Docs paths and checked the four bilingual Day-2
  template links against their existing targets.
- `git diff --check` and scans for the obsolete company name, old sales prices, and pricing
  draft references passed.

## Pending

- Changes to `case-studies/finops-cost-audit/` are pending a founder decision. The case study
  is unchanged in this commit.

# Checkpoint 013 - Tier 2B FinOps Case Study and Homepage Rail (2026-12-07)

## Produced

- The case study describes the founder's read-only audit of a de-identified production GCP
  environment. It reports 0.00% reconciliation variance across full billing months, about 97%
  of spend mapped to owning services, eight recommendations prioritized by impact and risk,
  and about 57% lower production and 62% lower staging log ingestion after logging adjustments.
- The English and Chinese homepages default to a collapsed section rail below 1480px and an
  expanded rail at 1480px and above. The toggle keeps its saved preference, and the hero title
  has clearance in both states.

## Verified

- Local Chromium checks passed on both homepages at nine viewport widths, including 1280px
  and both sides of 1480px. At 1280px the rail and toggle clear the hero title by 16px when
  collapsed and expanded. Mouse, keyboard, saved preference, and mobile hiding checks passed.
- Eight contact submissions passed against the Pages Function with mocked Turnstile and D1.
  Both Day-2 briefs and all four template links resolved in the local Docs harness.

# Checkpoint 014 - Website Wordmark (2026-12-07)

The English and Chinese homepages, Docs, and the FinOps case study now use the
approved Source Serif 4 Bold SVG wordmark. The active pages use a matching M
favicon and Apple touch icon. The wordmark has a transparent background and
fixed dark lettering for the site's light headers.

Chromium loaded the new assets and verified header layout at 320, 390, 920,
921, and 1280 pixels with the system dark preference emulated. The current
sales sheet also loaded with the new icon links.

# Checkpoint 015 - Editorial Homepages (2026-12-08)

The English and Chinese homepages lead with the two GCP services and an excerpt
from the de-identified, read-only FinOps case study. Launch Bootstrap keeps
its own-lab validation qualification, and Runbook & Handover remains
available on request. The homepages use the approved wordmark and retain
the existing section URLs, contact fields, consent, and legal operator.

Local Chromium verified both languages at nine widths from 320 to 1440 pixels,
including keyboard navigation, the language and document links, and the photo
dialog. With a mocked same-origin response, both contact forms showed the
pending overlay, enabled retries after an error, and presented the localized
confirmation dialog and disabled fields after success.

# Checkpoint 016 - Tokyo Practice and FinOps Anchor (2026-12-08)

The bilingual homepages and service positioning briefs present Mizumoto Tech
as a founder-led independent GCP and SRE practice based in Tokyo. Homepage
consent names Ruiyuan Xu for inquiry review and follow-up. The About section
lists direct Japan-side contracting as the default and the Wuhan affiliate
as available when required. Both homepage audit cards link to the July–October
2026 monthly estimates.

All five displayed PNG dimensions match their source files. Chromium verified
that delaying chart loads caused no shift in the savings heading and that it
cleared the sticky navigation at six viewport sizes. Both homepages rendered
without horizontal overflow at five widths. Eight browser submissions passed
through the existing contact handler with mocked Turnstile and D1, preserving
every service option value. Verification failures remained retryable.

# Checkpoint 017 - Homepage Fees and Ongoing Advisory (2026-12-09)

The bilingual homepages show indicative USD fees for three project-based services
and the monthly async GCP and SRE advisory. Inquiries start at the contact form,
with final scope, deliverables, turnaround, and fees confirmed in a written SOW
before work starts.

Local Chromium checks passed for both languages at seven widths from 320 to
1440 pixels, including both sides of the 670px breakpoint. Ten submissions
through the existing contact handler preserved all service options with mocked
Turnstile and D1. Both forms allowed a retry after a verification failure.

Pending: align both service positioning briefs in the source repository and
bring them in through the reviewed public-safe export.

# Checkpoint 018 - Contractor and consulting previews (2026-12-15)

Prepared two local homepage treatments, bilingual contractor, consulting and work pages, a one-page English résumé, and two bilingual engineering stories. The original audit anchors and document renderer remain available. Source Serif 4 and DM Sans are served locally with their OFL license texts.

Chromium passed 61 page checks at 320, 390, 1280 and 1440 pixels, including a document deep link. Both variants in both languages passed six inquiry options and retry after a failed challenge. Requests ran through the original handler with mocked Turnstile, D1 and notification services. Automated navigation covered résumé access, both engineering stories and project inquiry preselection. Human reading times and production delivery remain unverified.

# Checkpoint 019 - Editorial homepage release (2026-12-23)

The editorial homepage was selected for both languages. The release includes the contractor résumé, consulting pages and case studies. The comparison route is excluded.
