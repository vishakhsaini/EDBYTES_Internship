# Notes
## What I changed
Built a quiz that reads a `questions` array, shows one question at a time,
locks the buttons after the first click (so a question counts once),
shows Correct/Incorrect, and ends with "Score: X / 3".

## Tests (dummy data)
- Correct run: answers 3, 2, 2 (options index 2,1,1) -> Score: 3 / 3
- Mixed run: right, wrong, right -> Score: 2 / 3
- Boundary: double-clicking one answer, or clicking another after answering,
  does not change the score (`answered` flag + disabled buttons).

## What I learned
A simple boolean flag plus disabling buttons prevents double counting.
