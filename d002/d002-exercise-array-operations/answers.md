# Array operations: my answers

## 1. In the required sequence, before the extra rules: does each method change `favoriteFoods`? What does it return? What does the array have after it?

| Method | Changes favoriteFoods? | Returns | Array after |
| --- | --- | --- | --- |
| push | Y | 6 | [ 'pizza', 'sushi', 'nasi lemak', 'roti canai', 'ice cream', 'laksa' ] |
| pop | Y | laksa | [ 'pizza', 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ] |
| shift | Y | pizza | [ 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ] |
| unshift | Y | 5 | [ 'cendol', 'sushi', 'nasi lemak', 'roti canai', 'ice cream' ] |
| splice | Y | sushi | [ 'cendol', 'nasi lemak', 'roti canai', 'ice cream' ] |
| slice | N | [ 'cendol', 'nasi lemak', 'roti canai' ] | [ 'cendol', 'nasi lemak', 'roti canai', 'ice cream' ] |

## 2. What was the output of the lines in "Extra rules"?
- kuih
- satay
- undefined
- No items
- [ 'kopi', 'sirap' ]
- 1. teh tarik
- 2. milo
- [ 'teh tarik', 'milo' ]

## 3. A classmate wants the first two foods in a new array, and wants to keep `foods` as it is. What are the two lines of output? What went wrong, and which method must they use?

```js
const foods = ["pizza", "sushi", "laksa", "cendol"];
const firstTwo = foods.splice(0, 2);
console.log(firstTwo);
console.log(foods);
```
<b>MY ANSWER:</b>
1. [ 'pizza', 'sushi' ]
2. [ 'laksa', 'cendol' ]
- because splice get values from the array and changes the array, slice get values from the array and wont change the array
- fix: change `foods.splice(0, 2);` to `foods.slice(0, 2);`

## 4. What happens on each line of this code? Why does the `push()` work, but line 4 does not?

```js
const foods = ["pizza", "sushi"];
foods.push("laksa");
console.log(foods);
foods = ["cendol"];
console.log(foods);
```
<b>MY ANSWER:</b>
1. declare foods array using const, and the array cannot be reassigned to a new memory reference
2. adds "laksa" at the end of array, although it modifies the array, but it keeps its current memory reference
3. show this in the log:`[ 'pizza', 'sushi', 'laksa' ]`
4. this line fails with `TypeError: Assignment to constant variable.`, because foods is an array declared at the beginning using const, this line attempts to reassign to a new memory reference
5. to let this line show `[ 'cendol' ]` in the log, at line 1, const should change to let, so the array can bee reassigned to a new memory reference