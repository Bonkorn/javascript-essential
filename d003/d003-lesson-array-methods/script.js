const cart = [{ productName: "notebook", originalPrice: 12 },
{ productName: "pen", originalPrice: 5 },
{ productName: "bag", originalPrice: 30 },
{ productName: "pencil", originalPrice: 8 }];

function makeSaleCart(cart, discount) {
    if (cart.length === 0) {
        console.log([]);
        return [];
    }

    const cartDiscounted = cart
        .map(function (x) {
            if (discount >= x.originalPrice) {
                return { productName: x.productName, originalPrice: 0 };
            } else {
                return { productName: x.productName, originalPrice: x.originalPrice - discount };
            }
        })

    // console.log(cartDiscounted);

    const showShorten = cartDiscounted
        .map(function (x) {
            return `${x.productName} ${x.originalPrice}`;
        })
        .join(", ");

    console.log(showShorten);

    return cartDiscounted;
}

makeSaleCart(cart, 1) // notebook 11, pen 4, bag 29, pencil 7
makeSaleCart(cart, 6) // notebook 6, pen 0, bag 24, pencil 2
makeSaleCart(cart, 0) // notebook 12, pen 5, bag 30, pencil 8
makeSaleCart([], 6) // []