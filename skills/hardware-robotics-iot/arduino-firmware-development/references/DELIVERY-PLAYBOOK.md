# Arduino Firmware Development: Technical Reference and Delivery Playbook

This reference is optional. Read it only when the task needs a deeper checklist than the core `SKILL.md`.

## Specialty focus
This playbook supports **arduino firmware development**. Adapt the checkpoints to the actual platform, jurisdiction, project, and user requirements; do not treat this generic guide as a substitute for current vendor documentation or qualified review.

## Delivery checkpoints
1. Confirm board, supply voltage, current limits, pinout, and peripherals.
2. Check actuator load, grounding, power separation, and thermal limits.
3. Define safe startup, emergency stop, and fail-safe states.
4. Test power, sensor, actuator, and control subsystems separately.
5. Document calibration, wiring, firmware version, and test results.

## Decision record
Before finalizing, record:
- **Decision:** selected approach and why.
- **Alternatives:** meaningful alternatives considered.
- **Assumptions:** facts not yet verified.
- **Trade-offs:** cost, complexity, reliability, maintainability, and user impact.
- **Evidence:** tests, measurements, source material, or stakeholder feedback.

## Common failure modes
- Overcurrent, brownout, or incorrect voltage
- Unsafe motion or missing stop behavior
- Pin conflict or wiring error
- Untested calibration or sensor failure

## Verification evidence
Prefer reproducible evidence: test output, validation reports, calculations with units, source citations, screenshots where appropriate, or stakeholder acceptance. Label anything not actually verified.

## Escalation conditions
Pause and ask for approval or qualified review when scope is unclear, an action is destructive or externally visible, safety could be affected, credentials or sensitive information are involved, or legal/regulatory obligations are uncertain.

## Further references
For current APIs, frameworks, standards, and platform limits, consult their official documentation for the exact versions in use. Do not invent endpoints, parameters, compliance status, or tool capabilities.
