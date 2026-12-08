# Lecture 7.3: GlideUser (g_user) and g_scratchpad

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [client-script-onLoad-vip-flag-for-agents.js](client-script-onLoad-vip-flag-for-agents.js) | Show the VIP flag to agents only | Client script: VIP flag for agents > Request > onLoad |
| [business-rule-scratchpad.js](business-rule-scratchpad.js) | Data from the server, at load | Business rule: Scratchpad > Request > display |
| [client-script-onLoad-asset-hint.js](client-script-onLoad-asset-hint.js) | Use the scratchpad on load | Client script: Asset hint > Request > onLoad |

### Show the VIP flag to agents only

- **Key Idea:** Agents and managers, since manager contains agent
- **Mistake:** Hidden is not secure: ACLs come in section 8
- **Tip:** A hint only agents will ever see

### Data from the server, at load

- **Key Idea:** A display rule runs on the server, before the form is sent
- **Best Practice:** Only send what the browser needs
- **Tip:** When: display. Not before, not after

### Use the scratchpad on load

- **Key Idea:** Already here: no server call, no waiting
- **Tip:** Same hint as last lecture, on load
