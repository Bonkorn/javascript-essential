# DOM manipulation challenge: my answers

## 1. After Part 1, what does the Console show for the elements that you logged? What does the Elements panel show inside `<div id="container">`?
print: `<h1 id="heading">DOM Manipulation Challenge</h1>`; `<p id="description">Use JavaScript to modify this webpage</p>`; `<div id="box" class="is-blue">Box</div>`; `<div id="container">...</div>`; `<p id="removable-note">Remove this note with JavaScript.</p>`; elements inside the panel: `<div id="box" class="is-blue">Box</div>`; `<button type="button">Click Me</button>`

## 2. What was the output of the seven calls in "Extra rules"? What does the page show after them?
print: `Save > 2`; ` > 2`; `Cancel > 3`; `box > true`; `box > false`; `removable-note > false`; `heading > true`; page removed: `"DOM..."` heading, `"Remove..."` text, the box; page added: `"Save"` & `"Cancel"` buttons

## 3. A classmate wants to turn the box blue. The CSS has the rule `#box.is-blue { background: blue; }`. The box stays red, and the Console shows no error. Why? What do they change?
it was technically added as `class=".is-blue"` in html, but in css, using `.is-blue` would already select `class="is-blue"`, not `class=".is-blue"`; fix: change `(".is-blue")` to `("is-blue")`
```js
const box = document.querySelector("#box");
box.classList.add(".is-blue");
```


## 4. A classmate wants to remove the note `<p id="removable-note">`. What happens when this code runs? Why? What do they change?
print: `TypeError: notes.remove is not a function`; `querySelectorAll` select all `note` with the matching element, and `.remove` dont work in `querySelectorAll`; fix: change `querySelectorAll` to `querySelector` to select a `note` with the matching element
```js
const notes = document.querySelectorAll("#removable-note");
notes.remove();
```


## 5. A classmate writes this code to change the heading `<h1 id="heading">`. What does the Console show? Why? What do they change?
print: `TypeError: Cannot set properties of null (setting 'textContent')`; it select the `heading` elements instead of elements with `id="heading"`; fix: change `("heading")` to `("#heading")`
```js
const heading = document.querySelector("heading");
heading.textContent = "DOM Manipulation Challenge";
```

