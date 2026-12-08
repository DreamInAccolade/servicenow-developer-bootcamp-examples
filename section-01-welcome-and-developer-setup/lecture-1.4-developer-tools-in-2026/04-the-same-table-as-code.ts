// The same table, as code
// Where: src/fluent/request.now.ts
// [STEP 1] code lines 1-1: Everything comes from @servicenow/sdk/core
// [TIP] code lines 3-6: Your real scope prefix will be different
// [WHY CODE] code lines 7-10: Fields are typed columns, checked before you deploy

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
