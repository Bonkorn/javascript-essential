function basicCalculator(firstNumber, secondNumber, operation) {
  const normalizedOperation = operation.toLowerCase();

  if (normalizedOperation == "add") {
    return firstNumber + secondNumber;
  }
  else if (normalizedOperation == "subtract") {
    return firstNumber - secondNumber;
  }
  else if (normalizedOperation == "multiply") {
    return firstNumber * secondNumber;
  }
  else if (normalizedOperation == "divide") {
    if (secondNumber != 0) {
      return firstNumber / secondNumber;
    }
    else {
      return "Cannot divide by zero"

    }
  }
  else if (normalizedOperation == "average") {
    return (firstNumber + secondNumber) / 2;
  }
  else {
    return "Unknown operation";
  }
}

console.log(basicCalculator(10, 5, "add")); // Expected: 15
console.log(basicCalculator(10, 5, "subtract")); // Expected: 5
console.log(basicCalculator(10, 5, "multiply")); // Expected: 50
console.log(basicCalculator(10, 5, "divide")); // Expected: 2
console.log(basicCalculator(10, 0, "divide")); // Expected: null
console.log(basicCalculator(10, 5, "power")); // Expected: null
console.log(basicCalculator(10, 5, "average"));
console.log(basicCalculator(10, 0, "average"));
console.log(basicCalculator(10, 0, "divide"));
console.log(basicCalculator(10, 5, "power"));
console.log(basicCalculator(10, 5, "Add"));