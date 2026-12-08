// Lecture 8.3: ACL scripting
// Example: Requesters edit their own, while Open
// Where: ACL: x_hdp_request > write > Requires role: x_hdp.user
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-2: Only the person who opened it
// [Key Idea] lines 3-3: And only while it's still Open
// [Best Practice] lines 1-5: A small function keeps the logic readable

answer = (function () {
  const isMine = current.getValue('opened_by') == gs.getUserID();
  const isOpen = current.getValue('state') == '1';
  return isMine && isOpen;
})();
