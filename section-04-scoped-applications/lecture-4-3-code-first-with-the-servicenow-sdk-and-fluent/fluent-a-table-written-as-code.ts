// Lecture 4.3: Code-first with the ServiceNow SDK and Fluent
// Example: A table, written as code
// Where: src/fluent/device-loan.now.ts
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-3: Import only the building blocks you need
// [Mistake] lines 5-7: The table name must start with your scope
// [Key Idea] lines 8-12: Each field is a typed column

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
