# Lecture 7.8: Lab: Escalate with GlideAjax

_A button that asks the server first, then escalates_

## Your mission: What you'll build

- **Script Include**: RequestAjax.getEscalationManager()
- **UI Action**: Escalate, client and server
- **Confirm**: Escalate to this manager?
- **Server**: Priority 1, VIP group, work note

## Hints: Before you start

- The VIP group comes from x_hdp.vip.group
- Groups have a manager field
- setValue with a display value saves a trip
- Pause now, and come back when done

## How to use this folder

1. Try it yourself first: `starter/` has a stub for each script, with TODOs.
2. Then compare with `solution/` (full code and the steps from the solution video).

## Files

| Starter | Solution | Where it goes |
|---|---|---|
| [starter/script-include-RequestAjax.js](starter/script-include-RequestAjax.js) | [solution/script-include-RequestAjax.js](solution/script-include-RequestAjax.js) | Script Include: RequestAjax (new method) |
| [starter/script-include-RequestAjax-complete.js](starter/script-include-RequestAjax-complete.js) | [solution/script-include-RequestAjax-complete.js](solution/script-include-RequestAjax-complete.js) | Script Include: RequestAjax |
| [starter/ui-action-escalate.js](starter/ui-action-escalate.js) | [solution/ui-action-escalate.js](solution/ui-action-escalate.js) | UI Action: Escalate > Client: true > Onclick: escalate() |
| [starter/ui-action-escalate-part-2.js](starter/ui-action-escalate-part-2.js) | [solution/ui-action-escalate-part-2.js](solution/ui-action-escalate-part-2.js) | UI Action: Escalate (same script, server part) |
