let sum = 0;

if (localStorage.getItem("cart")) {
    cart = JSON.parse(localStorage.getItem("cart"));
} else {
    window.location.href = "index.html";
    alert("Cart is empty! Redirecting back to shopping.");
    text = "Cart is empty! Redirecting back to shopping. ";
    document.getElementById("table-container").innerHTML = text;

}
if (localStorage.getItem("sum")) {
    sum = parseInt(localStorage.getItem("sum"));
}

let tbody = document.getElementById("tbody");

for (let id in cart) {
    let item = cart[id];

    let tr = document.createElement('tr')

    let title_td = document.createElement('td')
    title_td.textContent = item.title
    tr.appendChild(title_td)

    let price_td = document.createElement("td");
    price_td.textContent = item.price;
    tr.appendChild(price_td);

    let qty_td = document.createElement("td");
    qty_td.textContent = item.qty;
    tr.appendChild(qty_td);

    tbody.appendChild(tr)
}
let totalDiv = document.createElement("div");
totalDiv.style.marginTop = "10px";
totalDiv.style.fontWeight = "bold";
totalDiv.textContent = `Total: $${sum}`;

let buttons = document.getElementById("buttons");
buttons.parentNode.insertBefore(totalDiv, buttons);

let products_section = document.getElementById("products_section");
let productCards = products_section.querySelectorAll(".card");

productCards.forEach(card => {
    let btn = card.querySelector("button");
    let id = btn.dataset.id;

    if (!cart[id]) {
        card.remove();
    }
    else {
        card.querySelector(".overlay").remove();
        let footer = card.querySelector(".card-footer");
        let qtyInfo = document.createElement("p");
        qtyInfo.classList.add("mt-2");
        qtyInfo.textContent = `Quantity ordered: ${cart[id].qty}`;
        footer.appendChild(qtyInfo);
    }
});




