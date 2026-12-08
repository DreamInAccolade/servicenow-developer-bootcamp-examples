// Lecture 11.5: Build a widget
// Where: Widget 'My open requests' > Client controller
// Scope: Help Desk Plus (x_hdp). Service Portal widgets are ES5 (AngularJS 1.x on the client).
// [Key Idea] lines 1-2: c is the controller: the template sees c.data as data
// [Key Idea] lines 3-3: recordWatch: listen to changes on the table
// [Tip] lines 4-4: Re-run the server script, refresh the list

api.controller = function ($scope, spUtil) {
  var c = this;
  spUtil.recordWatch($scope, 'x_hdp_request', 'active=true', function () {
    c.server.update();
  });
};
