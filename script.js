const products=[
{
id:1,
name:"Laptop",
price:60000,
category:"electronics",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
},
{
id:2,
name:"Smartphone",
price:25000,
category:"electronics",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
},
{
id:3,
name:"Headphones",
price:3000,
category:"electronics",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
},
{
id:4,
name:"T-Shirt",
price:800,
category:"fashion",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
},
{
id:5,
name:"Jeans",
price:1500,
category:"fashion",
image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
},
{
id:6,
name:"Sneakers",
price:2500,
category:"shoes",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},
{
id:7,
name:"Sports Shoes",
price:3500,
category:"shoes",
image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
},
{
id:8,
name:"Watch",
price:4500,
category:"fashion",
image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d"
}
];

let cart=[];

function displayProducts(items){
const container=document.getElementById("productContainer");

container.innerHTML="";

items.forEach(product=>{
container.innerHTML+=`
<div class="card">
<img src="${product.image}">
<div class="card-content">
<h3>${product.name}</h3>
<p class="price">₹${product.price}</p>
<button onclick="addToCart(${product.id})">Add To Cart</button>
</div>
</div>
`;
});
}

displayProducts(products);

function addToCart(id){

const item=products.find(product=>product.id===id);

cart.push(item);

updateCart();
}

function updateCart(){

const cartItems=document.getElementById("cartItems");

cartItems.innerHTML="";

let total=0;

cart.forEach((item,index)=>{

total+=item.price;

cartItems.innerHTML+=`
<div class="cart-item">
<span>${item.name} - ₹${item.price}</span>
<button onclick="removeItem(${index})">Remove</button>
</div>
`;
});

document.getElementById("totalPrice").innerText=total;
document.getElementById("cartCount").innerText=cart.length;
}

function removeItem(index){

cart.splice(index,1);

updateCart();
}

function filterProducts(category){

if(category==="all"){
displayProducts(products);
}
else{
const filtered=products.filter(product=>product.category===category);
displayProducts(filtered);
}
}

document.getElementById("searchInput").addEventListener("keyup",function(){

const value=this.value.toLowerCase();

const filtered=products.filter(product=>
product.name.toLowerCase().includes(value)
);

displayProducts(filtered);

});