# Responding to user actions: my answers

## 1. A classmate wants a "Thank you" message when the customer clicks Checkout. The page has `<button id="checkout">` and `<p id="message">`.
**(a)** the page already shows "Thank you!";
**(b)** nothing changes;
**(c)** `showThanks()` already has `()` at the end, so it runs when the page loads;
**(d)** wrong: `("click", showThanks())`, correct: `("click", showThanks)`
```js
const message = document.querySelector("#message");
const checkoutButton = document.querySelector("#checkout");

function showThanks() {
  message.textContent = "Thank you!";
}

checkoutButton.addEventListener("click", showThanks());
```

(a) Describe what the page shows after the reload, before any click.

(b) Describe what happens on a click.

(c) Explain why the page shows these results.

(d) Write the wrong line and the corrected line.


## 2. A classmate wants a search: the customer types a name in `<input id="item-name">` and clicks `<button id="add-item">`, and the message shows `Searching for ` and the name. The customer types `ruler` and clicks.
**(a)** `Searching for`;
**(b)** `searchText` is only declared once when the page loads, so typing anything in `Item` field later does not update `searchText`;
**(c)** move `const searchText` into `addButton.addEventListener`, above `message.textContent`
```js
const nameInput = document.querySelector("#item-name");
const addButton = document.querySelector("#add-item");
const message = document.querySelector("#message");
const searchText = nameInput.value.trim();

addButton.addEventListener("click", function () {
  message.textContent = "Searching for " + searchText;
});
```

(a) State what the message shows.

(b) Explain why the message does not show `ruler`.

(c) Write the corrected code.


## 3. A classmate wants to show the price with RM2 of delivery. The customer types `5` in `<input id="item-price">`, and clicks outside the box.
**(a)** With delivery: RM52;
**(b)** `priceInput.value` is a string `"5"`, so + number `2` concat string `"5"` and number `2` into string `"52"` instead of sum numbers `5 + 2 = 7`;
**(c)** wrong: `priceInput.value`, correct: `Number(priceInput.value)`, to convert string into number
```js
const priceInput = document.querySelector("#item-price");
const message = document.querySelector("#message");

priceInput.addEventListener("change", function () {
  const total = priceInput.value + 2;
  message.textContent = "With delivery: RM" + total;
});
```

(a) State what the message shows.

(b) Explain why the message does not show `RM7`.

(c) Write the wrong line and the corrected line.


## 4. "Add to cart" must refuse an item when the name is empty, or the price is empty, or the price is not a number. A classmate writes the check below.
**(a)** `(empty) | 3`, `eraser | empty`;
**(b)** in `if (nameItem === "" && priceText === "")`, there is `&&` (operation AND), only if both fields `(item AND price)` are empty, then it will fulfill the condition; if either field `(item OR price)` is empty, it will not fulfill the condition; fix: use `||` (operation OR), so if either field `(item OR price)` is empty, then it will also fulfill the condition
```js
const name = nameInput.value.trim();
const priceText = priceInput.value.trim();
const price = Number(priceText);

if (name === "" && priceText === "") {
  message.textContent = "Enter a name and a price.";
  return;
}
```

| Item | Price (RM) |
| --- | --- |
| `ruler` | `3` |
| (empty) | `3` |
| `eraser` | (empty) |
| (empty) | (empty) |

(a) Identify the inputs in the table that get into the cart with the classmate's check, but must be refused.

(b) Explain why the classmate's check lets these inputs in.


## 5. A classmate shows each item of a wishlist with a "Remove" button. The wishlist is `["pen", "bag", "ruler"]`, and the page shows the three lines. The customer clicks "Remove" on the bag, and then "Remove" on the ruler.
**(a)** nothing changes;
**(b)** after remove bag: `["pen", "ruler"]`, after remove ruler: `["pen", "ruler"]`;
**(c)** the `removeButton` listener did not have the function to update the DOM, each button keep just its original index (which do not change after each click), before clicking anything, the array was `['pen', 'bag', 'ruler']`, click `bag` removes index 1 from the array (because `splice(1, 1)`), then the array becomes `['pen', 'ruler']` (ruler has moved from index 2 to index 1); click `ruler` removes index 2 from the array (because `splice(2, 1)`), but the index 2 comes from given originally, and the current array doesn't have index 2 anymore, so it did not remove anything and the array did not change; fix: instead of calling `wishlist.forEach` just once when the page loads, put `wishlist.forEach` inside a function, and inside the `removeButton`, add a call to that function, also add `list.replaceChildren();` on top of that function, so the list is cleared first before re-adding the items to the list, each item in the array will get a new index, so the `splice` will take that new index instead of the original index

```js
const list = document.querySelector("#cart-list");
const wishlist = ["pen", "bag", "ruler"];

wishlist.forEach(function (name, index) {
  const line = document.createElement("li");
  line.textContent = name + " ";
  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", function () {
    wishlist.splice(index, 1);
  });
  line.append(removeButton);
  list.append(line);
});
```

(a) Describe what the page shows after each click.

(b) State what is in `wishlist` after the two clicks.

(c) Explain these results.


## 6. A classmate's "Add to cart" listener appends a new line to the list, and does not change the cart. The cart starts with notebook, pen, bag and pencil, and every "Remove" button calls `showCart(cart)` after `splice`, as in the lesson. The customer adds `ruler` with a price of `3`, and then clicks "Remove" on the bag.
**(a)** `adds ruler with a price of 3` shows notebook, pen, bag, pencil, ruler RM3, `clicks "Remove" on the bag.` shows notebook, pen, pencil. the ruler RM3 is removed;
**(b)** it only added the `<li>` element to the DOM without adding the value to the `cart` array, `removeButton` called `showCart(cart)` and the list was cleared with `replaceChildren()`, and it only re-add items to the list that exist in the `cart` array

```js
addButton.addEventListener("click", function () {
  const line = document.createElement("li");
  line.textContent = nameInput.value + " RM" + priceInput.value;
  list.append(line);
});
```


## 7. In the challenge, "Undo" puts the last removed item back into the cart, at the same place where it was. A classmate's "Undo" puts the item back with `cart.push(lastRemoved);`.
**(a)** `Remove the pen, Undo`;
**(b)** `notebook, bag, pencil, pen`

The cart starts with notebook, pen, bag and pencil. Each test starts from a reload.

| Actions | The cart shows |
| --- | --- |
| Remove the pen, Undo | notebook, pen, bag, pencil |
| Remove the pencil, Undo | notebook, pen, bag, pencil |
| Remove all four items, Undo | pencil |

(a) Identify the test in the table that gives a wrong result with the classmate's version.

(b) State what the cart shows with the classmate's version.
