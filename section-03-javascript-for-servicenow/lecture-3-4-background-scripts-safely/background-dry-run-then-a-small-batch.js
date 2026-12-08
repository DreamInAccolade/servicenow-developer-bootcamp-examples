// Lecture 3.4: Background scripts safely
// Example: Dry run, then a small batch
// Where: Scripts - Background | scope: global
// Scope: global
// [Best Practice] lines 1-1: Start with DRY_RUN true: it only logs
// [Best Practice] lines 4-4: A small batch first, then the rest
// [Key Idea] lines 8-9: Only runs when DRY_RUN is false

var DRY_RUN = true;
var gr = new GlideRecord('incident');
gr.addEncodedQuery('active=true^categoryISEMPTY');
gr.setLimit(5);
gr.query();
while (gr.next()) {
  if (DRY_RUN) { gs.info('Would update ' + gr.getValue('number')); continue; }
  gr.setValue('category', 'inquiry');
  gr.update();
}
