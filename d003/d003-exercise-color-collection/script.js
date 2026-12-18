const colors = [
  "red",
  "green",
  "blue",
  "yellow",
  "pink",
  "purple",
  "gray",
  "orange",
  "cyan",
  "white",
];
//////////////////////////////////////////////////////////
console.log("*** PRINT EACH COLOR ***");
colors
  .forEach(function (x) {
    console.log(x);
  });
//////////////////////////////////////////////////////////
console.log("*** USE SPLICE TO EXCLUDE LONG COLORS ***");
function colorLengthGreaterThanFour(x) {
  return x.length > 4;
}

const splicedColors = colors.slice();

for (let i = splicedColors.length - 1; i >= 0; i -= 1) {
  if (colorLengthGreaterThanFour(splicedColors[i])) {
    splicedColors.splice(i, 1);
  }
}
console.log(splicedColors);
//////////////////////////////////////////////////////////
console.log("*** USE FILTER TO EXCLUDE LONG COLORS ***");
const shortColors = colors
  .filter(function (x) {
    return colorLengthGreaterThanFour(x) === false;
  });

console.log(shortColors);
//////////////////////////////////////////////////////////
console.log("*** ALL COLORS ***");
console.log(colors);
//////////////////////////////////////////////////////////
console.log("*** ADD BLACK TO THE END ***");
shortColors.push("black");
console.log(shortColors);
//////////////////////////////////////////////////////////
console.log("*** ADD AQUA TO THE START ***");
shortColors.unshift("aqua");
console.log(shortColors);
//////////////////////////////////////////////////////////
console.log("*** COPY FIRST 3 ITEMS ***");
const selectedColors = shortColors.slice(0, 3);

selectedColors
  .forEach(function (x) {
    console.log(x);
  });
//////////////////////////////////////////////////////////
console.log("*** FIND COLOR PINK ***");
const colorPink = shortColors
  .find(function (x) {
    return x === "pink";
  });
console.log(colorPink);
//////////////////////////////////////////////////////////
console.log("*** GET INDEX GRAY ***");
const indexColorGray = shortColors
  .findIndex(function (x) {
    return x === "gray";
  });
console.log(indexColorGray);
//////////////////////////////////////////////////////////
console.log("*** TRUE IF ANY COLOR IS BLACK ***");
const hasColorBlack = shortColors
  .some(function (x) {
    return x === "black";
  });
console.log(hasColorBlack);
//////////////////////////////////////////////////////////
console.log("*** COPY & UPPERCASE ***");
const colorsUppercase = shortColors
  .map(function (x) {
    return x.toUpperCase();
  });
console.log(colorsUppercase);
//////////////////////////////////////////////////////////
console.log("*** COMMA & SPACE ***");
const selectedText = selectedColors
  .join(", ");
console.log(selectedText);

//////////////////////////////////////////////////////////
console.log("*** EXTRA RULES ***");
function findColor(list, name) {
  const normalizedName = name.toLowerCase();

  const found = list
    .find(function (x) {
      return x === normalizedName;
    });

  if (found === undefined) {
    return "not found";
  }

  return found;
}

function colorsLongerThan(list, length) {
  return list
    .filter(function (x) {
      return x.length > length;
    });
}

console.log(findColor(shortColors, "pink"));
console.log(findColor(shortColors, "Pink"));
console.log(findColor(shortColors, "brown"));
console.log(findColor([], "red"));
console.log(colorsLongerThan(colors, 5));
console.log(colorsLongerThan(colors, 6));
console.log(colorsLongerThan(shortColors, 4));