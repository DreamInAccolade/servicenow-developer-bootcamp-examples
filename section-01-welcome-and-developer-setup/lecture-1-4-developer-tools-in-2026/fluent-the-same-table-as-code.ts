// Lecture 1.4: Developer tools in 2026
// Example: The same table, as code
// Where: src/fluent/request.now.ts
// Scope: global is fine (these run on platform tables)
// [Step 1] lines 1-1: Everything comes from @servicenow/sdk/core
// [Tip] lines 3-6: Your real scope prefix will be different
// [Why Code] lines 7-10: Fields are typed columns, checked before you deploy

import { Table, StringColumn, DateColumn } from '@servicenow/sdk/core'

export const x_hdp_request = Table({
  name: 'x_hdp_request',
  label: 'Equipment Request',
  extends: 'task',
  schema: {
    needed_by: DateColumn({ label: 'Needed by', mandatory: true }),
    justification: StringColumn({ label: 'Justification', maxLength: 500 }),
  },
})
