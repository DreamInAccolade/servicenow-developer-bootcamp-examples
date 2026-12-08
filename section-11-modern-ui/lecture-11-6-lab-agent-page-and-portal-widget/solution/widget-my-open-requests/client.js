// Lecture 11.6: Lab: agent page and portal widget
// Where: Widget 'My open requests' > Client controller
// Scope: Help Desk Plus (x_hdp). Service Portal widgets are ES5 (AngularJS 1.x on the client).
// Lab solution: $filter is injected and c.submit is new; recordWatch is from lecture 11.5.
// [Key Idea] Date to yyyy-MM-dd, then c.server.get: a promise
// [Best Practice] Show the number, refresh the list, clear the form
// [Mistake] Always tell the user when it fails

api.controller = function ($scope, spUtil, $filter) {
  var c = this;
  spUtil.recordWatch($scope, 'x_hdp_request', 'active=true', function () {
    c.server.update();
  });
  c.submit = function () {
    var day = $filter('date')(c.neededBy, 'yyyy-MM-dd'); // <input type=date>
    c.server.get({ action: 'create', summary: c.summary, item: c.item,
      needed_by: day }).then(function (r) {
      if (r.data.created) {
        spUtil.addInfoMessage('Request ' + r.data.created + ' created');
        c.data.requests = r.data.requests;
        c.summary = c.neededBy = null;
      } else spUtil.addErrorMessage('Could not create the request');
    });
  };
};
