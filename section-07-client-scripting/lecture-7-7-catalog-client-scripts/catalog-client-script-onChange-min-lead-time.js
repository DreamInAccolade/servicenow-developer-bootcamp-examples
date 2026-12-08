// Lecture 7.7: Catalog client scripts
// Example: Validate a requested date
// Where: Catalog client script: Min lead time > Item: New laptop > onChange: needed_by
// Scope: Help Desk Plus (x_hdp)
// [Key Idea] lines 4-4: Parse the date in the user's own format
// [Key Idea] lines 5-7: Midnight, two days from today
// [Best Practice] lines 8-11: Clear it and explain why

function onChange(control, oldValue, newValue, isLoading) {
  g_form.hideFieldMsg('needed_by', true);
  if (isLoading || !newValue) return;
  var picked = new Date(getDateFromFormat(newValue, g_user_date_format));
  var min = new Date();
  min.setHours(0, 0, 0, 0);
  min.setDate(min.getDate() + 2);
  if (picked < min) {
    g_form.clearValue('needed_by');
    g_form.showFieldMsg('needed_by', 'Please allow at least 2 days.', 'error');
  }
}
