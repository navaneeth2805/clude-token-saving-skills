# Discrete Mathematics Support: Technical Reference and Delivery Playbook

This reference is optional. Read it only when the task needs a deeper checklist than the core `SKILL.md`.

## Specialty focus
This playbook supports **discrete mathematics support**. Adapt the checkpoints to the actual platform, jurisdiction, project, and user requirements; do not treat this generic guide as a substitute for current vendor documentation or qualified review.

## Delivery checkpoints
1. State physical system, assumptions, boundary conditions, and units.
2. Choose governing equations and justify model applicability.
3. Check dimensional consistency and numerical stability.
4. Compare against known cases, measurements, or limiting behavior.
5. Report tolerances, uncertainty, and sensitivity to assumptions.

## Decision record
Before finalizing, record:
- **Decision:** selected approach and why.
- **Alternatives:** meaningful alternatives considered.
- **Assumptions:** facts not yet verified.
- **Trade-offs:** cost, complexity, reliability, maintainability, and user impact.
- **Evidence:** tests, measurements, source material, or stakeholder feedback.

## Common failure modes
- Unit conversion or dimensional error
- Model used outside valid assumptions
- Numerical instability
- Unreported uncertainty or tolerance

## Verification evidence
Prefer reproducible evidence: test output, validation reports, calculations with units, source citations, screenshots where appropriate, or stakeholder acceptance. Label anything not actually verified.

## Escalation conditions
Pause and ask for approval or qualified review when scope is unclear, an action is destructive or externally visible, safety could be affected, credentials or sensitive information are involved, or legal/regulatory obligations are uncertain.

## Further references
For current APIs, frameworks, standards, and platform limits, consult their official documentation for the exact versions in use. Do not invent endpoints, parameters, compliance status, or tool capabilities.
