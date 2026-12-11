const priceItem = [12, 24, 36, 60];

function checkBudget(priceItem, maxPrice) {
    const budgetsCheck = [];

    for (let i = 0; i < priceItem.length; i += 1) {
        if (maxPrice >= priceItem[i]) {
            budgetsCheck.push(priceItem[i]);
        }
    }

    return budgetsCheck;
}

console.log(checkBudget(priceItem, 16));
console.log(checkBudget(priceItem, 64));
console.log(checkBudget(priceItem, 48));
console.log(checkBudget(priceItem, 32));