// Lecture 6.4: Script Includes
// Example: A Script Include class
// Where: Script Include: VipAssignment > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-2: Class.create() and a prototype: the classic pattern
// [Key Idea] lines 3-5: initialize() runs when you call new
// [Tip] lines 11-11: type must match the Script Include name

var VipAssignment = Class.create();
VipAssignment.prototype = {
  initialize: function () {
    this.groupId = gs.getProperty('x_hdp.vip.group');
  },

  pickAgent: function () {
    // the load-balancing logic from our lab goes here
  },

  type: 'VipAssignment'
};
