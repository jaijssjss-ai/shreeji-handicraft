const names=['Blush Tulips','Sunflower Glow','Lavender Daisies','Festive Marigolds'],box=document.querySelector('dialog'),panel=document.querySelector('#content'),saved=new Set(JSON.parse(localStorage.getItem('shreeji')||'[]'))
document.querySelector('nav').onclick=e=>e.currentTarget.classList.remove('show')
function photo(i){return '<span class="photo" style="--pos:'+i%2*100+'% '+Math.floor(i/2)*100+'%"></span>'}
function render(){
document.querySelector('#grid').innerHTML=names.map((n,i)=>'<article><button style="width:100%" onclick="custom('+i+')">'+photo(i)+'<h3>'+n+'</h3><span class="muted">Request a quote</span></button><button class="fav '+(saved.has(i)?'on':'')+'" aria-label="Save '+n+'" aria-pressed="'+saved.has(i)+'" onclick="toggleGift('+i+')"><svg><use href="#heart"/></svg></button></article>').join('')
document.querySelector('.tools button').classList.toggle('on',!!saved.size)
}
function toggleGift(i){saved.has(i)?saved.delete(i):saved.add(i);localStorage.setItem('shreeji',JSON.stringify([...saved]));render()}
function wishlist(){
panel.innerHTML='<h2>Your wishlist</h2>'+([...saved].map(i=>'<div class="row"><button class="row" onclick="custom('+i+')">'+photo(i)+names[i]+'</button><button class="link" onclick="toggleGift('+i+');wishlist()">Remove</button></div>').join('')||'<p>Tap the heart on a gift to save it here.</p>')+'<a href="#collection" class="btn" onclick="box.close()">Explore gifts</a>'
box.showModal()
}
function custom(i){
const name=names[i]||'Custom gift'
panel.innerHTML='<h2>'+name+'</h2>'+(names[i]?'<div class="row">'+photo(i)+'<span class="muted">Design inspiration. Ask for current photos, pricing and availability.</span></div>':'<p>Describe your idea and ask Shreeji for a quote.</p>')+'<label>Gift details (optional)<textarea maxlength="600" rows="4" placeholder="Occasion, colours, budget, city and date…"></textarea></label><a class="btn" target="_blank" rel="noopener"><svg><use href="#chat"/></svg>Continue on WhatsApp</a>'
const field=panel.querySelector('textarea')
field.oninput=()=>panel.querySelector('a').href='https://wa.me/918963852150?text='+encodeURIComponent('Hi Shreeji Handicraft! I’m interested in '+name+'. Could you share photos, price and availability? '+field.value)
field.oninput();box.showModal()
}
render()
