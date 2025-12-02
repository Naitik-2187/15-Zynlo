let cart = JSON.parse(localStorage.getItem("ZynloCartArrKey")) || [];
let totalprice = JSON.parse(localStorage.getItem("ZynloCartTotalPriceArrKey"));
let qtyarr = JSON.parse(localStorage.getItem("ZynloCartProductQty")) || [];

for (let i = 0; i < cart.length; i++) {
    qtyarr.push(1);
}

function rendercarthtml() {
    let htmlgenerate = "";
    let totalprice = 0;

    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];
        let qty = qtyarr[i];
        let name = item.name;
        let price = item.price;

        totalprice = totalprice + (price * qty);
        let innerhtml = `
            <div class="product">
                <img src="Assets/${name}.png" alt="${name}">
                <div class="product-info">
                    <span>${name}</span>
                    <p>$${price}</p>
                </div>
                <div class="quantity-control">
                    <button onclick="quantity(${i}, -1)">-</button>
                    <span>${qty}</span>
                    <button onclick="quantity(${i}, 1)">+</button>
                </div>
            </div>
        `;
        htmlgenerate += innerhtml;
    }

    document.querySelector(".my-cart").innerHTML = htmlgenerate;
    document.querySelector(".my-cart-total").innerHTML = totalprice;
    document.querySelector(".cart-badge").innerText = cart.length;

    localStorage.setItem("ZynloCartArrKey", JSON.stringify(cart));
    localStorage.setItem("ZynloCartTotalPriceArrKey", JSON.stringify(totalprice));
    localStorage.setItem("ZynloCartProductQty", JSON.stringify(qtyarr));
}

function quantity(i, qtychange) {
    if (qtychange == -1) {
        if (qtyarr[i] > 1) {
            qtyarr[i] -= 1;
        } else {
            cart.splice(i, 1);
        }
    } else if (qtychange == 1) {
        if (qtyarr[i] < 10) {
            qtyarr[i] += 1;
        }
    }
    rendercarthtml();
}
rendercarthtml();