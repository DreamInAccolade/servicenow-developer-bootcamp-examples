// Lecture 10.7: Lab: two-way integration
// Example: Call the tool back on close
// Where: Business rule: Notify monitoring > Request > async, after update
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-1: Only closed requests that came from the tool
// [Best Practice] lines 3-9: Timeout, JSON header, then a clean JSON body
// [Key Idea] lines 10-12: Check the status, log failures

// TODO: Only closed requests that came from the tool
// TODO: Timeout, JSON header, then a clean JSON body
// TODO: Check the status, log failures
