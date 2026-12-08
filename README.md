# ServiceNow Developer Bootcamp: code examples

Every code example shown in the course, organized by section and lecture.
Each lecture folder has a README explaining where to run each file.

## Before you run anything

- Use your own free Personal Developer Instance, never production.
- Names like `x_hdp_...` are simplified: replace them with your app's real scope.
- Scripts marked scope Help Desk Plus use modern JavaScript (ES12): pick your app's scope in Scripts - Background.
- In each file, the header comments count line numbers from the first line of code.
- Lab solutions (update sets) are added in `labs/` as they are released.

## Contents


### Section 1: Welcome and developer setup

- [Lecture 1.4: Developer tools in 2026](section-01-welcome-and-developer-setup/lecture-1.4-developer-tools-in-2026/) (5 examples)
- [Lecture 1.5: The capstone app](section-01-welcome-and-developer-setup/lecture-1.5-the-capstone-app/) (1 example)

### Section 2: Platform foundations

- [Lecture 2.1: Lists, forms and Next Experience](section-02-platform-foundations/lecture-2.1-lists-forms-and-next-experience/) (4 examples)
- [Lecture 2.2: Tables, fields and the dictionary](section-02-platform-foundations/lecture-2.2-tables-fields-and-the-dictionary/) (3 examples)
- [Lecture 2.3: Extension, references and the schema map](section-02-platform-foundations/lecture-2.3-extension-references-and-the-schema-map/) (4 examples)
- [Lecture 2.4: Users, groups and roles](section-02-platform-foundations/lecture-2.4-users-groups-and-roles/) (3 examples)
- [Lecture 2.5: Update sets](section-02-platform-foundations/lecture-2.5-update-sets/) (1 example)
- [Lecture 2.6: Lab: build the data model](section-02-platform-foundations/lecture-2.6-lab-build-the-data-model/) (4 examples)

### Section 3: JavaScript for ServiceNow

- [Lecture 3.1: Where scripts run](section-03-javascript-for-servicenow/lecture-3.1-where-scripts-run/) (1 example)
- [Lecture 3.2: Variables, conditions and loops](section-03-javascript-for-servicenow/lecture-3.2-variables-conditions-and-loops/) (4 examples)
- [Lecture 3.3: Functions, objects, arrays and JSON](section-03-javascript-for-servicenow/lecture-3.3-functions-objects-arrays-and-json/) (4 examples)
- [Lecture 3.4: Background scripts safely](section-03-javascript-for-servicenow/lecture-3.4-background-scripts-safely/) (2 examples)
- [Lecture 3.5: Modern JavaScript in scoped apps](section-03-javascript-for-servicenow/lecture-3.5-modern-javascript-in-scoped-apps/) (1 example)
- [Lecture 3.6: Lab: your first useful script](section-03-javascript-for-servicenow/lecture-3.6-lab-your-first-useful-script/) (3 examples)

### Section 4: Scoped applications

- [Lecture 4.1: Global vs scoped](section-04-scoped-applications/lecture-4.1-global-vs-scoped/) (1 example)
- [Lecture 4.2: Your app in ServiceNow Studio](section-04-scoped-applications/lecture-4.2-your-app-in-servicenow-studio/) (2 examples)
- [Lecture 4.3: Code-first with the ServiceNow SDK and Fluent](section-04-scoped-applications/lecture-4.3-code-first-with-the-servicenow-sdk-and-fluent/) (2 examples)
- [Lecture 4.4: Application menus and modules](section-04-scoped-applications/lecture-4.4-application-menus-and-modules/) (1 example)
- [Lecture 4.5: Cross-scope access and properties](section-04-scoped-applications/lecture-4.5-cross-scope-access-and-properties/) (2 examples)
- [Lecture 4.6: Lab: scaffold Help Desk Plus](section-04-scoped-applications/lecture-4.6-lab-scaffold-help-desk-plus/) (1 example)

### Section 5: Server scripting I: business rules and GlideRecord

