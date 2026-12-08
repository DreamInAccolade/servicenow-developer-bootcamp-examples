// A Script Include class
// Where: Script Include: VipAssignment  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 1-2: Class.create() and a prototype: the classic pattern
// [KEY IDEA] code lines 3-5: initialize() runs when you call new
// [TIP] code lines 11-11: type must match the Script Include name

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
