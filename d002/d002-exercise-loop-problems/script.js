function sumArray(numbers) {
    let numbersTotal = 0;

    for (let i = 0; i < numbers.length; i += 1) {
        if (typeof (numbers[i]) == "number") {
            numbersTotal += numbers[i];
        }
    }

    return numbersTotal;
}

function sumEvenNumbers(numbers) {
    let numbersEvenTotal = 0;

    for (let i = 0; i < numbers.length; i += 1) {
        if (typeof (numbers[i]) == "number" && numbers[i] % 2 == 0) {
            numbersEvenTotal += numbers[i];
        }
    }

    return numbersEvenTotal;
}

function concatenateStrings(strings) {
    let stringsConcat = "";

    for (let i = 0; i < strings.length; i += 1) {
        stringsConcat += strings[i];
        if (i < strings.length - 1) {
            stringsConcat += " ";
        }
    }

    return stringsConcat;
}

function countSpecificLetterFrequency(letters, specificLetter) {
    if (typeof (specificLetter) != "string") {
        return null;
    }

    let specificLetterCount = 0;

    for (let i = 0; i < letters.length; i += 1) {
        if (letters[i] == specificLetter) {
            specificLetterCount += 1;
        }
    }

    return specificLetterCount;
}

console.log("*** Required tests: ***");
console.log(sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 55
console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 30
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"])); // HelloWorldinJavaScript
console.log(
    countSpecificLetterFrequency(["a", "b", "a", "c", "b", "a", "d"], "a"),
); // 3
console.log(sumArray([]));
console.log(sumEvenNumbers([1, 3, 5]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["b", "c"], "a"));


console.log("*** Extra rules: ***");
console.log(sumArray([1, "2", 3]));
console.log(sumArray(["a", "b"]));
console.log(sumEvenNumbers([2, "4", 6]));
console.log(sumEvenNumbers([-4, 3, "8"]));
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"]));
console.log(concatenateStrings(["one"]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["a", "b", "a"], 1));
console.log(countSpecificLetterFrequency([], "a"));