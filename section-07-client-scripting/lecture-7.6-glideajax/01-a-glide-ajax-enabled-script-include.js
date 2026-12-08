// A Glide AJAX enabled Script Include
// Where: Script Include: RequestAjax  >  Glide AJAX enabled  (names simplified)
// [KEY IDEA] code lines 1-2: Extend AbstractAjaxProcessor, from global
// [KEY IDEA] code lines 4-4: Parameters start with sysparm_
// [BEST PRACTICE] code lines 11-11: Return JSON for anything more than one value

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
