const list = document.querySelector("#cart-list");
const line = document.createElement("li");
//////////////////////////////////////////////////////////
console.log("*** ANSWER 1 ***");
// line.textContent = "ruler RM3";
// list.append(line);
//////////////////////////////////////////////////////////
console.log("*** ANSWER 2 ***");
// line.textContent = "eraser RM2";
// console.log(line.textContent);
// list.append(line);
//////////////////////////////////////////////////////////
console.log("*** ANSWER 3 ***");
// line.textContent = "ruler RM3";
// list.append(line);
// const lines = document.querySelectorAll("#cart-list li");
// lines.forEach(function (x) {
//     x.classList.add("bargain");
// });
//////////////////////////////////////////////////////////
console.log("*** ANSWER 4 ***");
// const customerName = "<b>Ali</b>";
// title.textContent = "Welcome, " + customerName;
//////////////////////////////////////////////////////////
console.log("*** ANSWER 5 ***");
function showNames(names) {
    list.replaceChildren();
    names.forEach(function (name) {
        const line = document.createElement("li");
        line.textContent = name;
        list.append(line);
    });
}

showNames(["pen", "bag"]);
showNames(["pen"]);
showNames(["ruler", "pencil"]);