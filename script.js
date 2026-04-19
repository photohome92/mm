
/* ================= CART ================= */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ================= PRODUCT DATABASE ================= */
const products = {

mirrorframes:{
name:"Mirror Frames",
price:2000,
desc:"Beautiful mirror frames that add elegance and style to any room. Perfect for your home or office!"
},

magicmirrorframes:{
name:"Magic Mirror Frames",
price:2000,
desc:"These frames are magical! Watch them change and transform your space in an instant."
},

whitemug:{
name:"White Mug",
price:799,
desc:"Classic, simple, and perfect for any drink. Enjoy your coffee or tea in a clean white mug every day!"
},

colourmug:{
name:"Colour Mug",
price:1099,
desc:"Add color to your day with vibrant mugs!"
},

heartmug:{
name:"Heart Mug",
price:1199,
desc:"Cute heart handle mug for love vibes!"
},

magicmug:{
name:"Magic Mug",
price:1199,
desc:"Watch design appear with hot liquid!"
},

shirtwhite:{
name:"White Shirt",
price:799,
desc:"Classic stylish white shirt."
},

shirtcolour:{
name:"Colour Shirt",
price:1499,
desc:"Bright stylish shirts for all occasions."
},

wallet:{
name:"Wallet",
price:1299,
desc:"Premium stylish wallet."
},

keyring:{
name:"Keyring",
price:499,
desc:"Custom stylish keyring."
}

};

/* ================= GET PRODUCT ================= */
let id = localStorage.getItem("product");

let p = products[id];

if(!p){
document.body.innerHTML = "<h2 style='text-align:center;margin-top:50px;color:red'>Product Not Found</h2>";
throw new Error("Invalid Product ID: " + id);
}

/* ================= SHOW DATA ================= */
document.getElementById("name").innerText = p.name;
document.getElementById("desc").innerText = p.desc;
document.getElementById("price").innerText = "Rs " + p.price;

/* ================= IMAGE SLIDER ================= */
let images = [
"images/"+id+"1.jpg",
"images/"+id+"2.jpg"
];

let index = 0;
let mainImg = document.getElementById("mainImg");

mainImg.src = images[index];

function nextImg(){
index = (index + 1) % images.length;
mainImg.src = images[index];
}

function prevImg(){
index = (index - 1 + images.length) % images.length;
mainImg.src = images[index];
}

/* ================= ADD TO CART ================= */
function addToCart(){

cart.push({
name:p.name,
price:p.price
});

localStorage.setItem("cart", JSON.stringify(cart));

alert("Added to cart 🛒");
}