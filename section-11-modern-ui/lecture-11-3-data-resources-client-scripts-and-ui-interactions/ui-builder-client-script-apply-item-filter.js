// Lecture 11.3: Data resources, client scripts and UI interactions
// Example: Build the condition in one place
// Where: UI Builder > Client script: Apply item filter
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-3: payload.value is an array: take the first id
// [Key Idea] lines 4-4: Build the encoded query: all means no item filter
// [Best Practice] lines 5-5: api.setState: the bound list refreshes

function handler({ api, event }) {
  // Selected items set: payload.value is an array of item ids
  const [item = 'all'] = event.payload.value || [];
  const query = item === 'all' ? 'active=true' : 'active=true^item=' + item;
  api.setState('listQuery', query);
}
