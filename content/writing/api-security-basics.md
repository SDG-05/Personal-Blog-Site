---
title: API security basics every developer should check
summary: "Placeholder: a practical look at authentication, authorisation and input handling."
category: Security
date: 2026-10-04
thumbnail: ""
draft: false
placeholder: true
---

Placeholder article body. Replace this file with your own checklist, examples and references.

Most API security bugs are not exotic zero-days—they are missing ownership checks, overly broad tokens or trusting unvalidated client input.

## Check authorisation on every resource

Authentication answers *who* is calling; authorisation answers *whether they own this record*. Test every read, update and delete endpoint with a second valid user account attempting to access the first user's resource ID.

| Check | Question to ask |
|---|---|
| Object-level access | Does this query filter by the authenticated owner or tenant? |
| Field-level updates | Are immutable fields like `role` or `ownerId` rejected on write? |
| Rate limits | Are login, reset and expensive endpoints throttled? |
| Secrets & config | Are tokens scoped minimally and rotated outside source control? |

## Fail closed by default

Require explicit permission rules for every new route rather than remembering to opt endpoints into authentication later.
