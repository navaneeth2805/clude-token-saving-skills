# Long Running Task Coordination: Technical Reference and Delivery Playbook

This reference is optional. Read it only when the task needs a deeper checklist than the core `SKILL.md`.

## Specialty focus
This playbook supports **long running task coordination**. Adapt the checkpoints to the actual platform, jurisdiction, project, and user requirements; do not treat this generic guide as a substitute for current vendor documentation or qualified review.

## Delivery checkpoints
1. Decompose the request into bounded, independently verifiable tasks.
2. Choose the minimum set of skills and tools that cover the work.
3. Set context, token, time, and output budgets.
4. Define handoff artifacts, state ownership, and stop conditions.
5. Validate each stage and consolidate without duplicating content.

## Decision record
Before finalizing, record:
- **Decision:** selected approach and why.
- **Alternatives:** meaningful alternatives considered.
- **Assumptions:** facts not yet verified.
- **Trade-offs:** cost, complexity, reliability, maintainability, and user impact.
- **Evidence:** tests, measurements, source material, or stakeholder feedback.

## Common failure modes
- Overlapping skills cause repeated work
- Context grows without decision value
- Handoff loses important state
- No stop condition or final validation

## Verification evidence
Prefer reproducible evidence: test output, validation reports, calculations with units, source citations, screenshots where appropriate, or stakeholder acceptance. Label anything not actually verified.

## Escalation conditions
Pause and ask for approval or qualified review when scope is unclear, an action is destructive or externally visible, safety could be affected, credentials or sensitive information are involved, or legal/regulatory obligations are uncertain.

## Further references
For current APIs, frameworks, standards, and platform limits, consult their official documentation for the exact versions in use. Do not invent endpoints, parameters, compliance status, or tool capabilities.
