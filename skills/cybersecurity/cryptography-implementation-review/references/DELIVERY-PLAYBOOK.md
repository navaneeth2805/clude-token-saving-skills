# Cryptography Implementation Review: Technical Reference and Delivery Playbook

This reference is optional. Read it only when the task needs a deeper checklist than the core `SKILL.md`.

## Specialty focus
This playbook supports **cryptography implementation review**. Adapt the checkpoints to the actual platform, jurisdiction, project, and user requirements; do not treat this generic guide as a substitute for current vendor documentation or qualified review.

## Delivery checkpoints
1. Confirm written authorization, scope, assets, and exclusions.
2. Map threats, trust boundaries, attack surface, and sensitive data.
3. Prioritize findings by exploitability, impact, and exposure.
4. Recommend least-privilege, defense-in-depth mitigations.
5. Retest fixes safely and preserve evidence without exposing secrets.

## Decision record
Before finalizing, record:
- **Decision:** selected approach and why.
- **Alternatives:** meaningful alternatives considered.
- **Assumptions:** facts not yet verified.
- **Trade-offs:** cost, complexity, reliability, maintainability, and user impact.
- **Evidence:** tests, measurements, source material, or stakeholder feedback.

## Common failure modes
- Testing outside authorized scope
- Sensitive data or credentials exposed
- Severity unsupported by evidence
- Fix not retested or residual risk undocumented

## Verification evidence
Prefer reproducible evidence: test output, validation reports, calculations with units, source citations, screenshots where appropriate, or stakeholder acceptance. Label anything not actually verified.

## Escalation conditions
Pause and ask for approval or qualified review when scope is unclear, an action is destructive or externally visible, safety could be affected, credentials or sensitive information are involved, or legal/regulatory obligations are uncertain.

## Further references
For current APIs, frameworks, standards, and platform limits, consult their official documentation for the exact versions in use. Do not invent endpoints, parameters, compliance status, or tool capabilities.
