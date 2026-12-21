const list = document.querySelector("#cart-list");
const shelf = document.querySelector("#shelf");
const shelfTitle = document.querySelector("#shelf-title");
const arrayCart = document.querySelector("#arrayCart");
const arrayBargains = document.querySelector("#arrayBargains");

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

function showCart(cart, maxPrice) {
  list.replaceChildren(); // RESET

  // arrayCart.textContent = JSON.stringify(cart);

  if (cart.length === 0) {
    addLine(list, "Your cart is empty");
    return;
  }

  cart.forEach(function (x) {
    addLine(list, x.name + " RM" + x.price, maxPrice >= x.price);
  }); // is maxprice (budget) more than item price -> true/false
}

function showShelf(cart, maxPrice) {
  shelf.replaceChildren(); // RESET

  const bargains = cart.filter(function (x) {
    return maxPrice >= x.price;
  });
  
  // arrayBargains.textContent = JSON.stringify(bargains);

  shelfTitle.textContent = "Bargains (" + bargains.length + ")"; // change bargains display number based on how many values stored in bargain array

  if (bargains.length === 0) { // show this if no values in bargains array or is empty array
    addLine(shelf, "No bargains today");
    return;
  }

  bargains.forEach(function (x) {
    addLine(shelf, x.name + " RM" + x.price);
  });
}

function addLine(target, text, isBargain) {
  const line = document.createElement("li");
  line.textContent = text;
  if (isBargain) { // if maxprice (budget) is more than item price;
    line.classList.add("bargain"); // add .bargain class from html internal css, changes background color
  }
  target.append(line);
}

showCart(cart, 10); // highlight: pen RM5, pencil RM8
// showCart(cart, 30); // highlight: all 4 items
// showCart(cart, 29); // highlight: notebook RM12, pen RM5, pencil RM8
// showCart(cart, 7); // highlight: pen RM5
// showCart(cart); // highlight: none

showShelf(cart, 10); // pen RM5, pencil RM8 | Title: Bargains (2)
// showShelf(cart, 12); // notebook RM12, pen RM5, pencil RM8 | Title: Bargains (3)
// showShelf(cart, 4); // No bargains today | Title: Bargains (0)
// showShelf([], 10); // No bargains today | Title: Bargains (0)
// showShelf(cart, 30); // all four items | Title: Bargains (4)