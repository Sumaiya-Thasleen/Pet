function sortPrice(order){

let products = [...document.querySelectorAll(".product-card")]

products.sort((a,b)=>{

let priceA = parseInt(a.dataset.price)
let priceB = parseInt(b.dataset.price)

return order==="high" ? priceB-priceA : priceA-priceB

})

let container = document.querySelector(".row.g-4")

container.innerHTML=""

products.forEach(p=>container.appendChild(p))

}