# GCP FinOps Cost Audit

## Summary

This one-week, read-only audit reviews GCP billing and usage for small GCP
teams and delivers prioritized written recommendations, so cloud spend is
easier to understand and cost decisions can be made with clear risks and
trade-offs.

## Problem This Solves

- Cloud spend increases without clear ownership or prioritization.
- Billed spend is hard to reconcile with the services and usage behind it.
- Idle or overprovisioned resources are not reviewed consistently.
- Cost decisions are made without prioritized, evidence-based input.

## Ideal Client Profile

- Small to mid-size product teams on GCP.
- Teams with active cloud workloads and rising monthly spend.
- Teams that want an independent, read-only view of spend before deciding on
  changes.

## Scope

- Read-only review of GCP billing and usage for the scoped billing account,
  projects, and billing period.
- Spend reconciliation between the billing total and the audited breakdown.
- Cost driver analysis across services, projects, and environments.
- Label and ownership coverage review where it affects cost visibility.
- Prioritized written recommendations with directional impact, risks, and
  trade-offs.

## Audit Boundary

The audit uses read-only access to billing and usage data. The client team
receives a written report and decides whether and how to act on each
recommendation.

## Non-goals

- Full FinOps organization and chargeback redesign.
- Procurement or contract negotiation support.
- Deep architecture replatforming only for cost reasons.
- Accounting-grade cost allocation or financial reporting redesign.
- 24x7 managed cost operations service.

## Inputs Required from Client

- Billing account and scoped project inventory context.
- Existing budget, label, and ownership conventions.
- Read-only access to the relevant billing export or reporting views.
- Known constraints that recommendations should respect, such as production
  stability requirements or existing commitments.

## Client Responsibilities

- Provide read-only billing and usage access within agreed timelines.
- Confirm ownership mapping and prioritization criteria during the audit.
- Assign at least one reviewer for the written recommendations.
- Review the written audit report in the agreed timeline.

## Deliverables

### Documentation Deliverables

1. Written audit report for the scoped billing period.
2. Spend reconciliation summary.
3. Cost driver breakdown with supporting billing and usage evidence.
4. Prioritized recommendation list with directional impact, risks, and
   trade-offs for each item.
5. Known limitations and open questions.

### Supporting Analysis

1. Label coverage snapshot and ownership gap list.
2. Idle and overprovisioning observations from usage data.
3. Budget threshold and alerting observations, included as recommendations.

## Report Walkthrough

- Walkthrough of findings and recommendations with the client reviewer.
- Clarification of the evidence behind each prioritized recommendation.
- Notes on the risks and trade-offs the client should weigh before acting.

## Acceptance Criteria

1. Scoped billing account, projects, environments, and billing period are
   documented.
2. Spend reconciliation ties the audited breakdown back to the billing total
   for the scoped period.
3. Top cost drivers are identified with supporting billing and usage
   evidence.
4. Each recommendation is prioritized and includes directional impact,
   risks, and trade-offs.
5. The audit is performed with read-only access.
6. A designated engineer can understand and evaluate each recommendation
   from the written report without undocumented verbal steps.

## Assumptions

- Read-only billing and usage access can be provided in agreed timelines.
- Teams can confirm cost ownership and risk tolerance for the review.
- Baseline production stability requirements are known for scoped services.

## Risks and Constraints

- Missing labels or ownership data can reduce allocation accuracy.
- Delayed access to billing data may block baseline completeness.
- Hidden service dependencies can limit which recommendations are practical.

## Exclusions

- Guaranteed cost reduction commitments.
- Resource cleanup, deletion, resizing, or configuration changes.
- Any change to production systems.
- Organization-wide policy enforcement rollout.

## Pricing Model Placeholder

- Preferred model: fixed-scope engagement.
- Final pricing: confirmed in the written scope after discovery.

Illustrative milestones:

1. Scope and read-only access confirmation.
2. Billing and usage analysis with spend reconciliation.
3. Written report delivery and walkthrough.

## Success Signals

- Teams can identify and prioritize top cost drivers quickly.
- Spend is reconciled and ownership gaps are visible.
- Each recommendation has documented evidence, risks, and trade-offs.
- The client team can decide which recommendations to act on.
