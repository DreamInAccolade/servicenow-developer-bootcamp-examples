// Requesters edit their own, while Open
// Where: ACL: x_hdp_request  >  write  >  Requires role: x_hdp.user  (names simplified)
// [KEY IDEA] code lines 2-2: Only the person who opened it
// [KEY IDEA] code lines 3-3: And only while it's still Open
// [BEST PRACTICE] code lines 1-5: A small function keeps the logic readable

answer = (function () {
  const isMine = current.getValue('opened_by') == gs.getUserID();
  const isOpen = current.getValue('state') == '1';
  return isMine && isOpen;
})();
