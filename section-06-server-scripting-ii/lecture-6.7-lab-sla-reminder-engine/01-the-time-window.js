// The time window
// Where: Script Include: SlaReminder  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 1-4: The Script Include pattern, type up front
// [KEY IDEA] code lines 6-9: A one hour window, starting one hour ahead
// [BEST PRACTICE] code lines 10-10: A small helper does the query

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
