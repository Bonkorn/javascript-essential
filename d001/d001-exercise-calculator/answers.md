# Basic calculator: my answers

## 1. What was the output of the required tests, before the extra rules?
- 15
- 5
- 50
- 2
- null
- null

## 2. What was the output of the five calls in "Extra rules"?
- 7.5 (sum firstnumber and secondnumber first, then divide by 2)
- null (secondnumber 0 return null, except divide)
- Cannot divide by zero (secondnumber 0 when using divide return this)
- Unknown operation (power is not an operation here)
- 15 (i made this accepts uppercase input although not included in extra rules)

## 3. A classmate checks for zero first. What does `basicCalculator(10, 0, "add")` return? Is that right? Where must the check for zero go?

```js
function basicCalculator(firstNumber, secondNumber, operation) {
  if (secondNumber === 0) {
    return null;
  }
  if (operation === "add") {
    return firstNumber + secondNumber;
  }
  if (operation === "subtract") {
    return firstNumber - secondNumber;
  }
  if (operation === "multiply") {
    return firstNumber * secondNumber;
  }
  if (operation === "divide") {
    return firstNumber / secondNumber;
  }
  return null;
}
```
<b>MY ANSWER:</b>
- it return null before the check for secondnumber 0 return null happens before the operations
- its wrong, because other than divide operation, secondnumber should still accept 0
- fix: move the secondnumber 0 check inside the divide operation, and change null to "Cannot divide by zero"