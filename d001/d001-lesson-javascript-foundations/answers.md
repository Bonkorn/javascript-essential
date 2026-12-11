# JavaScript foundations: my answers

## 1. After this code, what does each name point to? Explain each line with the wire picture.

In the wire picture, a variable is a wire from a name to a value. `=` moves the wire of a name
to a new value.

```js
let price = 20;
let oldPrice = price;
price = price - 5;
oldPrice = price + 1;
```

<b>MY ANSWER: </b>
1. price points to 20
2. oldPrice points to 20
3. price points to 20 and move to 15, while oldPrice stays on 20
4. oldPrice points to 15 and move to 16, while price stays on 15

## 2. What are the two lines of output? Why is `total` not 41?

```js
function getFee(subtotal) {
  if (subtotal < 50) {
    console.log(5);
  } else {
    console.log(0);
  }
}

const total = 36 + getFee(36);
console.log(total);
```

<b>MY ANSWER: </b>
1. 5
2. NaN
- because in the function, there is a console.log inside; when using console.log outside, it attempts to log number (36) and the log, not the number (5), so becomes NaN
- fix: inside the function, change `console.log` to `return`

## 3. The shop changes its rule to "free delivery for more than 50". What do you change in this function? Which of these calls change their result?

The function calculates what a customer pays. `unitPrice` is the price of one item, and
`quantity` is the number of items. Delivery costs RM5, and it is free when the order is RM50 or
more. For a quantity of 0 or less, the function returns `null`.

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

The calls: `calculateOrderTotal(10, 5)`, `calculateOrderTotal(49, 1)`,
`calculateOrderTotal(51, 1)` and `calculateOrderTotal(25, 2)`.

<b>MY ANSWER: </b>
- i change `if (subtotal >= 50)` (greater than or equal to) to `if (subtotal > 50)` (greater than)
1. `calculateOrderTotal(10, 5)` -> previous: 50 -> current: 55 (changed)
2. `calculateOrderTotal(49, 1)` -> previous: 54 -> current: 54 (no change)
3. `calculateOrderTotal(51, 1)` -> previous: 51 -> current: 51 (no change)
4. `calculateOrderTotal(25, 2)` -> previous: 50 -> current: 55 (changed)
- exact 50 is no longer free delivery, has to be 51 (or 50.01 if cents is used) or more

## 4. A classmate moves the guard below the free-delivery check. For a unit price of 0 or more, does any call now give a wrong result? Give the call, or explain why no such call exists.

This is the original function. It calculates what a customer pays: delivery costs RM5, and it is
free when the order is RM50 or more. The first `if` is the guard: it returns `null` for a quantity
of 0 or less, because that is not an order.

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

This is the classmate's version:

```js
function calculateOrderTotal(unitPrice, quantity) {
  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  if (quantity <= 0) {
    return null;
  }

  return subtotal + 5;
}
```

<b>MY ANSWER: </b>
- no call gives a wrong result
- even with quantity of 0 or negative number, the subtotal would never even reach 0 or positive number; so `(subtotal >= 50)` would never be fulfilled and `(quantity <= 0)` (equal to 0 or less than 0) will always be fulfilled because quantity is always 0 or negative number, and it always return null

## 5. What happens when you call `calculateOrderTotal(12, 3)` with this version? How do you fix it?

```js
function calculateOrderTotal(unitPrice, quantity) {
  if (quantity > 0) {
    const subtotal = unitPrice * quantity;
  }

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}
```

<b>MY ANSWER: </b>
- it will show `ReferenceError: subtotal is not defined`
- because if `const` and `let` declarations are used within `{ }`, they are only valid within that `{ }`
- fix: remove `const` besides the `subtotal`, add `let subtotal = 0;` on top of code, because `let` declares the variable and it can be changed later

## 6. The shop changes delivery: below RM30 it costs RM8, from RM30 to RM49 it costs RM5, from RM50 it is free. Write the smallest list of subtotals that tests every boundary, with the delivery fee that you expect for each.

<b>MY ANSWER: </b>
- 29 costs 8, 30 costs 5, 49 costs 5, 50 is free

## 7. A classmate puts the member check before the guard. Which call in the table gives a wrong result? What does it return, and why?

In the challenge, you wrote `calculateMemberTotal(unitPrice, quantity, isMember)` with these
rules:

- Members always get free delivery. Other customers pay RM5 for delivery, and it is free
  when the order is RM50 or more.
- For an order of 10 items or more, each item costs RM1 less.
- The limit for free delivery (RM50) applies to the subtotal after that discount.
- A quantity of 0 or less is not an order, also for a member. The function returns `null`.

The guard is the check that returns `null` for a quantity of 0 or less. The member check is the
check that returns the subtotal, with no delivery, when `isMember` is `true`.

| Call | Result |
| --- | --- |
| `calculateMemberTotal(12, 3, false)` | 41 |
| `calculateMemberTotal(12, 3, true)` | 36 |
| `calculateMemberTotal(12, 0, true)` | `null` |
| `calculateMemberTotal(6, 9, false)` | 54 |
| `calculateMemberTotal(6, 10, false)` | 50 |
| `calculateMemberTotal(5, 10, false)` | 45 |
| `calculateMemberTotal(5, 10, true)` | 40 |

<b>MY ANSWER: </b>
- `calculateMemberTotal(12, 0, true)` returns 0
- before: null, return null before return subtotal
- current: 0, return subtotal is before return null