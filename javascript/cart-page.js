document.addEventListener("DOMContentLoaded", function () {

let cartContainer = document.getElementById("cart-items");
let totalPrice = document.getElementById("cart-total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart(){

cartContainer.innerHTML = "";

let total = 0;

cart.forEach((item,index)=>{

total += item.price * item.quantity;

cartContainer.innerHTML += `

<div class="card mb-3">
<div class="row g-0 align-items-center">

<div class="col-md-2">
<img src="${item.image}" class="img-fluid rounded">
</div>

<div class="col-md-4">
<h6>${item.name}</h6>
<p>₹${item.price}</p>
</div>

<div class="col-md-3">

<button class="btn btn-sm btn-danger minus" data-index="${index}">-</button>

<span class="mx-2">${item.quantity}</span>

<button class="btn btn-sm btn-success plus" data-index="${index}">+</button>

</div>

<div class="col-md-2">
<strong>₹${item.price * item.quantity}</strong>
</div>

<div class="col-md-1">
<button class="btn btn-sm btn-dark remove" data-index="${index}">
<i class="bi bi-trash"></i>
</button>
</div>

</div>
</div>

`;

});

totalPrice.innerText = "₹" + total;

localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

}

displayCart();

cartContainer.addEventListener("click", function(e){

if(e.target.classList.contains("plus")){

let index = e.target.dataset.index;
cart[index].quantity += 1;
displayCart();

}

if(e.target.classList.contains("minus")){

let index = e.target.dataset.index;

if(cart[index].quantity > 1){
cart[index].quantity -= 1;
}

displayCart();

}

if(e.target.classList.contains("remove")){

let index = e.target.dataset.index;

cart.splice(index,1);

displayCart();

}

});

function updateCartCount(){

let count = 0;

cart.forEach(item=>{
count += item.quantity;
});

let cartCount = document.getElementById("cart-count");

if(cartCount){
cartCount.innerText = count;
}

}

});