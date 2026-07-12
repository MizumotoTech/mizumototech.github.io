# Launch & Handover Bootstrap

## Summary

This pack gives small GCP teams one commercial entry for two related problems:
getting a system safely to launch, and making an existing system operable by
more than one person. One discovery conversation routes to — or combines — two
independently scopable paths.

## The Two Paths

### Launch Bootstrap (pre-launch foundation)

For systems preparing to launch or rebuilding their delivery path. Scope is
tailored from a Terraform foundation baseline (multi-environment structure,
remote state, baseline IAM) and a gated CI/CD promotion flow (build once,
plan-before-apply, environment approval gates, rollback checkpoints). Every
build delivery includes a basic operational handover.

The foundation and promotion chain of this path have been validated
end-to-end in our own GCP lab. No client or commercial validation is implied.

### Runbook & Handover (day-2 operations)

For systems already running that depend on one person's memory. Deep day-2
operational handover: executable runbooks, escalation paths tied to roles,
an operations overview, and a readiness sign-off. It does not require
rebuilding Terraform or CI/CD.

## Problem This Solves

- A system needs to launch, but environment setup and releases are manual
  one-off operations.
- A running system depends on undocumented, key-person operational knowledge.
- Client-facing handover is approaching and the receiving team cannot yet
  operate the system from documents alone.

## Ideal Client Profile

- Small to mid-size product teams on GCP.
- Teams preparing a launch, a client handover, or an ownership transfer.
- Teams that need safer delivery foundations before scaling complexity.

## Scope

- One discovery conversation to route or combine the two paths.
- Launch path: environment structure, Terraform baseline, state strategy,
  gated CI/CD promotion, rollback checkpoints, and a basic handover.
- Handover path: operational mapping, runbooks for agreed scenarios,
  escalation triggers and stop conditions, and a readiness walkthrough.
- Handover-readiness checklist in every delivery.

## Implementation Boundary

- The two paths can be quoted and delivered independently, or combined.
- Full production rollout, migration of unmanaged resources, and application
  redesign are not assumed unless explicitly scoped.
- Deep observability or SLO program design is follow-up work.

## Non-goals

- Full organization-wide landing zone redesign.
- Long-term on-call operation support.
- 24×7 managed operations.

## Inputs Required from Client

- System context, repositories, pipeline definitions, and configs in scope.
- Known constraints, environments, and production-safety requirements.
- A named receiving owner for handover paths.

## Client Responsibilities

- Provide required access within agreed timelines and boundaries.
- Confirm scope, environments, and decision stakeholders early.
- Assign at least one reviewer for findings and the readiness walkthrough.
- Review and sign off the handover package.

## Deliverables

### Launch path

1. Multi-environment Terraform baseline with remote state and README.
2. Gated CI/CD promotion workflow with plan-review-apply discipline.
3. Design-decision log with alternatives and risk notes.
4. Basic operational handover for the delivered foundation.

### Handover path

1. Operational map: systems, dependencies, failure modes, owners.
2. Executable runbooks for agreed incident and routine scenarios.
3. Escalation matrix tied to roles, with stop conditions and rollback notes.
4. Readiness walkthrough and sign-off checklist.

## Acceptance Criteria

1. Scoped environments, boundaries, and ownership are documented.
2. Every load-bearing design decision is logged with rationale.
3. Mutating steps carry stop conditions and rollback guidance.
4. A designated engineer can run the agreed validation or operation flow
   using only the delivered documents, without undocumented verbal steps.

## Assumptions

- Access can be provided within agreed, least-privilege boundaries.
- A receiving owner is available for walkthrough and sign-off.

## Risks and Constraints

- Missing documentation or hidden dependencies can reduce depth.
- Stakeholder availability affects walkthrough scheduling.

## Exclusions

- Guaranteed outcomes or savings commitments.
- Production changes outside the agreed validation scope.

## Pricing Model Placeholder

- Preferred model: fixed-scope package with milestone-based payment.
- Paths are quoted independently or combined after discovery.
- Final pricing: TBD after discovery and scope confirmation.

## Success Signals

- Releases follow a reviewed, gated promotion flow instead of manual steps.
- The receiving team operates the system from the handover package alone.
- Follow-up work starts from a documented, prioritized backlog.

## Related Packs

- Architecture Review Pack
- Cloud Cost Hygiene Pack