- [Lecture 5.1: Business rules](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5.1-business-rules/) (1 example)
- [Lecture 5.2: current, previous and recursion](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5.2-current-previous-and-recursion/) (2 examples)
- [Lecture 5.3: GlideRecord CRUD](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5.3-gliderecord-crud/) (4 examples)
- [Lecture 5.4: Encoded queries and dot-walking](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5.4-encoded-queries-and-dot-walking/) (3 examples)
- [Lecture 5.5: GlideAggregate](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5.5-glideaggregate/) (2 examples)
- [Lecture 5.6: GlideRecordSecure and performance](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5.6-gliderecordsecure-and-performance/) (2 examples)
- [Lecture 5.7: Lab: auto-assign VIP requests](section-05-server-scripting-i-business-rules-and-gliderecord/lecture-5.7-lab-auto-assign-vip-requests/) (2 examples)

### Section 6: Server scripting II

- [Lecture 6.1: GlideSystem (gs)](section-06-server-scripting-ii/lecture-6.1-glidesystem-gs/) (3 examples)
- [Lecture 6.2: GlideDateTime and GlideDuration](section-06-server-scripting-ii/lecture-6.2-glidedatetime-and-glideduration/) (3 examples)
- [Lecture 6.3: GlideElement](section-06-server-scripting-ii/lecture-6.3-glideelement/) (2 examples)
- [Lecture 6.4: Script Includes](section-06-server-scripting-ii/lecture-6.4-script-includes/) (2 examples)
- [Lecture 6.5: Events](section-06-server-scripting-ii/lecture-6.5-events/) (2 examples)
- [Lecture 6.6: Scheduled jobs](section-06-server-scripting-ii/lecture-6.6-scheduled-jobs/) (1 example)
- [Lecture 6.7: Lab: SLA reminder engine](section-06-server-scripting-ii/lecture-6.7-lab-sla-reminder-engine/) (3 examples)

### Section 7: Client scripting

- [Lecture 7.1: Client scripts](section-07-client-scripting/lecture-7.1-client-scripts/) (2 examples)
- [Lecture 7.2: GlideForm (g_form) in depth](section-07-client-scripting/lecture-7.2-glideform-g-form-in-depth/) (2 examples)
- [Lecture 7.3: GlideUser (g_user) and g_scratchpad](section-07-client-scripting/lecture-7.3-glideuser-g-user-and-g-scratchpad/) (3 examples)
- [Lecture 7.4: UI policies vs client scripts](section-07-client-scripting/lecture-7.4-ui-policies-vs-client-scripts/) (1 example)
- [Lecture 7.5: UI Actions](section-07-client-scripting/lecture-7.5-ui-actions/) (2 examples)
- [Lecture 7.6: GlideAjax](section-07-client-scripting/lecture-7.6-glideajax/) (2 examples)
- [Lecture 7.7: Catalog client scripts](section-07-client-scripting/lecture-7.7-catalog-client-scripts/) (1 example)
- [Lecture 7.8: Lab: Escalate with GlideAjax](section-07-client-scripting/lecture-7.8-lab-escalate-with-glideajax/) (3 examples)

### Section 8: Security for developers

- [Lecture 8.3: ACL scripting](section-08-security-for-developers/lecture-8.3-acl-scripting/) (2 examples)

### Section 9: Flow Designer for developers

- [Lecture 9.3: Custom actions with script steps](section-09-flow-designer-for-developers/lecture-9.3-custom-actions-with-script-steps/) (2 examples)

### Section 10: Integrations

- [Lecture 10.2: Table API and REST API Explorer](section-10-integrations/lecture-10.2-table-api-and-rest-api-explorer/) (1 example)
- [Lecture 10.3: Outbound REST Messages](section-10-integrations/lecture-10.3-outbound-rest-messages/) (1 example)
- [Lecture 10.4: Scripted REST APIs](section-10-integrations/lecture-10.4-scripted-rest-apis/) (2 examples)
- [Lecture 10.5: Authentication: OAuth first](section-10-integrations/lecture-10.5-authentication-oauth-first/) (1 example)
- [Lecture 10.6: Import sets and transform scripts](section-10-integrations/lecture-10.6-import-sets-and-transform-scripts/) (1 example)
- [Lecture 10.7: Lab: two-way integration](section-10-integrations/lecture-10.7-lab-two-way-integration/) (2 examples)
