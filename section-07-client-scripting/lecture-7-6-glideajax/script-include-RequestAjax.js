// Lecture 7.6: GlideAjax
// Example: A Glide AJAX enabled Script Include
// Where: Script Include: RequestAjax > Glide AJAX enabled
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// NOTE: excerpt. The slide shows only the start of the script; the *-complete.js file has all of it.
// [Key Idea] lines 1-2: Extend AbstractAjaxProcessor, from global
// [Key Idea] lines 4-4: Parameters start with sysparm_
// [Best Practice] lines 11-11: Return JSON for anything more than one value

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
