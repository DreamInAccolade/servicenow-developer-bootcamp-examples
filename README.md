# ServiceNow Developer Bootcamp: code and labs

All the code shown in the course, organized by section and lecture, plus a starter and a solution for every lab.

## How to use this repo

- Each section folder has a README with a table of its lectures and files.
- Each file starts with a header: the lecture, where it goes in ServiceNow (record type, table, when), the scope, and the key lines explained in the video.
- Labs: try `starter/` first (stubs with TODOs), then compare with `solution/`.
- Copy code into your instance by hand: reading it as you type is part of learning it.

## Prerequisites

- A free ServiceNow Personal Developer Instance (PDI) on the **Brazil** release, from the ServiceNow Developer site. Never use a company or production instance for these exercises.
- The **Help Desk Plus** scoped application (scope prefix `x_hdp`), built during the course.
- Server scripts in the Help Desk Plus scope use modern JavaScript (ES12): in Scripts - Background, pick the app's scope.
- Client scripts (and global scripts) stay in classic ES5: `var`, `function`, no arrow functions.
- Slides sometimes shorten names. Real table names: `x_hdp_request` (Request) and `x_hdp_asset` (Asset).

## Resources

- [resources/assets.csv](resources/assets.csv): 200 sample assets for the import lectures (10.6, 10.7), with a few messy rows on purpose. Regenerate it with `python resources/make_assets_csv.py assets.csv`.

## Contents

### Section 1: Welcome and developer setup ([folder](section-01-welcome-and-developer-setup/))

- Lecture 1.1: Meet your instructor (no code)
- Lecture 1.2: ServiceNow for Developers (no code)
- Lecture 1.3: Get your free Personal Developer Instance (no code)
- [Lecture 1.4: Developer tools in 2026](section-01-welcome-and-developer-setup/lecture-1-4-developer-tools-in-2026/)
- [Lecture 1.5: The capstone app](section-01-welcome-and-developer-setup/lecture-1-5-the-capstone-app/)

### Section 2: Platform foundations ([folder](section-02-platform-foundations/))

- [Lecture 2.1: Lists, forms and Next Experience](section-02-platform-foundations/lecture-2-1-lists-forms-and-next-experience/)
- Lecture 2.1b: Quick start: create the Help Desk Plus app (no code)
- [Lecture 2.2: Tables, fields and the dictionary](section-02-platform-foundations/lecture-2-2-tables-fields-and-the-dictionary/)
- [Lecture 2.3: Extension, references and the schema map](section-02-platform-foundations/lecture-2-3-extension-references-and-the-schema-map/)
- [Lecture 2.4: Users, groups and roles](section-02-platform-foundations/lecture-2-4-users-groups-and-roles/)
- [Lecture 2.5: Update sets](section-02-platform-foundations/lecture-2-5-update-sets/)
- [Lecture 2.6: Lab: build the data model](section-02-platform-foundations/lecture-2-6-lab-build-the-data-model/) · **lab**

### Section 3: JavaScript for ServiceNow ([folder](section-03-javascript-for-servicenow/))

- [Lecture 3.1: Where scripts run](section-03-javascript-for-servicenow/lecture-3-1-where-scripts-run/)
- [Lecture 3.2: Variables, conditions and loops](section-03-javascript-for-servicenow/lecture-3-2-variables-conditions-and-loops/)
- [Lecture 3.3: Functions, objects, arrays and JSON](section-03-javascript-for-servicenow/lecture-3-3-functions-objects-arrays-and-json/)
- [Lecture 3.4: Background scripts safely](section-03-javascript-for-servicenow/lecture-3-4-background-scripts-safely/)
- [Lecture 3.5: Modern JavaScript in scoped apps](section-03-javascript-for-servicenow/lecture-3-5-modern-javascript-in-scoped-apps/)
- [Lecture 3.6: Lab: your first useful script](section-03-javascript-for-servicenow/lecture-3-6-lab-your-first-useful-script/) · **lab**

### Section 4: Scoped applications ([folder](section-04-scoped-applications/))

- [Lecture 4.1: Global vs scoped](section-04-scoped-applications/lecture-4-1-global-vs-scoped/)
- [Lecture 4.2: Your app in ServiceNow Studio](section-04-scoped-applications/lecture-4-2-your-app-in-servicenow-studio/)
- [Lecture 4.3: Code-first with the ServiceNow SDK and Fluent](section-04-scoped-applications/lecture-4-3-code-first-with-the-servicenow-sdk-and-fluent/)
- [Lecture 4.4: Application menus and modules](section-04-scoped-applications/lecture-4-4-application-menus-and-modules/)
- [Lecture 4.5: Cross-scope access and properties](section-04-scoped-applications/lecture-4-5-cross-scope-access-and-properties/)
- [Lecture 4.6: Lab: scaffold Help Desk Plus](section-04-scoped-applications/lecture-4-6-lab-scaffold-help-desk-plus/) · **lab**

