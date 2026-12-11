function calculateMemberTotal(unitPrice, quantity, isMember) {
  if (quantity <= 0) {
    return null;
  }

  if (quantity >= 10) {
    unitPrice -= 1;
  }

  if (!isMember && unitPrice * quantity < 50) {
    // is not member AND spend below 50
    // THIS WORKS TOO: (isMember || unitPrice * quantity >= 50) is member OR spend 50 or above
    return unitPrice * quantity + 5;
  }
  else {
    return unitPrice * quantity;
  }
}

console.log(calculateMemberTotal(12, 3, false));
console.log(calculateMemberTotal(12, 3, true));
console.log(calculateMemberTotal(12, 0, true));
console.log(calculateMemberTotal(6, 9, false));
console.log(calculateMemberTotal(6, 10, false));
console.log(calculateMemberTotal(5, 10, false));
console.log(calculateMemberTotal(5, 10, true));