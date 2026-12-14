# Array and loop problems: my answers

## 1. What was the output of the required tests, before the extra rules?
<b>MY ANSWER:</b>
- 55
- 30
- HelloWorldinJavaScript
- 3
- 0
- 0
- 
- 0

## 2. What was the output of the nine calls in "Extra rules"?
<b>MY ANSWER:</b>
- 4
- 0
- 8
- 4
- Hello World in JavaScript
- one
- 
- null
- 0

## 3. A classmate's `sumArray` must return the sum of all the numbers in the array. What does `sumArray([1, 2, 3])` print with this version? In which iteration does it go wrong, and why? Which character do you change to fix it?

```js
function sumArray(numbers) {
  let total = 0;
  for (let index = 0; index <= numbers.length; index += 1) {
    total = total + numbers[index];
  }
  return total;
}

console.log(sumArray([1, 2, 3]));
```
<b>MY ANSWER:</b>
- it return NaN
- `<=` in `index <= numbers.length`, the iteration ends after the end of last index of `numbers` array, the array only has 3 indexes (0, 1, 2), the iteration is at index 3, the array doesnt have index 3, so it is undefined, attempt to sum number with undefined becomes NaN
- change `<=` to `<` so the iteration ends at the end of last index of `numbers` array

## 4. A classmate's function must return how many items of `letters` are exactly the same as `specificLetter`. What happens when you call it? Why? How do you fix it?

```js
function countSpecificLetterFrequency(letters, specificLetter) {
  for (let index = 0; index < letters.length; index += 1) {
    let count = 0;
    if (letters[index] === specificLetter) {
      count = count + 1;
    }
  }
  return count;
}

console.log(countSpecificLetterFrequency(["a", "b", "a"], "a"));
```
<b>MY ANSWER:</b>
- it must return 2, there are 2 a (as specified by specificLetter) in the letters
- calling it fails and shows `ReferenceError: count is not defined`
- because declaration is put in the loop
- fix: put the declaration before (on top of) the loop