### Section 5: Server scripting I: business rules and GlideRecord ([folder](section-05-server-scripting-i-business-rules-and-gliderecord/))

- [Lecture 5.1: Business rules](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5-1-business-rules/)
- [Lecture 5.2: current, previous and recursion](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5-2-current-previous-and-recursion/)
- [Lecture 5.3: GlideRecord CRUD](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5-3-gliderecord-crud/)
- [Lecture 5.4: Encoded queries and dot-walking](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5-4-encoded-queries-and-dot-walking/)
- [Lecture 5.5: GlideAggregate](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5-5-glideaggregate/)
- [Lecture 5.6: GlideRecordSecure and performance](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5-6-gliderecordsecure-and-performance/)
- [Lecture 5.7: Lab: auto-assign VIP requests](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5-7-lab-auto-assign-vip-requests/) · **lab**

### Section 6: Server scripting II ([folder](section-06-server-scripting-ii/))

- [Lecture 6.1: GlideSystem (gs)](section-06-server-scripting-ii/lecture-6-1-glidesystem-gs/)
- [Lecture 6.2: GlideDateTime and GlideDuration](section-06-server-scripting-ii/lecture-6-2-glidedatetime-and-glideduration/)
- [Lecture 6.3: GlideElement](section-06-server-scripting-ii/lecture-6-3-glideelement/)
- [Lecture 6.4: Script Includes](section-06-server-scripting-ii/lecture-6-4-script-includes/)
- [Lecture 6.5: Events](section-06-server-scripting-ii/lecture-6-5-events/)
- [Lecture 6.6: Scheduled jobs](section-06-server-scripting-ii/lecture-6-6-scheduled-jobs/)
- [Lecture 6.7: Lab: SLA reminder engine](section-06-server-scripting-ii/lecture-6-7-lab-sla-reminder-engine/) · **lab**

### Section 7: Client scripting ([folder](section-07-client-scripting/))

- [Lecture 7.1: Client scripts](section-07-client-scripting/lecture-7-1-client-scripts/)
- [Lecture 7.2: GlideForm (g_form) in depth](section-07-client-scripting/lecture-7-2-glideform-g-form-in-depth/)
- [Lecture 7.3: GlideUser (g_user) and g_scratchpad](section-07-client-scripting/lecture-7-3-glideuser-g-user-and-g-scratchpad/)
- [Lecture 7.4: UI policies vs client scripts](section-07-client-scripting/lecture-7-4-ui-policies-vs-client-scripts/)
- [Lecture 7.5: UI Actions](section-07-client-scripting/lecture-7-5-ui-actions/)
- [Lecture 7.6: GlideAjax](section-07-client-scripting/lecture-7-6-glideajax/)
- [Lecture 7.7: Catalog client scripts](section-07-client-scripting/lecture-7-7-catalog-client-scripts/)
- [Lecture 7.8: Lab: Escalate with GlideAjax](section-07-client-scripting/lecture-7-8-lab-escalate-with-glideajax/) · **lab**

### Section 8: Security for developers ([folder](section-08-security-for-developers/))

- Lecture 8.1: Roles and the scoped security model (no code)
- Lecture 8.2: ACLs: evaluation order (no code)
- [Lecture 8.3: ACL scripting](section-08-security-for-developers/lecture-8-3-acl-scripting/)
- Lecture 8.4: Deny-unless and query ACLs (no code)
- [Lecture 8.5: Lab: secure the app and debug access](section-08-security-for-developers/lecture-8-5-lab-secure-the-app-and-debug-access/) · **lab**

### Section 9: Flow Designer for developers ([folder](section-09-flow-designer-for-developers/))

- Lecture 9.1: Flows, subflows and when to code (no code)
- Lecture 9.2: Triggers, data pills and flow logic (no code)
- [Lecture 9.3: Custom actions with script steps](section-09-flow-designer-for-developers/lecture-9-3-custom-actions-with-script-steps/)
- Lecture 9.4: Approvals, errors and AI troubleshooting (no code)
- Lecture 9.5: Integration Hub spokes (no code)
- [Lecture 9.6: Lab: fulfilment flow with a custom action](section-09-flow-designer-for-developers/lecture-9-6-lab-fulfilment-flow-with-a-custom-action/) · **lab**

