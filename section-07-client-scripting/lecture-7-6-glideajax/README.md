# Lecture 7.6: GlideAjax

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [script-include-RequestAjax.js](script-include-RequestAjax.js) | A Glide AJAX enabled Script Include | Script Include: RequestAjax > Glide AJAX enabled |
| [client-script-onChange-open-count.js](client-script-onChange-open-count.js) | Call it from the form | Client script: Open count > Request > onChange: Opened by |
| [script-include-RequestAjax-complete.js](script-include-RequestAjax-complete.js) | The complete script | Script Include: RequestAjax > Glide AJAX enabled |

### A Glide AJAX enabled Script Include

- **Key Idea:** Extend AbstractAjaxProcessor, from global
- **Key Idea:** Parameters start with sysparm_
- **Best Practice:** Return JSON for anything more than one value

### Call it from the form

- **Key Idea:** The API name, with the scope
- **Key Idea:** sysparm_name picks the method
- **Best Practice:** getXMLAnswer: the callback gets the string
