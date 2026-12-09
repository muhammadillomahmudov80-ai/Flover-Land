const products = [
  {id:1,name:'Qizil atirgullar buketi',category:'Romantik',price:250000,image:'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=700&q=85'},
  {id:2,name:'Pushti bazm buketi',category:'Bayram',price:320000,image:'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=700&q=85'},
  {id:3,name:'Zamonaviy oq buket',category:'Sof gullar',price:290000,image:'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=700&q=85'},
  {id:4,name:'Bahor marvaridi',category:'Bayram',price:180000,image:'https://images.unsplash.com/photo-1455656678494-4d1b5f3e7ad4?auto=format&fit=crop&w=700&q=85'},
  {id:5,name:'Lola va romashka',category:'Sof gullar',price:210000,image:'assets/lola-romashka.jpg'},
  {id:6,name:'Muhabbat ruhi',category:'Romantik',price:350000,image:'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=700&q=85'},
  {id:7,name:'Sariq quyosh buketi',category:'Bayram',price:195000,image:'assets/sariq-quyosh.jpg'},
  {id:8,name:'Nafis pushti buket',category:'Romantik',price:275000,image:'https://images.unsplash.com/photo-1596438459194-f275f413d6ff?auto=format&fit=crop&w=700&q=85'}
];

let cart=[];
let activeCategory='Hammasi';
const formatPrice=value=>new Intl.NumberFormat('uz-UZ').format(value)+' so‘m';

const loginForm=document.getElementById('loginForm');
const phone=document.getElementById('phone');
phone.addEventListener('input',()=>{phone.value=phone.value.replace(/\D/g,'').slice(0,9)});
loginForm.addEventListener('submit',event=>{
  event.preventDefault();
  if(phone.value.length!==9){document.getElementById('phoneError').textContent='Iltimos, 9 ta raqam kiriting';return}
  document.getElementById('phoneError').textContent='';
  document.getElementById('loginView').classList.add('hidden');
  document.getElementById('shopView').classList.remove('hidden');
  window.scrollTo(0,0);
});

function renderProducts(){
  const query=document.getElementById('searchInput').value.trim().toLowerCase();
  const filtered=products.filter(p=>(activeCategory==='Hammasi'||p.category===activeCategory)&&p.name.toLowerCase().includes(query));
  document.getElementById('productGrid').innerHTML=filtered.map(p=>`<article class="product-card">
    <img src="${p.image}" alt="${p.name}" loading="lazy">
    <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3>
      <div class="product-bottom"><strong class="price">${formatPrice(p.price)}</strong><button class="add-btn" data-id="${p.id}" aria-label="${p.name}ni savatchaga qo‘shish">+</button></div>
    </div></article>`).join('')||'<p>Hech narsa topilmadi</p>';
}

document.getElementById('searchInput').addEventListener('input',renderProducts);
document.getElementById('filters').addEventListener('click',e=>{
  if(e.target.tagName!== 'BUTTON')return;
  document.querySelectorAll('#filters button').forEach(b=>b.classList.remove('active'));
  e.target.classList.add('active');activeCategory=e.target.dataset.category;renderProducts();
});
document.getElementById('productGrid').addEventListener('click',e=>{
  if(!e.target.classList.contains('add-btn'))return;
  const product=products.find(p=>p.id===Number(e.target.dataset.id));cart.push(product);updateCart();showToast();
});

function updateCart(){
  document.getElementById('cartCount').textContent=cart.length;
  document.getElementById('cartItems').innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-item"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><span>${formatPrice(p.price)}</span></div><button class="remove-btn" data-index="${i}" aria-label="O‘chirish">×</button></div>`).join(''):'<p>Savatcha bo‘sh</p>';
  const total=cart.reduce((sum,p)=>sum+p.price,0);
  document.getElementById('cartTotal').textContent=formatPrice(total);
  document.getElementById('paymentAmount').value=formatPrice(total);
}
function showToast(){const toast=document.getElementById('toast');toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1800)}

const modal=document.getElementById('cartModal');
document.getElementById('cartButton').addEventListener('click',()=>{modal.classList.add('open');modal.setAttribute('aria-hidden','false')});
document.getElementById('closeModal').addEventListener('click',closeModal);document.querySelector('.modal-backdrop').addEventListener('click',closeModal);
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
document.getElementById('cartItems').addEventListener('click',e=>{if(e.target.classList.contains('remove-btn')){cart.splice(Number(e.target.dataset.index),1);updateCart()}});
document.getElementById('paymentButton').addEventListener('click',()=>{modal.classList.add('open');modal.setAttribute('aria-hidden','false')});

document.getElementById('paymentMethod').addEventListener('change',e=>{
  document.getElementById('cardFields').classList.toggle('hidden',e.target.value==='Naqd pul');
});

document.getElementById('cardNumber').addEventListener('input',e=>{
  e.target.value=e.target.value.replace(/\D/g,'').slice(0,16);
});

document.getElementById('checkoutButton').addEventListener('click',()=>{
  if(!cart.length){showToast();return}
  const name=document.getElementById('customerName').value.trim();
  const phone=document.getElementById('customerPhone').value.trim();
  const payment=document.getElementById('paymentMethod').value;
  const card=document.getElementById('cardNumber').value.trim();
  if(!name||!phone){alert('Iltimos, ism va telefon raqamingizni kiriting.');return}
  if(payment==='Karta orqali'&&card.length!==16){alert('Iltimos, 16 xonali karta raqamini kiriting.');return}
  alert(`Rahmat, ${name}!\nTo‘lov summasi: ${document.getElementById('paymentAmount').value}\nTo‘lov usuli: ${payment}\nBuyurtmangiz qabul qilindi.`);
});
renderProducts();
updateCart();
