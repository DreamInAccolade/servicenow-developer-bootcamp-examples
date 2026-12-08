// Call it from the form
// Where: Client script: Open count  >  Request  >  onChange: Opened by  (names simplified)
// [KEY IDEA] code lines 4-4: The API name, with the scope
// [KEY IDEA] code lines 5-6: sysparm_name picks the method
// [BEST PRACTICE] code lines 7-10: getXMLAnswer: the callback gets the string

function onChange(control, oldValue, newValue, isLoading) {
  g_form.hideFieldMsg('opened_by', true);
  if (!newValue) return;
  var ga = new GlideAjax('x_hdp.RequestAjax');
  ga.addParam('sysparm_name', 'getOpenCount');
  ga.addParam('sysparm_user_id', newValue);
  ga.getXMLAnswer(function (answer) {
    var count = JSON.parse(answer).count;
    var full = count >= Number(g_scratchpad.maxOpen);
    g_form.showFieldMsg('opened_by', 'Open: ' + count, full ? 'error' : 'info');
  });
}
