// find #heading & change text
const heading = document.querySelector("#heading");
console.log(heading);
heading.textContent = "DOM Manipulation Challenge";

// find #description & change text
const description = document.querySelector("#description");
console.log(description);
description.textContent = "Use JavaScript to modify this webpage";

// find #box & add class: "is-blue"
const box = document.querySelector("#box");
console.log(box);
box.classList.add("is-blue");

// add element: button
const button = document.createElement("button");
button.textContent = "Click Me";
button.setAttribute("type", "button");
console.log(button);

// append element: button to #container
const container = document.querySelector("#container");
console.log(container);
container.append(button);

// find #removeable-note & remove
const removableNote = document.querySelector("#removable-note");
console.log(removableNote);
removableNote.remove();

// add button
function addButton(label) {
  const containerAll = document.querySelector("#container");

  if (label !== "") { // NOT empty string
    const newButton = document.createElement("button");
    newButton.textContent = label;
    newButton.setAttribute("type", "button");
    containerAll.append(newButton);
  }

  return (label + " > " + containerAll.querySelectorAll("button").length); // amount of buttons in #container
}

function removeById(id) {
  const target = document.getElementById(id);

  if (target) {
    target.remove();
    return (id + " > " + true);
  }
  else {
    return (id + " > " + false);
  }
}

console.log(addButton("Save"));
console.log(addButton(""));
console.log(addButton("Cancel"));
console.log(removeById("box"));
console.log(removeById("box"));
console.log(removeById("removable-note"));
console.log(removeById("heading"));