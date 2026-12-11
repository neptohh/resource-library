# Task: Show the resource count

## Task
Display the total number of visible resources above the list, for example "Showing 7 resources".

## Context
This is a static web app. Resources are listed in app.js and filtered by tag and by title search.

## Constraints
- Modify only index.html, app.js and style.css as needed.
- Do not install any dependencies.
- Do not change how filtering or search works.

## Acceptance Criteria
- The count appears above the list when the page loads.
- The count updates when a tag is selected or a search is typed.
- It says "1 resource" (singular) when only one is shown.

## Verification
- Load the page: it shows "Showing 7 resources".
- Select the tag "tools": the count changes to 3.
- Search "figma": the count shows "Showing 1 resource".
