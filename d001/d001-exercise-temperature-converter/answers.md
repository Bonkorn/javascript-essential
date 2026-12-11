# Temperature converter: my answers

## 1. What was the output of the required tests, before the extra rules?
- 86
- 32.22222222222222
- 32
- null

## 2. What was the output of the six calls in "Extra rules"?
- 212 (accepts lowercase unit input)
- -40 (accepts lowercase unit input)
- -459.67 (rounds to 2 decimal places)
- null (below coldest possible temp in c)
- null (below coldest possible temp in f)
- null (non-number type)

## 3. A classmate's version gives 86 for `temperatureConverter(30, "C")`, but a wrong result for `temperatureConverter(90, "F")`. What does it return, and which line is wrong? Why is the first formula correct without brackets?

```js
function temperatureConverter(temperature, unit) {
  if (unit === "C") {
    return temperature * 9 / 5 + 32;
  }
  if (unit === "F") {
    return temperature - 32 * 5 / 9;
  }
  return null;
}
```

<b>MY ANSWER: </b>
- `temperatureConverter(90, "F")` return 72.22222222222222
- wrong line: `return temperature - 32 * 5 / 9;`
- because calculation follow bodmas rules, first formula would still calculate in meaningful way even without brackets first because multiply and divide comes first
- second formula would need a bracket for a meaningful calculation, because minus comes first, in this case, bracket is needed; (temperature - 32) to make the calculation do minus first
- fix: `return (temperature - 32) * 5 / 9;` return 32.22222222222222

## 4. Why is 0 a valid input for your function, but not for the shop function below?

Your function accepts a temperature of 0: `temperatureConverter(0, "C")` returns 32.

The function below calculates what a customer pays in an online shop. `unitPrice` is the price
of one item, and `quantity` is the number of items in the order. Delivery costs RM5, and it is
free when the order is RM50 or more. For a quantity of 0, the function returns `null`, not a
price.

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

Both functions get the number 0. Explain why 0 is a real input for one function, and why the
other function rejects it.

<b>MY ANSWER: </b>
- 0 is a valid number in the temperature converter, it does not has `if (temperature <= 0) { return null; }`, instead it will be converted to 32
- this shop function `calculateOrderTotal` has `if (quantity <= 0) { return null; }`, so for an order with no items, it means 0 quantity, so it will return null