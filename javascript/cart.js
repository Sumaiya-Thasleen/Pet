let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.querySelectorAll(".add-cart").forEach(button => {

button.addEventListener("click", function () {

let name = this.dataset.name;
let price = parseFloat(this.dataset.price);
let image = this.dataset.image;

let existingProduct = cart.find(item => item.name === name);

if(existingProduct){
existingProduct.quantity += 1;
}
else{
cart.push({
name:name,
price:price,
image:image,
quantity:1
});
}

localStorage.setItem("cart", JSON.stringify(cart));

this.innerText="Added to Cart";
this.classList.remove("btn-success");
this.classList.add("btn-secondary");

alert("Product added to cart");

updateCartCount();

});

});

function updateCartCount(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let totalItems = cart.reduce((sum,item)=>sum+item.quantity,0);

let cartCount = document.getElementById("cart-count");

if(cartCount){
cartCount.innerText = totalItems;
}

}

updateCartCount();