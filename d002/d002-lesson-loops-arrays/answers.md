# Loops and arrays: my answers

## 1. What does this code print? Why is the last line `undefined`?

```js
const prices = [12, 5];

for (let index = 0; index <= prices.length; index += 1) {
  console.log(index, prices[index]);
}
```
<b>MY ANSWER:</b>
- 0 12
- 1 5
- 2 undefined
- price has only 2 values (index 0 and index 1), after `let i = 0;`, instead of usually using `i < prices.length`, this used `<=`, and `index += 1` continues after the index 1 of price, and logged a index 2, undefined is because price does not have index 2

## 2. This function must return the lowest price in the cart. What does `findLowestPrice([12, 5, 30])` return? Why? Which start value for `lowest` works?

```js
function findLowestPrice(prices) {
  let lowest = 0;
  for (let index = 0; index < prices.length; index += 1) {
    if (prices[index] < lowest) {
      lowest = prices[index];
    }
  }
  return lowest;
}
```
<b>MY ANSWER:</b>
- it return 0, because neither of the values in the `prices` array is lesser than the `lowest` variable
- setting value 30 or above for the `lowest` as starting value should work, so it starts compare with from valid value 30 from `prices` array

## 3. The shop wants to show the cart with a free sticker, and keep the original cart for the receipt. What are the two lines of output? Is the original cart kept?

```js
function addFreeGift(items) {
  items.push("sticker");
  return items;
}

const cart = ["notebook", "pen"];
const cartWithGift = addFreeGift(cart);

console.log(cart);
console.log(cartWithGift === cart);
```
<b>MY ANSWER:</b>
1. [ 'notebook', 'pen', 'sticker' ]
2. true
- no, because comparing `cartWithGift` with `cart` return true
- unlike variables, declaring B variable to A variable creates a new copy of that A variable value; in arrays, declaring B array to A array is makes a reference/links between them, so if either array has a change in values, both of them will be updated to the same value
- fix: to create a new copy of an array, add [...array], that means declare B array to [...A] first, then call addFreeGift, my fix below:
1. const cartWithGift = [...cart];
2. addFreeGift(cartWithGift);

## 4. What does each `console.log` show? Write the cart after each line.

```js
const cart = ["pen", "bag", "ruler", "eraser"];

console.log(cart.pop());
console.log(cart.unshift("notebook"));
console.log(cart.splice(1, 2));
console.log(cart);
```
<b>MY ANSWER:</b>
- console.log:
1. eraser
2. 4
3. [ 'pen', 'bag' ]
4. [ 'notebook', 'ruler' ]
- cart:
1. ["pen", "bag", "ruler"]
2. ["notebook", "pen", "bag", "ruler"]
3. ["notebook", "ruler"]
4. ["notebook", "ruler"]

## 5. The customer's budget is RM47, and a total of exactly RM47 fits the budget. The loop removes items from the end of the cart until the total fits. What is the output? Is it right? What do you change?

```js
const prices = [12, 5, 30, 8];
const budget = 47;

let total = 55;
while (total >= budget) {
  total = total - prices.pop();
}

console.log(prices);
console.log(total);
```
<b>MY ANSWER:</b>
1. [ 12, 5 ]
2. 17
- it is not right because before removing 30, it was 47 which fits the budget
- because in the `while`, it checks if total is >= (greater than or equal to) budget, after 8 was removed, the total value of `prices` array is 47, because it is equal to `total`, so the 30 will be removed
- fix: change `while (total >= budget)` to `while (total > budget)`
- this way if total `prices` array is equal to `total`, the `while` will ends

## 6. This function calculates what a customer pays: an empty cart gets `null`, delivery costs RM5, and it is free from RM50. A classmate wrote the guard as `prices === []`. What does `calculateCartTotal([])` return? Why?

```js
function calculateCartTotal(prices) {
  if (prices === []) {
    return null;
  }

  let subtotal = 0;
  for (let index = 0; index < prices.length; index += 1) {
    subtotal = subtotal + prices[index];
  }

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```
<b>MY ANSWER:</b>
- it return 5
- because in `[]`, it compares the array memory, `calculateCartTotal([])` and `if (prices === [])` both put `[]`, they create an array with different memory, so it passes the guard and straight to `return subtotal + 5`

## 7. In the challenge, `collectBargains(prices, maxPrice)` returns a new array with every price that is `maxPrice` or less. A classmate's version uses `<` in place of `<=`. Which call in this table gives a wrong result with their version? What does it return?

| Call | Result |
| --- | --- |
| `collectBargains([12, 5, 30, 8], 10)` | `[ 5, 8 ]` |
| `collectBargains([12, 5, 30, 8], 12)` | `[ 12, 5, 8 ]` |
| `collectBargains([12, 5, 30, 8], 4)` | `[]` |
| `collectBargains([], 10)` | `[]` |
<b>MY ANSWER:</b>
- `collectBargains([12, 5, 30, 8], 12)` will give wrong result
- it return 5, 8
- because the comparison no longer use "equal to", comparing 12 with 12 will return false