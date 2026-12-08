// Lecture 7.1: Client scripts
// Example: Stop a bad save
// Where: Client script: VIP needs details > Request > onSubmit
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Mistake] lines 2-2: True/false fields come back as strings
// [Key Idea] lines 3-4: Tell the user what's wrong
// [Key Idea] lines 5-5: return false cancels the save

function onSubmit() {
  var isVip = g_form.getValue('vip') == 'true';
  if (isVip && !g_form.getValue('description')) {
    g_form.addErrorMessage('VIP requests need a description.');
    return false;
  }
}
