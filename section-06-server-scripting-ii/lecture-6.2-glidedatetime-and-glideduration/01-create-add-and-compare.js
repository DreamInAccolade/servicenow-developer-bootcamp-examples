// Create, add and compare
// Where: Scripts - Background  >  scope: Help Desk Plus
// [KEY IDEA] code lines 1-3: new GlideDateTime() is now; then add to it
// [KEY IDEA] code lines 5-6: Internal UTC value vs the user's local display
// [TIP] code lines 7-7: Compare with before(), after() or compareTo()

const now = new GlideDateTime();
const due = new GlideDateTime();
due.addDaysUTC(3);

gs.info(`Now (UTC): ${now.getValue()}`);
gs.info(`Due (local): ${due.getDisplayValue()}`);
gs.info(`Is due after now? ${due.after(now)}`);
