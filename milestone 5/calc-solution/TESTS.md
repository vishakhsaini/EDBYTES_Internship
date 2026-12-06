# Test examples (dummy data)
| # | First | Second | Operation | Expected |
|---|-------|--------|-----------|----------|
| 1 | 12    | 4      | +         | 16 |
| 2 | 12    | 4      | −         | 8 |
| 3 | 12    | 4      | ×         | 48 |
| 4 | 12    | 4      | ÷         | 3 |
| 5 | 8     | 0      | ÷         | "Cannot divide by zero." (boundary) |
Extra invalid: blank or "abc" -> "Please enter both numbers." / "Please enter valid numbers only".

## What I changed
Built two inputs and four buttons, each operation in its own function,
with validation before calculating.

## What I learned
Validate input first and return a message instead of letting NaN/Infinity reach the screen.
Floating-point rounding (0.1 + 0.2) needs tidying before display.
