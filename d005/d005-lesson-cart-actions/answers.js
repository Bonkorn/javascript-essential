//////////////////////////////////////////////////////////
console.log("*** ANSWER 1 ***");
const message = document.querySelector("#message");
const checkoutButton = document.querySelector("#checkout");

function showThanks() {
    message.textContent = "Thank you!";
}

// checkoutButton.addEventListener("click", console.log(showThanks())); // DEBUG
checkoutButton.addEventListener("click", showThanks); // FIX
//////////////////////////////////////////////////////////
console.log("*** ANSWER 2 ***");
const nameInput = document.querySelector("#item-name");
const addButton = document.querySelector("#add-item");

addButton.addEventListener("click", function () {
    const searchText = nameInput.value.trim();
    message.textContent = "Searching for " + searchText;
});
//////////////////////////////////////////////////////////
console.log("*** ANSWER 3 ***");
const priceInput = document.querySelector("#item-price");

priceInput.addEventListener("change", function () {
    const total = Number(priceInput.value) + 2;
    message.textContent = "With delivery: RM" + total;
});
//////////////////////////////////////////////////////////
console.log("*** ANSWER 4 ***");
const buttonA4 = document.querySelector("#answer4");

buttonA4.addEventListener("click", function () {
    const nameItem = nameInput.value.trim();
    const priceText = priceInput.value.trim();
    const price = Number(priceText);
    const searchText = nameInput.value.trim();
    if (nameItem === "" || priceText === "") {
        message.textContent = "Enter a name and a price.";
        return;
    }
    message.textContent = "Searching for " + searchText;
});
//////////////////////////////////////////////////////////
console.log("*** ANSWER 5 ***");
const list = document.querySelector("#cart-list");
const wishlist = ["pen", "bag", "ruler"];

wishlist.forEach(function (name, index) {
    const line = document.createElement("li");
    line.textContent = name + " ";
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", function () {
        console.log(wishlist.splice(index, 1)); // DEBUG
        console.log(wishlist); // DEBUG
    });
    line.append(removeButton);
    list.append(line);
});