---
title: Designing a REST API that fails predictably
summary: "Placeholder: notes on error handling, validation and consistent response shapes in backend services."
category: Backend
date: 2026-11-18
thumbnail: ""
draft: false
placeholder: true
---

Placeholder article body. Replace this file with your own notes—reading time is calculated automatically from the word count.

When an API fails unpredictably, every client ends up writing defensive guesswork. A small, boring error contract removes most of that friction before the service grows.

## Use one error shape everywhere

Pick a consistent JSON structure and return it for validation errors, authentication failures and unexpected server faults alike:

```json
{
  "error": {
    "code": "validation_failed",
    "message": "One or more fields are invalid.",
    "details": [{ "field": "email", "issue": "must be a valid address" }]
  }
}
```

Clients can switch on `code`, show `message` safely to users, and attach `requestId` in logs when debugging production issues.

## Validate at the boundary

Reject malformed payloads before they touch business logic or database queries. Explicit schema validation turns subtle runtime bugs into obvious `400` or `422` responses with actionable feedback.

## Separate internal errors from public messages

Log full stack traces and upstream driver messages on the server, never in the response body. Return a calm, stable error code externally so callers can retry or report the request ID without leaking internals.
