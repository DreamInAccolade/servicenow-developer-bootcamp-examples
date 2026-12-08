# Lecture 7.3: GlideUser (g_user) and g_scratchpad

Code examples shown in this lecture.

## [Show the VIP flag to agents only](01-show-the-vip-flag-to-agents-only.js)

- Where to run: Client script: VIP flag for agents  >  Request  >  onLoad  (names simplified)
- **Key Idea:** Agents and managers, since manager contains agent
- **Mistake:** Hidden is not secure: ACLs come in section 8
- **Tip:** A hint only agents will ever see

## [Data from the server, at load](02-data-from-the-server-at-load.js)

- Where to run: Business rule: Scratchpad  >  Request  >  display  (names simplified)
- **Key Idea:** A display rule runs on the server, before the form is sent
- **Best Practice:** Only send what the browser needs
- **Tip:** When: display. Not before, not after

## [Use the scratchpad on load](03-use-the-scratchpad-on-load.js)

- Where to run: Client script: Asset hint  >  Request  >  onLoad  (names simplified)
- **Key Idea:** Already here: no server call, no waiting
- **Tip:** Same hint as last lecture, on load

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
