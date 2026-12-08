// Clean data on the way in
// Where: Transform map: Assets CSV  >  field map + onBefore  (names simplified)
// [KEY IDEA] code lines 1-4: Clean the coalesce key in its field map
// [BEST PRACTICE] code lines 7-10: ignore = true skips the row, and log says why
// [KEY IDEA] code lines 11-11: target is the record being written

// Field map: target serial_number, Coalesce, Use source script
answer = (function transformEntry(source) {
  return (source.u_serial + '').trim().toUpperCase();
})(source);
// onBefore script
(function runTransformScript(source, map, log, target) {
  if (!(source.u_serial + '').trim()) {
    ignore = true;
    log.warn('Row skipped: no serial number');
  }
  target.in_repair = (source.u_status + '').toLowerCase() == 'repair';
})(source, map, log, target);
