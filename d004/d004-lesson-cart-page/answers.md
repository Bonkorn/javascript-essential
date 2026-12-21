# Changing the page with JavaScript: my answers

## 1. A classmate wants to add a line to the list `<ul id="cart-list">`. What happens when this code runs? Why? What do they change?
print: `TypeError: Cannot read properties of null (reading 'append')`; `cart-list` is missing # (id selector) in front, so it looks for `<cart-list>` tag instead of `id="cart-list"`; fix: change `"cart-list"` to `"#cart-list"`
```js
const list = document.querySelector("cart-list");
const line = document.createElement("li");
line.textContent = "ruler RM3";
list.append(line);
```


## 2. A classmate wants to show "eraser RM2" as a new line in the list `<ul id="cart-list">`. The page shows no new line, and the Console shows no error. Why? What do they add?
the `<li>` element only existed in memory (only visible in backend), it was not added to DOM (visible to page viewers); fix: add `list.append(line);` at bottom
```js
const list = document.querySelector("#cart-list");
const line = document.createElement("li");
line.textContent = "eraser RM2";
console.log(line.textContent);
```


## 3. The page has a list `<ul id="cart-list">` with three `<li>` elements. A classmate wants all three lines to get the class `bargain`, but only the first one gets it. Why? How do they give the class to all three?
`querySelector` only select the first line with the matching element to apply `bargain` class on it; fix: use `querySelectorAll` with `forEach` to select all lines with the matching element to apply `bargain` class on them
```js
const line = document.querySelector("#cart-list li");
line.classList.add("bargain");
```


## 4. A customer types their name in a form, and the page shows it in a heading. A classmate's code is below. The customer types `<b>Ali</b>`. What does the heading show? Why?
shows: `Welcome, <b>Ali</b>` without format; `textContent` do not format nor load html tags
```js
const title = document.querySelector("#title");
const customerName = "<b>Ali</b>";
title.textContent = "Welcome, " + customerName;
```


## 5. This function shows the names of the items in the list `<ul id="cart-list">`. The page starts with an empty list. How many lines does the list show after the three calls? Why? What do they change, so that the list shows only the items of the last call?
5 lines; `append` add new lines without clearing previous lines; add `list.replaceChildren();` at the start of `function showNames(names)` (on top of `names.forEach(function (name)`) to clear previous lines before adding new lines
```js
const list = document.querySelector("#cart-list");

function showNames(names) {
  names.forEach(function (name) {
    const line = document.createElement("li");
    line.textContent = name;
    list.append(line);
  });
}

showNames(["pen", "bag"]);
showNames(["pen"]);
showNames(["ruler", "pencil"]);
```


## 6. In the challenge, `showShelf(cart, maxPrice)` shows each item that costs `maxPrice` or less in the list `#shelf`, and changes the heading `#shelf-title` to `Bargains (2)`, with the number of items on the shelf. A classmate's version writes the heading with this line. Which calls in this table give a wrong heading with their version? What do they show?
`showShelf(cart, 10)` and `showShelf(cart, 4)` show `Bargains (4)`; classmate's version used `cart.length` which counts the items in the cart (it is always 4 because cart do not change) instead of `bargains.length` which counts the items in the bargain (which are after being filtered from the cart)
```js
shelfTitle.textContent = "Bargains (" + cart.length + ")";
```

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | The shelf shows | The heading |
| --- | --- | --- |
| `showShelf(cart, 10)` | pen RM5, pencil RM8 | `Bargains (2)` |
| `showShelf(cart, 4)` | No bargains today | `Bargains (0)` |
| `showShelf([], 10)` | No bargains today | `Bargains (0)` |
| `showShelf(cart, 30)` | all four items | `Bargains (4)` |
