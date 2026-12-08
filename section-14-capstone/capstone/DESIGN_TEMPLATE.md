# Help Desk Plus: one-page design

Copy this file into your own repo and fill each part before you build. The examples are the course's Help Desk Plus app (lecture 14.1).

## 1. Stories

Who needs what, and why. Each story gets acceptance criteria you can test.

| As a... | I want... | So that... | Acceptance criteria |
|---|---|---|---|
| | | | |

- _Example:_ **Requester**: Raise a request, see its status
- _Example:_ **Agent**: See my queue, work it fast
- _Example:_ **Manager**: VIPs handled, nothing stale
- _Example:_ **Monitoring tool**: Open requests by API

## 2. Model

| Table | Extends | Key fields | Notes |
|---|---|---|---|
| | | | |

- _Example:_ **x_hdp_request**: Extends task: number, state, SLAs
- _Example:_ **x_hdp_asset**: Serial, model, type, owner, warranty
- _Example:_ **Reference**: Request to asset
- _Example:_ **Properties**: Max open, VIP group, schedule

## 3. Logic

| Piece | Type (rule, flow, Script Include, API, UI) | Trigger | Story |
|---|---|---|---|
| | | | |

- _Example:_ **Business rules**: Guards and quick changes on save
- _Example:_ **Script Includes**: Reusable logic, tested once
- _Example:_ **Events and jobs**: Notifications, reminders, nightly work
- _Example:_ **Flows**: Approvals and fulfilment, visible

## 4. Security

Roles before code. Every table gets read, write, create and delete ACLs.

| Role | Contains | Can do |
|---|---|---|
| | | |

- _Example:_ **x_hdp.user**: Requesters: their own requests
- _Example:_ **x_hdp.agent**: Contains user: work the queue
- _Example:_ **x_hdp.manager**: Contains agent: settings, reports, escalations
- _Example:_ **x_hdp.integration**: The API only

## 5. Tests

| Story | ATF test | Run as |
|---|---|---|
| | | |

- _Example:_ **VIP auto-assign**: a VIP request goes to the VIP group (run as Beth, a requester)
- _Example:_ **Security**: a requester cannot read someone else's request
