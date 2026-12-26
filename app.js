// بيانات تجريبية للعرض فقط — استبدلها بمنتجات دندش وأسعارها قبل الإطلاق.
const products=[
{id:1,name:'DANDSH Jacket',category:'جاكيتات',price:5450,sizes:['M','L','XL','XXL'],symbol:'🧥',color:'أسود'},
{id:2,name:'LV Jacket',category:'جاكيتات',price:5900,sizes:['L'],symbol:'🧥',color:'كحلي'},
{id:3,name:'Balenciaga Hoodie',category:'هوديز',price:5450,sizes:['M','XL'],symbol:'🥼',color:'أسود'},
{id:4,name:'D&G Style',category:'هوديز',price:7450,sizes:['L','XL','XXL'],symbol:'👕',color:'أبيض'}
];
let cart=[];
const $=s=>document.querySelector(s);
function renderProducts(filter='الكل'){$('#products').innerHTML=products.filter(p=>filter==='الكل'||p.category===filter).map(p=>`<article class="product-card" data-id="${p.id}"><div class="product-art">${p.symbol}</div><div class="product-info"><h3>${p.name}</h3><p>${p.color} · المقاسات: ${p.sizes.join(' / ')}</p><div class="price">${p.price.toLocaleString('en-US')} جنيه</div><span class="tag">${p.category}</span></div></article>`).join('');document.querySelectorAll('.product-card').forEach(el=>el.onclick=()=>addToCart(Number(el.dataset.id)));}
function addToCart(id){const p=products.find(x=>x.id===id);const size=p.sizes[0];const found=cart.find(x=>x.id===id&&x.size===size);if(found)found.qty++;else cart.push({...p,size,qty:1});renderCart();openCart();}
function renderCart(){$('#cartCount').textContent=cart.reduce((n,x)=>n+x.qty,0);$('#cartItems').innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><div class="cart-thumb">${x.symbol}</div><div><strong>${x.name}</strong><p>المقاس: ${x.size}</p><p>${x.price.toLocaleString('en-US')} جنيه × ${x.qty}</p></div></div>`).join(''):'<p>السلة فارغة حاليًا.</p>';$('#cartTotal').textContent=cart.reduce((n,x)=>n+x.price*x.qty,0).toLocaleString('en-US')+' جنيه';}
function openCart(){$('#cartDrawer').classList.add('open');$('#scrim').classList.add('show');$('#cartDrawer').setAttribute('aria-hidden','false')}
function closeCart(){$('#cartDrawer').classList.remove('open');$('#scrim').classList.remove('show');$('#cartDrawer').setAttribute('aria-hidden','true')}
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderProducts(b.dataset.filter)});
$('#cartBtn').onclick=openCart;$('#closeCart').onclick=closeCart;$('#scrim').onclick=closeCart;
$('#checkoutBtn').onclick=()=>{if(!cart.length){alert('السلة فارغة');return;}const lines=cart.map(x=>`${x.name} - مقاس ${x.size} - ${x.qty} قطعة - ${x.price} جنيه`).join('%0A');const total=cart.reduce((n,x)=>n+x.price*x.qty,0);const msg=`طلب جديد من تطبيق DANDSH%0A${lines}%0Aالإجمالي: ${total} جنيه`;window.open('https://wa.me/201226891912?text='+msg,'_blank');};
renderProducts();renderCart();
