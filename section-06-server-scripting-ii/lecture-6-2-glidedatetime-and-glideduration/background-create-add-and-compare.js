// Lecture 6.2: GlideDateTime and GlideDuration
// Example: Create, add and compare
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// [Key Idea] lines 1-3: new GlideDateTime() is now; then add to it
// [Key Idea] lines 5-6: Internal UTC value vs the user's local display
// [Tip] lines 7-7: Compare with before(), after() or compareTo()

const now = new GlideDateTime();
const due = new GlideDateTime();
due.addDaysUTC(3);

gs.info(`Now (UTC): ${now.getValue()}`);
gs.info(`Due (local): ${due.getDisplayValue()}`);
gs.info(`Is due after now? ${due.after(now)}`);
