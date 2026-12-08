// Stop a bad save
// Where: Client script: VIP needs details  >  Request  >  onSubmit  (names simplified)
// [MISTAKE] code lines 2-2: True/false fields come back as strings
// [KEY IDEA] code lines 3-4: Tell the user what's wrong
// [KEY IDEA] code lines 5-5: return false cancels the save

function onSubmit() {
  var isVip = g_form.getValue('vip') == 'true';
  if (isVip && !g_form.getValue('description')) {
    g_form.addErrorMessage('VIP requests need a description.');
    return false;
  }
}
