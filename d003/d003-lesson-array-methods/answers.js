//////////////////////////////////////////////////////////
console.log("*** ANSWER 1 ***");
const A1cart = [
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
];

const A1names = A1cart
  .map(function (item) {
    return item.name;
  });

console.log(A1names);
//////////////////////////////////////////////////////////
console.log("*** ANSWER 2 ***");
const A2cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "pencil", price: 8 },
];

const A2cheap = A2cart
  .find(function (item) {
    return item.price < 10;
  });

console.log(A2cheap.price);
//////////////////////////////////////////////////////////
console.log("*** ANSWER 3 ***");
const A3cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

const A3labels = A3cart
  .filter(function (label) {
    return label.price <= 10;
  })
  .map(function (item) {
    return item.name + " RM" + item.price;
  });

console.log(A3labels);
//////////////////////////////////////////////////////////
console.log("*** ANSWER 4 ***");
function getPrice(A4cart, name) {
  const A4found = A4cart
    .find(function (item) {
      return item.name === name;
    });

  if (A4found === undefined) {
    return null;
  }

  return A4found.price;
}

const A4cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

console.log(getPrice(A4cart, "pen"));
console.log(getPrice(A4cart, "ruler"));
//////////////////////////////////////////////////////////
console.log("*** ANSWER 5 ***");
const A5names = ["notebook", "pen", "bag"];
console.log(A5names.join(", "));
//////////////////////////////////////////////////////////
console.log("*** ANSWER 7 ***");
function makeSaleCart(A7cart, discount) {
  return A7cart
    .map(function (item) {
      // item.price = item.price - discount;
      // return item;
      return { name: item.name, price: item.price - discount };
    });
}

const A7cart = [{ name: "pen", price: 5 }];
const A7saleCart = makeSaleCart(A7cart, 1);

console.log(A7cart[0].price);
console.log(A7saleCart === A7cart);
console.log(A7saleCart[0] === A7cart[0]);
console.log(A7cart);
console.log(A7saleCart);