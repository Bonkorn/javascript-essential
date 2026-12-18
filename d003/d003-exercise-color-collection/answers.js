//////////////////////////////////////////////////////////
console.log("*** ANSWER 1 ***");
let sizes = ["small", "large", "medium", "tiny"];

console.log("*** ORIGINAL CODE ***");
for (let index = 0; index < sizes.length; index += 1) {
    if (sizes[index].length > 4) {
        sizes.splice(index, 1);
        console.log("Now at: " + index)
        console.log(sizes);
    }
}

console.log("Result:")
console.log(sizes);
//////////////////////////////////////////////////////////
console.log("*** FIX CODE #1 ***");
sizes = ["small", "large", "medium", "tiny"];

for (let i = sizes.length - 1; i >= 0; i -= 1) {
    if (sizes[i].length > 4) {
        sizes.splice(i, 1);
        console.log("Now at: " + i)
        console.log(sizes);
    }
}

console.log("Result:")
console.log(sizes);
//////////////////////////////////////////////////////////
console.log("*** FIX CODE #2 ***");
sizes = ["small", "large", "medium", "tiny"];

const shortSizes = sizes.filter(function (x) {
    return x.length <= 4;
});

console.log("Result:")
console.log(shortSizes);
//////////////////////////////////////////////////////////
console.log("*** ANSWER 2 ***");
const palette = ["black", "white"];

const hasBlack = palette.some(function (color) {
  return color === "black";
});

console.log(hasBlack);

if (hasBlack === true) {
  console.log("Black is in the palette");
} else {
  console.log("No black");
}