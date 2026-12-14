const favoriteFoods = [
    "pizza",
    "sushi",
    "nasi lemak",
    "roti canai",
    "ice cream",
];

function printItems(items) {
    if (items.length == 0) {
        console.log("No items");
        return;
    }

    for (let i = 0; i < items.length; i += 1) {
        console.log(i + 1 + ". " + items[i]);
    }
}
//////////////////////////////////////////////////////////
console.log("*** [REQUIRED TESTS] ***");

console.log("\n*** starting array ***");
printItems(favoriteFoods);

console.log("\n*** push laksa ***");
console.log("> " + favoriteFoods.push("laksa"));
printItems(favoriteFoods);

console.log("\n*** pop ***");
console.log("> " + favoriteFoods.pop());
printItems(favoriteFoods);

console.log("\n*** shift ***");
console.log("> " + favoriteFoods.shift());
printItems(favoriteFoods);

console.log("\n*** unshift cendol ***");
console.log("> " + favoriteFoods.unshift("cendol"));
printItems(favoriteFoods);

console.log("\n*** splice ***");
console.log("> " + favoriteFoods.splice(1, 1));
printItems(favoriteFoods);

console.log("\n*** slice ***");
const selectedFoods = favoriteFoods.slice(0, 3);
console.log("> " + selectedFoods);
printItems(favoriteFoods);

console.log("\n*** favourite ***");
console.log(favoriteFoods);
console.log(selectedFoods);
//////////////////////////////////////////////////////////
console.log("\n*** [EXTRA RULES] ***");
const snacks = ["satay", "kuih"];
console.log(snacks.pop()); // kuih
console.log(snacks.shift()); // satay
console.log(snacks.pop()); // nothing to pop
printItems(snacks); // "No items"

const drinks = ["teh tarik", "kopi", "sirap", "milo"];
console.log(drinks.splice(1, 2)); // [ 'kopi', 'sirap' ]
printItems(drinks); // 1. teh tarik 2. milo
console.log(drinks.slice(0, 5)); // [ 'teh tarik', 'milo' ]