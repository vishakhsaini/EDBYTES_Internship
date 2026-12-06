# Notes
## What I changed
Replaced the sample About text with my own intro, added one project card
(title + short description), and added CSS so the layout stays readable
from narrow phones to wide desktops.

## Tests
- Ordinary: open at normal desktop width, text is centred in a readable column.
- Boundary: resize to ~320px wide (or use browser mobile view); no sideways
  scrolling, text wraps, card fits the screen.

## What I learned
A max-width container plus a viewport meta tag and a couple of media queries
is enough to keep a page readable at every width.
