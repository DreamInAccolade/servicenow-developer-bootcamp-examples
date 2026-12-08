// Lecture 11.6: Lab: agent page and portal widget
// Where: Widget 'My open requests' > Client controller
// Scope: Help Desk Plus (x_hdp). Service Portal widgets are ES5 (AngularJS 1.x on the client).

api.controller = function ($scope, spUtil) {
  var c = this;
  spUtil.recordWatch($scope, 'x_hdp_request', 'active=true', function () {
    c.server.update();
  });
  // TODO: c.submit = format c.neededBy as yyyy-MM-dd ($filter('date')), call c.server.get({...}),
  //       then show a message with spUtil and refresh c.data.requests
};
