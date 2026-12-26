# Episode 04 — Hands-on exercises

1. Change the question to ask for a home-loan prepayment explanation. Inspect the generated messages.
2. Add a few-shot example for an EMI-date question.
3. Add an `escalationRequired` field and update the type guard and fixtures.
4. Require a source reference whenever an answer makes a policy claim.
5. Add invalid fixtures: missing fields, unexpected category, and malformed JSON. Confirm validation rejects them.

## Architect challenge
Design a BFSI prompt lifecycle covering ownership, versioning, peer review, offline evaluation, canary rollout, telemetry, rollback, model compatibility, and separation of model instructions from enforceable authorization and business rules.
