const $=s=>document.querySelector(s),click=(s,f)=>$(s).onclick=f
const list='Nattkino Fiora Phase Mattehjelpern Kivra Moru Sundvik Pomodoro Orvene Mile Brasa Velnor Elvra Casa Tenvaerk Soniq SWD'.split(' '),client=['Mattehjelpern','SWD'],names={Phase:'Phase Shift',Mile:'Mile Club',Casa:'Casa Orlo',Orvene:'Orvène',Tenvaerk:'Tenværk',SWD:'Swann Developments'},title=n=>names[n]||n,types=['All','Posters','Logos','Banners','Client work'],type=n=>types['12133121312232333'[list.indexOf(n)]],match=n=>group==='All'||(group==='Client work'?client.includes(n):type(n)===group),kind=n=>client.includes(n)?'Client work':'Concept'
let current=0,group='All',pool=list,large=false,active
$('.stamp').style.clipPath='polygon('+Array.from({length:40},(_,i)=>[Math.cos(i*Math.PI/20),Math.sin(i*Math.PI/20)].map(x=>50+x*(i%2?42:50)+'%').join(' ')).join(',')+')'
const sets=[['Nattkino','Phase','Mile'],['Mile','Nattkino','Pomodoro'],['Phase','Pomodoro','Moru'],['Moru','Mile','Nattkino']]
function slide(d){current=(current+d+sets.length)%sets.length;$('#stack').innerHTML=sets[current].map(n=>'<button class="poster" onclick="show(\''+n+'\',list)"><img alt="'+title(n)+'" src="'+n+'.webp"></button>').join('');$('#dots').innerHTML=sets.map((_,i)=>'<button aria-label="Collection '+(i+1)+'" class="'+(current===i?'on':'')+'" onclick="slide('+(i-current)+')"></button>').join('')}
slide(0)
function filter(i){group=types[i];large=i!==0;$('#filters').innerHTML=types.map((t,j)=>'<button aria-pressed="'+(i===j)+'" class="'+(i===j?'active':'')+'" onclick="filter('+j+')">'+t+'</button>').join('');render()}
function render(){let subset=list.filter(match);$('#gallery').innerHTML=subset.slice(0,large?99:7).map(n=>'<button class="piece '+(type(n)==='Banners'?'wide':type(n)==='Logos'?'square':'tall')+'" onclick="show(\''+n+'\')"><div><img loading=lazy src="'+n+'.webp" alt="'+title(n)+'"></div><span class="row">'+title(n)+'<small>'+type(n).slice(0,-1)+(client.includes(n)?' · client work':' concept')+'</small></span></button>').join('');$('#more').hidden=group!=='All';$('#more').textContent=large?'Show fewer':'Show all '+list.length+' designs'}
filter(0);click('#more',()=>{large=!large;render();if(!large)$('#work').scrollIntoView()})
function show(n,items){pool=items||list.filter(match);active=pool.indexOf(n);$('#full').src=n+'.webp';$('#full').alt=title(n);$('#caption').textContent=title(n)+' · '+kind(n);if(!$('#viewer').open)$('#viewer').showModal()}
function move(d){show(pool[(active+d+pool.length)%pool.length],pool)}
click('#prev',()=>move(-1));click('#next',()=>move(1));document.onkeydown=e=>{if($('#viewer').open&&['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowLeft'?-1:1)}
document.querySelectorAll('dialog').forEach(el=>{el.querySelector('.close').onclick=()=>el.close();el.onclick=e=>{if(e.target===el&&e.clientX<el.getBoundingClientRect().left)el.close()}})
function menu(b){$('nav').classList.toggle('open',b);$('#menu').setAttribute('aria-expanded',b);$('#menu').textContent=b?'×':'☰'}
click('#menu',()=>menu(!$('nav').classList.contains('open')));click('nav',()=>menu(false))
const services=['YouTube thumbnail','Poster','Social media design','Banner','Logo or profile picture','Flyer or event graphic'],prices=[13,22,8,17,34,22],plans=['Custom quote','Basic','Standard','Premium'],cost=[0,17,34,69],features=['1 concept<br>1 revision<br>3 days<br>High-res PNG or JPG','2 concepts<br>3 revisions<br>2 days<br>PNG or JPG and print PDF','3 concepts<br>5 revisions<br>24 hours<br>Multiple formats']
$('#services').innerHTML=services.map((n,i)=>'<button onclick="order('+i+')">'+n+'<span>From €'+prices[i]+' ＋</span></button>').join('')
$('#packages').innerHTML=features.map((f,i)=>'<article><h3>'+plans[i+1]+'</h3><b>€'+cost[i+1]+'</b><p>'+f+'</p><button class="black" onclick="order(service.selectedIndex,'+(i+1)+')">Choose '+plans[i+1]+'</button></article>').join('')
$('#answers').innerHTML=[['How do I order?','Choose a service or package, fill in the short form and send it. You’ll get confirmation and pricing by email within 24 hours.'],['When do I pay?','Pay securely online by card after approving the first draft. Prices are in euro (EUR).'],['What counts as a revision?','One round of feedback on a draft. Group your changes to text, colors and images into one message.'],['Do you use AI?','Yes. I generate visuals with AI and refine the text, colors and layout by hand. You get finished files, without editable layers. Pieces marked concept are made for fictional brands to show what I can do; client work is marked separately.'],['Can I use the design commercially?','After payment, you can use it to promote your business, channel or event. You can’t resell the artwork itself as a product or template.'],['Can I send references?','Yes. Attach up to five images you have the rights to use in the order form, up to 8 MB combined.']].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')
const service=$('#service'),plan=$('#plan'),form=$('form'),review=$('#review')
;[services,plans].forEach((a,i)=>a.forEach(n=>[service,plan][i].add(new Option(n,n))))
function update(){$('#estimate').textContent=plan.selectedIndex?'€'+cost[plan.selectedIndex]+' per design':'From €'+prices[service.selectedIndex]}
function order(i=service.selectedIndex,j=plan.selectedIndex){menu(false);service.selectedIndex=i;plan.selectedIndex=j;update();review.hidden=true;form.hidden=false;$('#brief').showModal()}
document.querySelectorAll('.order').forEach(b=>b.onclick=()=>order());form.onchange=update
$('#deadline').min=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)
form.onsubmit=async e=>{e.preventDefault();const status=$('#status'),send=$('#send'),files=[...$('#refs').files]
 status.textContent=''
 if(files.length>5)return status.textContent='Max 5 reference images.'
 if(files.reduce((s,f)=>s+f.size,0)>8*1024*1024)return status.textContent='Images are too large. Max 8 MB total.'
 send.disabled=true;send.textContent='Sending…'
 try{const r=await fetch('/api/bestill',{method:'POST',body:new FormData(form)}),d=await r.json().catch(()=>({}))
  if(!r.ok||!d.ok)throw 0
  form.reset();form.hidden=true;review.hidden=false}
 catch{status.textContent='Something went wrong. Please try again in a moment.'}
 finally{send.disabled=false;send.textContent='Send order';update()}}
click('#again',()=>$('#brief').close())
