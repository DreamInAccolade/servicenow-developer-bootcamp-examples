// Lecture 6.7: Lab: SLA reminder engine
// Example: The time window
// Where: Script Include: SlaReminder > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// NOTE: excerpt. The slide shows only the start of the script; the *-complete.js file has all of it.
// [Key Idea] lines 1-4: The Script Include pattern, type up front
// [Key Idea] lines 6-9: A one hour window, starting one hour ahead
// [Best Practice] lines 10-10: A small helper does the query

var SlaReminder = Class.create();
SlaReminder.prototype = {
  type: 'SlaReminder',
  initialize: function () {},
  remindDueSoon: function () {
    const from = new GlideDateTime();
    from.addSeconds(60 * 60);        // in 1 hour
    const to = new GlideDateTime();
    to.addSeconds(2 * 60 * 60);      // in 2 hours
    return this._fire(from, to);
  },
