const prices = [12, 5, 30, 8];

function collectBargains(prices, maxPrice) {
    const bargain = [];

    for (let i = 0; i < prices.length; i += 1) {
        if (maxPrice >= prices[i]) {
            bargain.push(prices[i]);
        }
    }

    return bargain;
}

console.log(collectBargains(prices, 10));
console.log(prices);
console.log(collectBargains([12, 5, 30, 8], 10));
console.log(collectBargains([12, 5, 30, 8], 12));
console.log(collectBargains([12, 5, 30, 8], 4));
console.log(collectBargains([], 10));