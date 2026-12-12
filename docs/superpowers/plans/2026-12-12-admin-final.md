# Admin and consumer final integration plan

> Execute inline with superpowers:executing-plans; complete one final fresh-context review.

Goal: meet Week 7/8 required interfaces and link the currently deployed consumer workflows to admin observability.
Architecture: two independent existing Next.js apps, shared Supabase schema and guarded RPCs; existing telemetry wrapper and runtime registry.
Spec: docs/superpowers/specs/2026-12-12-admin-final-design.md

- [ ] Restore Statistics under Activity and chain/steps/mix under Settings using existing style. Make allocation editable. Retain existing authorization and no sidebar icons.
- [ ] Integrate telemetry commits into a writable clone of consumer 5223e1d, resolve conflicts preserving both later UI and logging.
- [ ] Run admin unit/SQL suites and both lint/build checks; consumer telemetry and full suites. Review diff and independent final review.
- [ ] Confirm Vercel project/environment/DB mappings without exposing secrets; deploy exact committed versions. Configure exact OAuth callbacks as needed without widening authentication.
- [ ] Browser verify both apps, required admin screens and one bounded real generation to request/response records; preserve genuine records and record results.
- [ ] Fill verified release URLs, SHAs, persona/feature status; leave unavailable PM feedback pending.

Constraints: no invented data/feedback; preserve auth and user content; no database migration unless actual live schema requires it; no changes to standalone Prompt Studio. UI restoration reuses existing implementation; no mirror tests for reversible styling. Review focus: missing callbacks, live runtime/schema version mismatch, allocation disables user generation, secret logging, media changes regressing English picker.
