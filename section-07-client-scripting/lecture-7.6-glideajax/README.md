# Lecture 7.6: GlideAjax

Code examples shown in this lecture.

## [A Glide AJAX enabled Script Include](01-a-glide-ajax-enabled-script-include.js)

- Where to run: Script Include: RequestAjax  >  Glide AJAX enabled  (names simplified)
- **Key Idea:** Extend AbstractAjaxProcessor, from global
- **Key Idea:** Parameters start with sysparm_
- **Best Practice:** Return JSON for anything more than one value

## [Call it from the form](02-call-it-from-the-form.js)

- Where to run: Client script: Open count  >  Request  >  onChange: Opened by  (names simplified)
- **Key Idea:** The API name, with the scope
- **Key Idea:** sysparm_name picks the method
- **Best Practice:** getXMLAnswer: the callback gets the string

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
