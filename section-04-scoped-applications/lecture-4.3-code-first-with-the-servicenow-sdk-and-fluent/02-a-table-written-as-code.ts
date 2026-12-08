// A table, written as code
// Where: src/fluent/device-loan.now.ts  (names simplified)
// [KEY IDEA] code lines 1-3: Import only the building blocks you need
// [MISTAKE] code lines 5-7: The table name must start with your scope
// [KEY IDEA] code lines 8-12: Each field is a typed column

import {
  Table, StringColumn, DateColumn, BooleanColumn,
} from '@servicenow/sdk/core'

export const x_hdp_loan = Table({
  name: 'x_hdp_loan',
  label: 'Device Loan',
  schema: {
    borrower: StringColumn({ label: 'Borrower', mandatory: true }),
    due_date: DateColumn({ label: 'Due date' }),
    returned: BooleanColumn({ label: 'Returned', default: false }),
  },
})
