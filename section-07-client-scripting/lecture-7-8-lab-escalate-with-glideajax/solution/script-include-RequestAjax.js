// Lecture 7.8: Lab: Escalate with GlideAjax
// Example: Ask the server
// Where: Script Include: RequestAjax (new method)
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// NOTE: excerpt. One method of the prototype; the *-complete.js file has it in place.
// [Key Idea] lines 2-3: Group from the property, and it needs a manager
// [Tip] lines 4-4: An empty object means: no one to escalate to
// [Best Practice] lines 6-9: sys_id and name, as JSON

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
