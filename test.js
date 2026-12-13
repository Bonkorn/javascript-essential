function calculateCartTotal(prices) {
  if (prices === []) {
    return null;
  }

  let subtotal = 0;
  for (let index = 0; index < prices.length; index += 1) {
    subtotal = subtotal + prices[index];
  }

  if (subtotal >= 50) {
    return subtotal;
  }

  return subtotal + 5;
}

console.log(calculateCartTotal([]))