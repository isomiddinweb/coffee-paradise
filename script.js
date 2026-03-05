// Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
function showSlide(index){
  slides.forEach((s,i)=> s.classList.remove('active'));
  slides[index].classList.add('active');
}
setInterval(()=>{
  currentSlide++;
  if(currentSlide>=slides.length) currentSlide=0;
  showSlide(currentSlide);
},5000);

// Products Data: 10 tadan har biri
const products = [
  // Coffee
  {name:"Cappuccino",price:4.5,type:"coffee",img:"rasm/cofe/1.jpg"},
  {name:"Macchiato",price:5.0,type:"coffee",img:"rasm/cofe/2.jpg"},
  {name:"Espresso",price:4.0,type:"coffee",img:"rasm/cofe/3.jpg"},
  {name:"Latte",price:4.8,type:"coffee",img:"rasm/cofe/4.jpg"},
  {name:"Americano",price:3.5,type:"coffee",img:"rasm/cofe/1.jpg"},
  {name:"Mocha",price:5.2,type:"coffee",img:"rasm/cofe/2.jpg"},
  {name:"Flat White",price:4.7,type:"coffee",img:"rasm/cofe/3.jpg"},
  {name:"Irish Coffee",price:6.0,type:"coffee",img:"rasm/cofe/4.jpg"},
  {name:"Affogato",price:5.5,type:"coffee",img:"rasm/cofe/1.jpg"},
  {name:"Ristretto",price:4.3,type:"coffee",img:"rasm/cofe/2.jpg"},

  // Dessert
  {name:"Cheesecake",price:6.0,type:"dessert",img:"rasm/disert/1.jpg"},
  {name:"Brownie",price:4.0,type:"dessert",img:"rasm/disert/2.jpg"},
  {name:"Cupcake",price:3.5,type:"dessert",img:"rasm/disert/3.jpg"},
  {name:"Tiramisu",price:5.5,type:"dessert",img:"rasm/disert/4.jpg"},
  {name:"Macaron",price:3.0,type:"dessert",img:"rasm/disert/1.jpg"},
  {name:"Panna Cotta",price:4.5,type:"dessert",img:"rasm/disert/2.jpg"},
  {name:"Eclair",price:3.8,type:"dessert",img:"rasm/disert/3.jpg"},
  {name:"Donut",price:2.5,type:"dessert",img:"rasm/disert/4.jpg"},
  {name:"Chocolate Tart",price:5.0,type:"dessert",img:"rasm/disert/1.jpg"},
  {name:"Fruit Tart",price:4.2,type:"dessert",img:"rasm/disert/2.jpg"},

  // Tea
  {name:"Darjeeling Tea",price:3.5,type:"tea",img:"rasm/tea/1.jpg"},
  {name:"Earl Grey",price:3.0,type:"tea",img:"rasm/tea/2.jpg"},
  {name:"Green Tea",price:3.0,type:"tea",img:"rasm/tea/3.jpg"},
  {name:"Chamomile",price:2.8,type:"tea",img:"rasm/tea/4.jpg"},
  {name:"Peppermint",price:2.9,type:"tea",img:"rasm/tea/1.jpg"},
  {name:"Oolong",price:3.2,type:"tea",img:"rasm/tea/2.jpg"},
  {name:"Black Tea",price:3.1,type:"tea",img:"rasm/tea/3.jpg"},
  {name:"Jasmine Tea",price:3.3,type:"tea",img:"rasm/tea/4.jpg"},
  {name:"Rooibos",price:3.0,type:"tea",img:"rasm/tea/1.jpg"},
  {name:"Matcha",price:4.0,type:"tea",img:"rasm/tea/2.jpg"},
];

// Render function
const productList = document.getElementById('product-list');
function renderProducts(filterType="all", searchTerm=""){
  productList.innerHTML = "";
  const categories = ["coffee","dessert","tea"];
  categories.forEach(cat=>{
    const filtered = products.filter(p=>
      (filterType==="all" || p.type===filterType) &&
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).filter(p=>p.type===cat);

    if(filtered.length){
      const title = document.createElement('h2');
      title.className="category-title";
      title.textContent = cat.charAt(0).toUpperCase()+cat.slice(1);
      productList.appendChild(title);

      const container = document.createElement('div');
      container.className="product-container";

      filtered.forEach(p=>{
        const card = document.createElement('div');
        card.className="product-card";
        card.innerHTML=`
          <img src="${p.img}" alt="${p.name}">
          <h3>${p.name}</h3>
          <p>$${p.price}</p>
          <button onclick="addToCart('${p.name}',${p.price})">Add to Cart</button>
        `;
        container.appendChild(card);
      });

      productList.appendChild(container);
    }
  });
}

// Initial render
renderProducts();

// Category filter
document.getElementById('category-filter').addEventListener('change', e=>{
  renderProducts(e.target.value, document.getElementById('search').value);
});

// Search
document.getElementById('search').addEventListener('input', e=>{
  const cat = document.getElementById('category-filter').value;
  renderProducts(cat, e.target.value);
});

// Cart
let cart = [];
function addToCart(name,price){
  const exist = cart.find(i=>i.name===name);
  if(exist){ exist.qty++; } else { cart.push({name,price,qty:1}); }
  updateCart();
}
function updateCart(){
  const cartItems = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartTotal = document.getElementById('cart-total');

  cartItems.innerHTML = '';
  let total=0;
  cart.forEach(i=>{
    total+=i.price*i.qty;
    const div = document.createElement('div');
    div.className='cart-item';
    div.innerHTML=`${i.name} ($${i.price}) x ${i.qty} <button onclick="decreaseQty('${i.name}')">−</button> <button onclick="increaseQty('${i.name}')">+</button> <button onclick="removeItem('${i.name}')">❌</button>`;
    cartItems.appendChild(div);
  });
  cartCount.textContent = cart.reduce((a,i)=>a+i.qty,0);
  cartTotal.textContent=total.toFixed(2);
}

// Cart Buttons
document.getElementById('cart-btn').addEventListener('click', ()=>document.getElementById('cart-sidebar').classList.add('open'));
document.getElementById('close-cart').addEventListener('click', ()=>document.getElementById('cart-sidebar').classList.remove('open'));

function decreaseQty(name){
  const item = cart.find(i=>i.name===name);
  if(item.qty>1){ item.qty--; } else { cart = cart.filter(i=>i.name!==name); }
  updateCart();
}
function increaseQty(name){ const item=cart.find(i=>i.name===name); item.qty++; updateCart(); }
function removeItem(name){ cart = cart.filter(i=>i.name!==name); updateCart(); }