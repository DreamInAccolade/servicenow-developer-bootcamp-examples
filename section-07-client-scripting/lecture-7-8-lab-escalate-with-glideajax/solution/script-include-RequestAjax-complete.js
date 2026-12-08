// Lecture 7.8: Lab: Escalate with GlideAjax
// Example: the complete script (lecture 7.6 + Ask the server)
// Where: Script Include: RequestAjax
// Scope: Help Desk Plus (x_hdp)
// NOTE: the script from lecture 7.6 with this lecture's new method, closed and ready to paste.
// NOTE: real table names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).

var RequestAjax = Class.create();
RequestAjax.prototype = Object.extendsObject(global.AbstractAjaxProcessor, {
  getOpenCount: function () {
    const userId = this.getParameter('sysparm_user_id');
    const ga = new GlideAggregate('x_hdp_request');
    ga.addQuery('active', true);
    ga.addQuery('opened_by', userId);
    ga.addAggregate('COUNT');
    ga.query();
    const count = ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
    return JSON.stringify({ count: count });
  },
  getEscalationManager: function () {
    const grp = new GlideRecord('sys_user_group');
    if (!grp.get(gs.getProperty('x_hdp.vip.group')) || grp.manager.nil()) {
      return JSON.stringify({});
    }
    return JSON.stringify({
      id: grp.getValue('manager'),
      name: grp.manager.getDisplayValue()
    });
  },
  type: 'RequestAjax'
});
