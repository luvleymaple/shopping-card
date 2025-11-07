let count = 0;
let sum = 0;
let cart = {};

if (localStorage.getItem("count")) {
    count = parseInt(localStorage.getItem("count"));
}
if (localStorage.getItem("sum")) {
    sum = parseInt(localStorage.getItem("sum"));
}
if (localStorage.getItem("cart")) {
    cart = JSON.parse(localStorage.getItem("cart"));
}


updateCart();

let btns = document.querySelectorAll(".products button");
for (let i = 0; i < btns.length; i++) {
    let btn = btns[i];
    btn.addEventListener("click", add);
}

const clearBtn = document.getElementById("clear-cart-btn");
if (clearBtn) {
    clearBtn.addEventListener("click", clearCart);
}

function add(event) {
    let price = Number(event.target.dataset.price);
    let title = event.target.dataset.title;
    let id = event.target.dataset.id;

    if (id in cart) {
        cart[id].qty++;
        console.log(cart);
    } else {
        let cartItem = {
            title: title,
            price: price,
            qty: 1
        };
        cart[id] = cartItem;
    }
    count++;
    sum += price;

    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("count", count);
    localStorage.setItem("sum", sum);
    updateCart();
}


function clearCart() {

    localStorage.removeItem("cart");
    localStorage.removeItem("count");
    localStorage.removeItem("sum");


    count = 0;
    sum = 0;
    cart = {};

    updateCart();

    console.log("Cart cleared!");
}

function updateCart() {
    document.getElementById("sum").textContent = sum;
    document.getElementById("count").textContent = count;

    const badge = document.getElementById("count");
    if (count > 0) {
        badge.classList.remove('bg-secondary');
        badge.classList.add('bg-dark');
    } else {
        badge.classList.remove('bg-dark');
        badge.classList.add('bg-secondary');
    }
}