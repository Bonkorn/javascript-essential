# Color collection methods: my answers

## 1. For each task in Part 2, which method did you use, and what was the output?

| Task | Method | Output |
| --- | --- | --- |
| 1. pink | find | `pink` |
| 2. gray | findIndex | `4` |
| 3. black | some | `true` |
| 4. uppercase | map | `[ 'AQUA', 'RED', 'BLUE', 'PINK', 'GRAY', 'CYAN', 'BLACK']` |
| 5. one string | join | `aqua, red, blue` |

## 2. What was the output of the seven calls in "Extra rules"?
pink; pink; not found; not found; [ 'yellow', 'purple', 'orange' ]; []; [ 'black' ]

## 3. A classmate must remove every size with more than four characters from `sizes`. What does this code print? Which size is wrong, and why? Give two ways to fix it.
print: `[ 'large', 'tiny' ]`; `large` is wrong, when `splice` removes `small`, the `large` moves to index 0, and the loop iteration is at index 1, so it skipped index 0; fix #1: use `(let i = sizes.length - 1; i >= 0; i -= 1)`; fix #2: `const shortSizes = sizes.filter(function (x) { return x.length <= 4; });`

```js
const sizes = ["small", "large", "medium", "tiny"];

for (let index = 0; index < sizes.length; index += 1) {
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  }
}

console.log(sizes);
```


## 4. A classmate wants to print "Black is in the palette" when the palette has the color black. What does this code print? Why? Which method must they use?
print: `No black`; `filter` method return `[ 'black' ]`, its not a boolean and return false, so it does not fulfill `if (hasBlack === true)`, use `some` method, so it return a boolean (either true or false)
```js
const palette = ["black", "white"];

const hasBlack = palette.filter(function (color) {
  return color === "black";
});

if (hasBlack === true) {
  console.log("Black is in the palette");
} else {
  console.log("No black");
}
```

