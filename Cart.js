window.cart = [];

function addToCart(product) {
    window.cart.push(product);
    renderCart();
}

function renderCart() {

    let container = document.getElementById("cart-items");
    let totalEl = document.getElementById("cart-total");

    container.innerHTML = "";

    if (window.cart.length === 0) {
        container.innerHTML = "<p>Cart is empty</p>";
        totalEl.innerText = 0;
        return;
    }

    let total = 0;

    window.cart.forEach((item, index) => {

        total += Number(item.price);

        let div = document.createElement("div");
        div.style.marginBottom = "10px";

        div.innerHTML = `
            <small><b>${item.name}</b></small><br>
            ₹${item.price}
            <button onclick="removeItem(${index})" class="btn btn-xs btn-danger pull-right">X</button>
            <hr>
        `;

        container.appendChild(div);
    });

    totalEl.innerText = total;
}

function removeItem(index) {
    window.cart.splice(index, 1);
    renderCart();
}

function proceedCheckout() {
    alert("Proceeding to checkout...\nItems: " + window.cart.length);
}

document.addEventListener("DOMContentLoaded", function () {

    let buttons = document.querySelectorAll(".add-to-cart");

    buttons.forEach(button => {
        button.addEventListener("click", function () {

            let product = {
                name: this.getAttribute("data-name"),
                price: this.getAttribute("data-price"),
                image: this.getAttribute("data-img")
            };

            addToCart(product);
        });
    });
});