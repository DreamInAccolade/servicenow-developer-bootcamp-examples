// GlideDuration
// Where: Business rule  >  Request  >  before update  (names simplified)
// [KEY IDEA] code lines 1-3: subtract(start, end) returns a GlideDuration
// [TIP] code lines 5-5: Display value reads like 2 Days 4 Hours
// [KEY IDEA] code lines 6-7: For math, use milliseconds from the date-times

const opened = new GlideDateTime(current.getValue('opened_at'));
const now = new GlideDateTime();
const age = GlideDateTime.subtract(opened, now);

gs.info(`Open for: ${age.getDisplayValue()}`);
const ms = now.getNumericValue() - opened.getNumericValue();
gs.info(`Open for (hours): ${Math.floor(ms / 3600000)}`);
