// Talk to the user
// Where: Business rule  >  Request  >  before insert  (names simplified)
// [KEY IDEA] code lines 7-7: A blue message at the top of the form
// [KEY IDEA] code lines 1-4: Error message, stop the save, and return
// [TIP] code lines 3-3: setAbortAction only works in before rules

if (!current.getValue('needed_by')) {
  gs.addErrorMessage('Please set a Needed by date.');
  current.setAbortAction(true);
  return;
}

gs.addInfoMessage('Request saved. We will be in touch soon.');