### Section 10: Integrations ([folder](section-10-integrations/))

- Lecture 10.1: Integration patterns (no code)
- [Lecture 10.2: Table API and REST API Explorer](section-10-integrations/lecture-10-2-table-api-and-rest-api-explorer/)
- [Lecture 10.3: Outbound REST Messages](section-10-integrations/lecture-10-3-outbound-rest-messages/)
- [Lecture 10.4: Scripted REST APIs](section-10-integrations/lecture-10-4-scripted-rest-apis/)
- [Lecture 10.5: Authentication: OAuth first](section-10-integrations/lecture-10-5-authentication-oauth-first/)
- [Lecture 10.6: Import sets and transform scripts](section-10-integrations/lecture-10-6-import-sets-and-transform-scripts/)
- [Lecture 10.7: Lab: two-way integration](section-10-integrations/lecture-10-7-lab-two-way-integration/) · **lab**

### Section 11: Modern UI ([folder](section-11-modern-ui/))

- Lecture 11.1: Next Experience and UI Builder concepts (no code)
- Lecture 11.2: Build a workspace page (no code)
- [Lecture 11.3: Data resources, client scripts and UI interactions](section-11-modern-ui/lecture-11-3-data-resources-client-scripts-and-ui-interactions/)
- Lecture 11.4: Service Portal architecture (no code)
- [Lecture 11.5: Build a widget](section-11-modern-ui/lecture-11-5-build-a-widget/)
- [Lecture 11.6: Lab: agent page and portal widget](section-11-modern-ui/lecture-11-6-lab-agent-page-and-portal-widget/) · **lab**

### Section 12: Testing, debugging and performance ([folder](section-12-testing-debugging-and-performance/))

- [Lecture 12.1: Automated Test Framework: first test](section-12-testing-debugging-and-performance/lecture-12-1-automated-test-framework-first-test/)
- Lecture 12.2: ATF for forms, APIs and code coverage (no code)
- [Lecture 12.3: Debugging, with and without AI](section-12-testing-debugging-and-performance/lecture-12-3-debugging-with-and-without-ai/)
- [Lecture 12.4: Performance](section-12-testing-debugging-and-performance/lecture-12-4-performance/)
- [Lecture 12.5: Best practices and Instance Scan](section-12-testing-debugging-and-performance/lecture-12-5-best-practices-and-instance-scan/)
- [Lecture 12.6: Lab: test suite for the app](section-12-testing-debugging-and-performance/lecture-12-6-lab-test-suite-for-the-app/) · **lab**

### Section 13: Source control and deployment ([folder](section-13-source-control-and-deployment/))

- Lecture 13.1: Deployment options (no code)
- [Lecture 13.2: Git source control](section-13-source-control-and-deployment/lecture-13-2-git-source-control/)
- Lecture 13.3: Branching, teamwork and developer sandboxes (no code)
- Lecture 13.4: Publishing and installing apps (no code)
- [Lecture 13.5: Lab: push the app to GitHub](section-13-source-control-and-deployment/lecture-13-5-lab-push-the-app-to-github/) · **lab**

### Section 14: Capstone ([folder](section-14-capstone/))

- Lecture 14.1: Requirements and design (no code)
- Lecture 14.2: Data model and security (no code)
- [Lecture 14.3: Server logic and flows](section-14-capstone/lecture-14-3-server-logic-and-flows/)
- Lecture 14.4: Integration and API (no code)
- Lecture 14.5: Agent workspace and portal (no code)
- Lecture 14.6: Tests, release and portfolio demo (no code)

### Section 15: AI, CAD and career ([folder](section-15-ai-cad-and-career/))

- [Lecture 15.1: Build Agent: building from prompts](section-15-ai-cad-and-career/lecture-15-1-build-agent-building-from-prompts/)
- [Lecture 15.2: AI Agent Studio: your first AI agent](section-15-ai-cad-and-career/lecture-15-2-ai-agent-studio-your-first-ai-agent/)
- [Lecture 15.3: Reviewing AI-generated work safely](section-15-ai-cad-and-career/lecture-15-3-reviewing-ai-generated-work-safely/)
- Lecture 15.4: The CAD exam (no code)
- Lecture 15.6: Developer portfolio and interviews (no code)
- Lecture 15.7: Next steps (no code)

## Licence

The code in this repository is released under the MIT licence (see [LICENSE](LICENSE)). Course videos and slides are not included and are not licensed for reuse.
