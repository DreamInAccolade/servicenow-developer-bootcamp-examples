// Lecture 7.6: GlideAjax
// Example: the complete script (A Glide AJAX enabled Script Include)
// Where: Script Include: RequestAjax > Glide AJAX enabled
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shows the start of the script; this file adds the closing type line.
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
  type: 'RequestAjax'
});
