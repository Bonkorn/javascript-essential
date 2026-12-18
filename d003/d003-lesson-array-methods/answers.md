# Array methods: my answers

## 1. A classmate wants an array with the name of each item: `[ 'pen', 'bag' ]`. What does this code print? Why? Which method must they use?
print: `undefined`; `forEach` method returns undefined, it ignores return inside the callback; use `map` method; fix: change `cart.forEach` to `cart.map`
```js
const cart = [
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
];

const names = cart.forEach(function (item) {
  return item.name;
});

console.log(names);
```


## 2. A classmate wants the price of the first item that costs less than RM10. What does this code print? Why? Which method must they use?
print: `undefined`; `filter` method returns a list of items that is price less than 10, not a single item; use `find` method; fix: change `cart.filter` to `cart.find`
```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "pencil", price: 8 },
];

const cheap = cart.filter(function (item) {
  return item.price < 10;
});

console.log(cheap.price);
```


## 3. A classmate wants the labels of the items of RM10 or less: `[ 'pen RM5' ]`. They put `map` before `filter`. What does this code print? Why? What do they change?
print: `[]`; `map` method convert items to string, it doesn't has .price property anymore, so `label.price <= 10` return `false` for every string; fix: move `filter` on top of `map`, this way filter itmes first, then convert items to string
```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

const labels = cart
  .map(function (item) {
    return item.name + " RM" + item.price;
  })
  .filter(function (label) {
    return label.price <= 10;
  });

console.log(labels);
```


## 4. `getPrice` must return the price of the item with the name `name`. What do the two calls print? What must the function do when the item is not in the cart?
print: line 1: `5`, line 2: `TypeError: Cannot read properties of undefined (reading 'price')`; ruler does not exist in the cart, so it return `undefined`, fix: add a guard such as `if(found === undefined) { return null; }`
```js
function getPrice(cart, name) {
  const found = cart.find(function (item) {
    return item.name === name;
  });
  return found.price;
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

console.log(getPrice(cart, "pen"));
console.log(getPrice(cart, "ruler"));
```


## 5. The receipt must show the names as `notebook, pen, bag`. A classmate writes this code. What does it print? What do they change?
print: `notebook,pen,bag`; fix: change `names.toString()` to `names.join(", ")`
```js
const names = ["notebook", "pen", "bag"];
console.log(names.toString());
```


## 6. `showBargains(cart, maxPrice)` returns one line with every item that costs `maxPrice` or less, for example `pen RM5, pencil RM8`, or `No bargains today` when there are none. A classmate's version keeps the items with `item.price < maxPrice`. Which call in this table gives a wrong result with their version? What does it return?
classmate's version makes `showBargains(cart, 12)` give wrong result because it uses only `<` (less than), 12 (notebook price) is not less than 12 (in the call); it return: `pen RM5, pencil RM8`

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | Result |
| --- | --- |
| `showBargains(cart, 10)` | `pen RM5, pencil RM8` |
| `showBargains(cart, 12)` | `notebook RM12, pen RM5, pencil RM8` |
| `showBargains(cart, 4)` | `No bargains today` |
| `showBargains([], 10)` | `No bargains today` |


## 7. In the challenge, `makeSaleCart(cart, discount)` returns a new cart in which each item costs `discount` less, and it must not change `cart`. A classmate writes this version. What are the three lines of output? Which rule does it break, and why?
print: line 1: `4`, line 2: `false`, line 3: `true`; `item.price = item.price - discount;` breaks the rule; it modifies the both values of `cart` and `saleCart`, `saleCart[0]` and `cart[0]` also now has the same reference memory
```js
function makeSaleCart(cart, discount) {
  return cart.map(function (item) {
    item.price = item.price - discount;
    return item;
  });
}

const cart = [{ name: "pen", price: 5 }];
const saleCart = makeSaleCart(cart, 1);

console.log(cart[0].price);
console.log(saleCart === cart);
console.log(saleCart[0] === cart[0]);
```
