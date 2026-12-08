// Ask the server
// Where: Script Include: RequestAjax  (new method)  (names simplified)
// [KEY IDEA] code lines 2-3: Group from the property, and it needs a manager
// [TIP] code lines 4-4: An empty object means: no one to escalate to
// [BEST PRACTICE] code lines 6-9: sys_id and name, as JSON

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
