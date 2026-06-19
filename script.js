const products = [
{
id:1,
name:"Laptop",
price:60000,
category:"electronics",
icon:"💻",
rating:"★★★★☆"
},
{
id:2,
name:"Smartphone",
price:25000,
category:"electronics",
icon:"📱",
rating:"★★★★★"
},
{
id:3,
name:"Headphones",
price:3000,
category:"electronics",
icon:"🎧",
rating:"★★★★☆"
},
{
id:4,
name:"T-Shirt",
price:800,
category:"fashion",
icon:"👕",
rating:"★★★★☆"
},
{
id:5,
name:"Jeans",
price:1500,
category:"fashion",
icon:"👖",
rating:"★★★★★"
},
{
id:6,
name:"Sneakers",
price:2500,
category:"shoes",
icon:"👟",
rating:"★★★★☆"
},
{
id:7,
name:"Sports Shoes",
price:3500,
category:"shoes",
icon:"🥾",
rating:"★★★★★"
},
{
id:8,
name:"Watch",
price:4500,
category:"fashion",
icon:"⌚",
rating:"★★★★☆"
}
];

let cart = JSON.parse(localStorage.getItem("nextshopiee-cart")) || [];

const productContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortProducts = document.getElementById("sortProducts");

function displayProducts(items){

productContainer.innerHTML="";

items.forEach(product=>{

productContainer.innerHTML += `
<div class="card">
<div class="product-image">${product.icon}</div>

<div class="card-content">
<h3>${product.name}</h3>
<div class="rating">${product.rating}</div>
<div class="price">₹${product.price}</div>
<button onclick="addToCart(${product.id})">
Add To Cart
</button>
</div>
</div>
`;

});

}

displayProducts(products);

function addToCart(id){

const item = products.find(product=>product.id===id);

cart.push(item);

saveCart();

updateCart();

}

function updateCart(){

const cartItems=document.getElementById("cartItems");

cartItems.innerHTML="";

let total=0;

cart.forEach((item,index)=>{

total += item.price;

cartItems.innerHTML += `
<div class="cart-item">
<div>
<strong>${item.name}</strong>
<br>
₹${item.price}
</div>

<button onclick="removeItem(${index})">
Remove
</button>
</div>
`;

});

document.getElementById("cartCount").textContent = cart.length;
document.getElementById("totalPrice").textContent = total;

}

function removeItem(index){

cart.splice(index,1);

saveCart();

updateCart();

}

function saveCart(){

localStorage.setItem(
"nextshopiee-cart",
JSON.stringify(cart)
);

}

updateCart();

searchInput.addEventListener("input",filterAndSearch);
categoryFilter.addEventListener("change",filterAndSearch);
sortProducts.addEventListener("change",filterAndSearch);

function filterAndSearch(){

let filtered = [...products];

const search = searchInput.value.toLowerCase();

const category = categoryFilter.value;

if(category !== "all"){

filtered = filtered.filter(
item => item.category === category
);

}

filtered = filtered.filter(
item =>
item.name.toLowerCase().includes(search)
);

if(sortProducts.value === "low-high"){

filtered.sort((a,b)=>a.price-b.price);

}

if(sortProducts.value === "high-low"){

filtered.sort((a,b)=>b.price-a.price);

}

displayProducts(filtered);

}

document
.getElementById("cartToggle")
.addEventListener("click",()=>{

document
.getElementById("cartPanel")
.classList.add("active");

});

document
.getElementById("closeCart")
.addEventListener("click",()=>{

document
.getElementById("cartPanel")
.classList.remove("active");

});

document
.getElementById("clearCart")
.addEventListener("click",()=>{

cart=[];

saveCart();

updateCart();

});