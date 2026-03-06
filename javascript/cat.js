document.addEventListener("DOMContentLoaded", function () {

let buttons = document.querySelectorAll(".add-cart");

buttons.forEach(function(button){

button.addEventListener("click", function(){

let card = this.closest(".product-card");

let name = card.querySelector(".product-name").innerText;
let price = card.querySelector(".product-price").innerText.replace("₹","");
let image = card.querySelector(".product-img").src;

let product = {
    name:name,
    price:parseFloat(price),
    image:image,
    quantity:1
};

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let existing = cart.find(item => item.name === name);

if(existing){
    existing.quantity += 1;
}else{
    cart.push(product);
}

localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

alert("Product added to cart");

});

});

function updateCartCount(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

cart.forEach(item=>{
    total += item.quantity;
});

let count = document.getElementById("cart-count");

if(count){
count.innerText = total;
}

}

updateCartCount();

});