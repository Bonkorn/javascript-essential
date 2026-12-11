# Grading system: my answers

## 1. What was the output of the required tests, before the extra rules?
- A
- B
- B
- C
- C
- D
- D
- F
- null
- null
- null

## 2. What was the output of the six calls in "Extra rules"?
- Score 95: A+ (95 or above now marks A+)
- Score 94.5: A
- Score 89.5: B
- Score 59.5: F
- null (because more than 100 return null)
- null (because type of value is not number)

## 3. A classmate wrote the checks from the lowest grade up. Which grades can this function return? Give one score that gets a wrong grade, and explain why.

```js
function determineGrade(score) {
  if (score >= 60) {
    return "D";
  }
  if (score >= 70) {
    return "C";
  }
  if (score >= 80) {
    return "B";
  }
  if (score >= 90) {
    return "A";
  }
  return "F";
}
```
<b>MY ANSWER:</b>
- this function can only either return D for score 60 or above, or return F for score less than 60
- for exammple: a score of 60 or higher (63, 81, 94, etc) will always fulfill the `if (score >= 60)` and return only D
- for example: a score of less than 60 will never fulfill any of the the ifs and return F