const icons={
 bag:'<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 minus:'<path d="M5 12h14"/>',
 burger:'<path d="M3 10c0-5 4-8 9-8s9 3 9 8H3Zm0 5h18M4 19h16M3 12h18"/>',
 chicken:'<path d="M8 15c-5-4-2-10 3-12 5-2 10 0 10 5 0 5-6 8-10 8l-3-1Zm0 0-3 3c-3-1-4 3-1 4 2 1 3-1 3-2l4-4"/>',
 dessert:'<path d="M6 11h12l-2 10H8L6 11Zm-1 0c0-3 3-3 4-4-2-2 2-4 5-5-1 3 5 3 4 6 3 1 3 3 2 3H5Z"/>',
 drink:'<path d="m6 8 2 13h8l2-13H6Zm-1 0h14M13 8l2-6h5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 rotate:'<path d="M20 8a9 9 0 1 0 1 7M20 3v6h-6"/>',
 tag:'<path d="M3 4h8l10 10-7 7L3 10V4Z"/><circle cx="7.5" cy="8" r="1"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="white"/><circle cx="15" cy="17" r="2" fill="white"/>'
};
const icon=(n,s=20)=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[n]||'')+'</svg>';
const arches='<svg class="arches" viewBox="0 0 54 48" aria-hidden="true"><path fill="#ffbc0d" d="M27 46C25 23 23 5 17 5S8 22 8 46H0C0 18 7 0 17 0c5 0 9 7 10 18C29 7 33 0 38 0c10 0 16 18 16 46h-8C46 22 43 5 38 5s-9 18-11 41Z"/></svg>';
const products=[
 {id:'bigmac',name:'Big Mac™',cat:'Burgers',price:6.90,desc:'Deux steaks hachés, du cheddar, de la salade, des oignons, des cornichons et la célèbre sauce Big Mac™, dans un pain au sésame à trois étages.',options:['À la recette originale','Sans cornichons','Sans oignons','Sans salade'],short:'Le burger culte à deux étages et à la sauce iconique.'},
 {id:'bigtasty',name:'Big Tasty™',cat:'Burgers',price:8.50,desc:'Un steak haché de bœuf, du cheddar blanc fondu, des tomates, de la salade, des oignons et une sauce au goût grillé.',options:['À la recette originale','Sans tomates','Sans oignons','Sans salade'],short:'Un steak généreux, du cheddar et une sauce au goût grillé.'},
 {id:'mcchicken',name:'McChicken™',cat:'Burgers',price:6.50,desc:'Du poulet pané croustillant, de la salade et une sauce légèrement citronnée dans un pain moelleux.',options:['À la recette originale','Sans salade','Sans sauce'],short:'Poulet croustillant, salade et sauce légèrement citronnée.'},
 {id:'nuggets',name:'Chicken McNuggets™',cat:'Chicken',price:5.90,desc:'Des morceaux de filet de poulet panés et croustillants, à savourer avec une sauce au choix.',options:['6 pièces · Sauce barbecue','6 pièces · Sauce curry','6 pièces · Sauce aigre-douce'],short:'Six bouchées de poulet pané et croustillant.'},
 {id:'mcflurry',name:'McFlurry® Daim',cat:'Desserts',price:4.20,desc:'Un dessert glacé à base de lait saveur vanille, accompagné de morceaux de Daim au caramel et au chocolat au lait.',options:['Daim','M&M’s®','KitKat Ball®'],short:'Glace vanille et éclats gourmands de Daim.'},
 {id:'coke',name:'Coca-Cola®',cat:'Boissons',price:2.90,desc:'La boisson pétillante Coca-Cola®, servie fraîche.',options:['Moyen','Grand'],short:'La boisson pétillante classique, servie fraîche.'},
 {id:'fries',name:'Frites',cat:'Accompagnements',price:3.10,desc:'Des frites de pommes de terre dorées et salées.',options:['Moyennes','Grandes'],short:'Des frites dorées et légèrement salées.'},
 {id:'menu',name:'Menu Big Mac™',cat:'Menus',price:10.90,desc:'Le Big Mac™ accompagné de frites et d’une boisson au choix.',options:['Frites · Coca-Cola®','Frites · Coca-Cola® sans sucres','Frites · Eau'],short:'Le Big Mac™, des frites et une boisson.'}
];
const categories=['Tout voir','Burgers','Menus','Chicken','Accompagnements','Desserts','Boissons'];
const catIcons=['grid','burger','burger','chicken','sliders','dessert','drink'];
const money=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=id=>products.find(p=>p.id===id);
products.forEach(p=>{p.variants=p.options.map((option,i)=>({
 id:p.id+'|'+i, option, model:p.id+(i?'-'+i:''), price:p.price+(((p.id==='coke'&&option==='Grand')||(p.id==='fries'&&option==='Grandes'))?.70:0),
 available:true, materials:p.cat, color:'#ffbc0d', description:p.desc
}))});
const variantFor=(id,option)=>get(id)?.variants.find(v=>v.option===option)||get(id)?.variants[0];
const modelFor=(id,option)=>variantFor(id,option)?.model||id;
const img=(id,cls='')=>'<img class="'+cls+'" src="/assets/'+id+'.png" alt="" loading="lazy">';
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
let cart=read('mc-cart',[]), profile=read('mc-profile',null), category='Tout voir', query='', slide=0, heroIndex=0, toastTimer, editing=null;
cart=Array.isArray(cart)?cart.filter(x=>get(x.id)&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99&&get(x.id).options.includes(x.option)):[];
const save=()=>localStorage.setItem('mc-cart',JSON.stringify(cart));
const count=()=>cart.reduce((a,x)=>a+x.qty,0);
const price=(p,option,offer=false)=>Math.round((variantFor(p.id,option)?.price??p.price)*(offer ? .9 : 1)*100)/100;
const total=()=>cart.reduce((a,x)=>a+price(get(x.id),x.option,x.offer)*x.qty,0);
const app=document.querySelector('#app');
function header(){
 let path=location.pathname;
 return '<header><div class="navwrap"><a class="brand" href="/" aria-label="McDonald’s, accueil">'+arches+'<span>McDonald’s</span></a><nav aria-label="Navigation principale"><a class="'+(path==='/'?'active':'')+'" href="/">Accueil</a><a class="'+(path==='/menu'?'active':'')+'" href="/menu">Notre menu</a><a class="'+(path==='/offres'?'active':'')+'" href="/offres">Offres</a></nav><div class="navactions"><a class="account" href="/compte">'+icon('user')+'<span>Mon compte</span></a><a class="cartlink" href="/panier">'+icon('bag')+'<span>Panier</span><b id="count">'+count()+'</b></a></div></div></header>';
}
function footer(){return '<footer><div class="wrap foot"><a class="brand" href="/">'+arches+'<span>McDonald’s</span></a><span>Démo de commande · Prix indicatifs</span><a href="/menu">Notre menu</a></div></footer>'}
function hero(){
 let p=products[[0,1,2][heroIndex]];
 return '<section class="hero"><div class="heroin wrap"><div class="herocopy"><div class="eyebrow light"><span class="spark">✦</span> LES INCONTOURNABLES</div><h1>'+(heroIndex===0?'Le goût qui<br><em>fait légende.</em>':heroIndex===1?'La gourmandise<br><em>en grand.</em>':'Le croustillant<br><em>qui régale.</em>')+'</h1><p>Découvrez le '+p.name+' et composez votre commande à votre façon.</p><div class="heroactions"><a class="btn yellow" href="/produit/'+p.id+'">Découvrir le '+p.name.replace('™','')+' '+icon('arrow')+'</a><a class="herolink" href="/menu">Voir le menu</a></div><div class="slider"><button data-slide="-1" aria-label="Produit précédent">‹</button><span>0'+(heroIndex+1)+'</span><div class="track"><i style="width:'+((heroIndex+1)/3*100)+'%"></i></div><span>03</span><button data-slide="1" aria-label="Produit suivant">›</button></div></div><div class="herostage"><div class="sun"></div><div class="heroobject scene" data-model="'+p.id+'" tabindex="0" aria-label="Visualiseur 3D de '+p.name+'. Utilisez les flèches pour tourner.">'+img(p.id+'-hero','fallback')+'<canvas></canvas></div><div class="scenehint">'+icon('rotate',15)+' Glissez pour tourner</div></div></div></section>';
}
function catalog(home=false){
 let list=products.filter(p=>(category==='Tout voir'||p.cat===category)&&(!query||(p.name+' '+p.desc).toLowerCase().includes(query.toLowerCase())));
 return '<section class="catalog wrap"><div class="sectiontop"><div><div class="eyebrow red">À DÉCOUVRIR</div><h2>'+(home?'À la carte':'Notre menu')+'</h2></div><label class="search">'+icon('search',19)+'<input id="search" placeholder="Rechercher un produit" value="'+esc(query)+'" aria-label="Rechercher un produit"></label></div><div class="filters" aria-label="Catégories">'+categories.map((c,i)=>'<button data-cat="'+c+'" class="filter '+(category===c?'selected':'')+'">'+icon(catIcons[i],19)+c+'</button>').join('')+'</div><div class="grid" id="grid">'+(list.length?list.map(card).join(''):'<p>Aucun produit trouvé.</p>')+'</div></section>';
}
function card(p){return '<article class="card"><a class="cardimg" href="/produit/'+p.id+'">'+img(p.id)+'<span class="chip">'+p.cat+'</span></a><div class="cardbody"><a href="/produit/'+p.id+'"><h3>'+p.name+'</h3></a><p>'+p.short+'</p><div class="cardbottom"><strong>'+money(p.price)+'</strong><a class="add" href="/produit/'+p.id+'" aria-label="Personnaliser '+p.name+'">'+icon('plus',20)+'</a></div></div></article>'}
function detail(p){
 let old=editing!==null?cart[editing]:null, opt=old?.option||p.options[0], qty=old?.qty||1;
 return '<main class="wrap page"><div class="crumb"><a href="/">Accueil</a> / <a href="/menu">Menu</a> / '+p.name+'</div><div class="detail"><div class="detailstage scene" data-model="'+p.id+(p.options.indexOf(opt)>0?'-'+p.options.indexOf(opt):'')+'" tabindex="0" aria-label="Visualiseur 3D, utilisez les flèches pour tourner">'+img(p.id+(p.options.indexOf(opt)>0?'-'+p.options.indexOf(opt):''),'fallback')+'<canvas></canvas><div class="scenehint">'+icon('rotate',16)+' Glissez pour tourner</div></div><div class="detailcopy"><div class="eyebrow red">'+p.cat+'</div><h1>'+p.name+'</h1><p>'+p.desc+'</p><div class="detailprice" id="detailprice">'+money(price(p,opt))+'</div><fieldset><legend>Personnalisez votre commande</legend>'+p.options.map(o=>'<label class="option"><input type="radio" name="option" value="'+esc(o)+'" '+(o===opt?'checked':'')+'>'+esc(o)+'</label>').join('')+'</fieldset><div class="purchase"><div class="stepper"><button data-qty="-1" aria-label="Diminuer">−</button><span id="qty">'+qty+'</span><button data-qty="1" aria-label="Augmenter">+</button></div><button class="btn yellow" id="buy" data-buy="'+p.id+'">'+icon('bag')+' '+(old?'Enregistrer':'Ajouter au panier')+'</button></div><div class="viewtools"><button data-reset>'+icon('rotate',16)+' Réinitialiser la vue</button><button data-explode>Voir les couches</button></div></div></div></main>';
}
function cartPage(){
 return '<main class="wrap page"><div class="eyebrow red">VOTRE COMMANDE</div><h1>Mon panier</h1>'+(cart.length?'<div class="cartlayout"><div class="cartrows">'+cart.map((x,i)=>{let p=get(x.id);return '<div class="cartrow">'+img(modelFor(p.id,x.option))+'<div><h3>'+p.name+'</h3><p>'+esc(x.option)+(x.offer?' · Offre −10 %':'')+'</p><button class="textbtn" data-edit="'+i+'">Modifier</button> <button class="textbtn" data-remove="'+i+'">Supprimer</button></div><div class="rowend"><strong>'+money(price(p,x.option,x.offer)*x.qty)+'</strong><div class="stepper"><button data-cartqty="'+i+',-1">−</button><span>'+x.qty+'</span><button data-cartqty="'+i+',1">+</button></div></div></div>'}).join('')+'</div><aside class="summary"><h2>Récapitulatif</h2><p>'+count()+' article(s)</p><div class="sumline"><strong>Total</strong><strong>'+money(total())+'</strong></div><a class="btn yellow" href="/commande">Passer commande '+icon('arrow')+'</a><small>Commande de démonstration</small></aside></div>':'<div class="empty"><p>Votre panier est encore vide.</p><a class="btn yellow" href="/menu">Découvrir le menu '+icon('arrow')+'</a></div>')+'</main>';
}
function checkout(){return '<main class="wrap page narrow"><div class="eyebrow red">FINALISATION</div><h1>Votre commande</h1>'+(cart.length?'<form id="checkout" class="form"><p>Simulation locale. Aucun paiement ni envoi au restaurant.</p><label>Nom<input name="name" required value="'+esc(profile?.name||'')+'"></label><label>Mode de retrait<select name="mode"><option>À emporter</option><option>Sur place</option></select></label><div class="sumline"><strong>Total</strong><strong>'+money(total())+'</strong></div><button class="btn yellow">Confirmer la simulation '+icon('check')+'</button></form>':'<p>Votre panier est vide.</p><a href="/menu">Voir le menu</a>')+'</main>'}
function account(){return '<main class="wrap page narrow"><div class="eyebrow red">ESPACE CLIENT</div><h1>Mon compte</h1><form id="profile" class="form"><p>Profil enregistré sur cet appareil uniquement.</p><label>Prénom<input name="name" required value="'+esc(profile?.name||'')+'"></label><label>E-mail<input type="email" name="email" required value="'+esc(profile?.email||'')+'"></label><button class="btn yellow">Enregistrer mon profil</button>'+(profile?'<button type="button" class="textbtn" data-logout>Effacer le profil</button>':'')+'</form></main>'}
function offers(){return '<main class="wrap page"><div class="eyebrow red">À SAISIR</div><h1>Nos offres</h1><p>Une sélection promotionnelle de démonstration.</p><div class="offer"><div>'+img('menu')+'</div><section><div class="eyebrow red">OFFRE DÉMO · −10 %</div><h2>Menu Big Mac™</h2><p>Le menu avec frites et boisson à prix découverte.</p><strong>'+money(10.90*.9)+'</strong><p><button class="btn yellow" data-offer>Ajouter l’offre '+icon('plus')+'</button></p></section></div></main>'}
function render(){
 let path=location.pathname, content;
 if(path==='/'){content=hero()+catalog(true)}
 else if(path==='/menu')content='<main>'+catalog()+'</main>';
 else if(path.startsWith('/produit/')){let p=get(path.split('/')[2]);content=p?detail(p):'<main class="wrap page"><h1>Produit introuvable</h1><a href="/menu">Retour au menu</a></main>'}
 else if(path==='/panier')content=cartPage();
 else if(path==='/commande')content=checkout();
 else if(path==='/compte')content=account();
 else if(path==='/offres')content=offers();
 else if(path==='/confirmation')content='<main class="wrap page narrow"><div class="eyebrow red">SIMULATION TERMINÉE</div><h1>Merci pour votre commande</h1><p>Aucune commande réelle n’a été envoyée.</p><a class="btn yellow" href="/menu">Retour au menu</a></main>';
 else content='<main class="wrap page"><h1>Page introuvable</h1><a href="/">Accueil</a></main>';
 app.innerHTML=header()+content+footer(); initScenes();
}
function notify(msg,link=false){let t=document.querySelector('#toast');t.innerHTML=esc(msg)+(link?' <a href="/panier">Voir le panier →</a>':'');t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),4000)}
function add(id,option,qty=1,offer=false){
 let key=id+'|'+option+(offer?'|offre':''), i=cart.findIndex(x=>x.key===key);
 if(i>=0)cart[i].qty=Math.min(99,cart[i].qty+qty);else cart.push({id,option,qty,key,offer});
 save();document.querySelector('#count').textContent=count();notify('Ajouté au panier.',true);
}
function navigate(path){if(location.pathname===path)return;editing=null;history.pushState({},'',path);category='Tout voir';query='';render();window.scrollTo(0,0)}
document.addEventListener('click',e=>{
 let a=e.target.closest('a[href]');if(a&&a.getAttribute('href').startsWith('/')&&!e.ctrlKey&&!e.metaKey){e.preventDefault();navigate(a.getAttribute('href'));return}
 let b=e.target.closest('button');if(!b)return;let d=b.dataset;
 if(d.slide){heroIndex=(heroIndex+Number(d.slide)+3)%3;render()}
 if(d.cat){category=d.cat;render()}
 if(d.qty){let el=document.querySelector('#qty');el.textContent=Math.max(1,Math.min(99,Number(el.textContent)+Number(d.qty)))}
 if(d.buy){let option=document.querySelector('[name=option]:checked').value,qty=Number(document.querySelector('#qty').textContent);if(editing!==null){let offer=!!cart[editing]?.offer;cart.splice(editing,1);save();editing=null;add(d.buy,option,qty,offer);navigate('/panier')}else add(d.buy,option,qty)}
 if(d.remove!==undefined){cart.splice(Number(d.remove),1);save();render()}
 if(d.cartqty){let [i,n]=d.cartqty.split(',').map(Number);cart[i].qty=Math.max(1,Math.min(99,cart[i].qty+n));save();render()}
 if(d.edit!==undefined){editing=Number(d.edit);history.pushState({},'','/produit/'+cart[editing].id);render();window.scrollTo(0,0)}
 if(d.offer!==undefined){add('menu',get('menu').options[0],1,true)}
 if(d.logout!==undefined){profile=null;localStorage.removeItem('mc-profile');render();notify('Profil effacé.')}
 if(d.reset!==undefined)window.sceneCommand?.('reset');
 if(d.explode!==undefined)window.sceneCommand?.('explode');
});
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;let list=products.filter(p=>(category==='Tout voir'||p.cat===category)&&(!query||(p.name+' '+p.desc).toLowerCase().includes(query.toLowerCase())));document.querySelector('#grid').innerHTML=list.length?list.map(card).join(''):'<p>Aucun produit trouvé.</p>'}});
document.addEventListener('change',e=>{if(e.target.name==='option'){let p=get(location.pathname.split('/')[2]);document.querySelector('#detailprice').textContent=money(price(p,e.target.value));
 let scene=document.querySelector('.detailstage'),model=modelFor(p.id,e.target.value);
 scene.querySelector('.fallback').src='/assets/'+model+'.png';scene.dataset.model=model;initScenes();}});
document.addEventListener('submit',e=>{e.preventDefault();let f=Object.fromEntries(new FormData(e.target));if(e.target.id==='profile'){profile=f;localStorage.setItem('mc-profile',JSON.stringify(f));notify('Profil enregistré.')}if(e.target.id==='checkout'){localStorage.setItem('mc-last-order',JSON.stringify({items:cart,total:total(),date:new Date().toISOString(),...f}));cart=[];save();navigate('/confirmation')}});
window.addEventListener('popstate',()=>{editing=null;category='Tout voir';query='';render()});
let activeScenes=[], meshCache=new Map();
function initScenes(){
 activeScenes.forEach(s=>s.dispose());activeScenes=[];
 document.querySelectorAll('.scene').forEach(el=>activeScenes.push(makeScene(el)));
 window.sceneCommand=cmd=>activeScenes.forEach(s=>s.command(cmd));
}
function makeScene(el){
 el.querySelector('canvas').classList.remove('ready');
 const canvas=el.querySelector('canvas'),id=el.dataset.model;
 let gl;try{gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:false})}catch{}
 let dead=false,ready=false,frame=0,visible=true,yaw=.38,pitch=.27,baseYaw=.38,basePitch=.27,tx=0,ty=0,vx=0,vy=0,drag=null,open=0,targetOpen=0,zoom=1,program,vao,buf,idx,num=0,obs;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const vsSrc=`#version 300 es
 precision highp float;
 layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec3 c;
 uniform vec3 rightV,upV,frontV;uniform float aspect,zoomV,opening;
 out vec3 N,C,P;
 void main(){vec3 q=p; q.y+=opening*(q.y-.88)*.45; q-=vec3(0,.88,0);
 gl_Position=vec4(dot(q,rightV)*2.0/3.25/aspect*zoomV,dot(q,upV)*2.0/3.25*zoomV-.04,-dot(q,frontV)*.12,1);
 N=n;C=c;P=p;}`;
 const fsSrc=`#version 300 es
 precision highp float;in vec3 N,C,P;uniform vec3 frontV;out vec4 frag;
 void main(){vec3 n=normalize(N),l=normalize(vec3(-.45,.85,.65));float d=.38+.62*max(0.,dot(n,l));float s=.12*pow(max(0.,dot(n,normalize(l+frontV))),28.);
 vec3 col=pow(clamp(C*d+vec3(s),0.,1.),vec3(1./2.2));frag=vec4(col,1.);}`;
 function shader(type,src){let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
 function request(){if(!frame&&!dead&&visible&&ready)frame=requestAnimationFrame(draw)}
 function draw(){
  frame=0;if(dead||!visible||!ready)return;
  if(!drag){yaw+=vx;pitch=Math.max(-1,Math.min(1,pitch+vy));vx*=.88;vy*=.88}
  let blend=reduced?1:.15;
  tx+=(0-tx)*.14;ty+=(0-ty)*.14;open+=(targetOpen-open)*blend;
  let y=yaw+tx,x=pitch+ty;
  let right=[Math.cos(y),0,-Math.sin(y)],up=[-Math.sin(y)*Math.sin(x),Math.cos(x),-Math.cos(y)*Math.sin(x)],front=[Math.sin(y)*Math.cos(x),Math.sin(x),Math.cos(y)*Math.cos(x)];
  let rect=el.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.bindVertexArray(vao);
  let u=n=>gl.getUniformLocation(program,n);
  gl.uniform3fv(u('rightV'),right);gl.uniform3fv(u('upV'),up);gl.uniform3fv(u('frontV'),front);gl.uniform1f(u('aspect'),w/h);gl.uniform1f(u('zoomV'),zoom);gl.uniform1f(u('opening'),open);
  gl.drawElements(gl.TRIANGLES,num,gl.UNSIGNED_INT,0);
  if(Math.abs(vx)+Math.abs(vy)+Math.abs(tx)+Math.abs(ty)+Math.abs(targetOpen-open)>.001)request();
 }
 function command(cmd){if(cmd==='reset'){yaw=baseYaw;pitch=basePitch;tx=ty=vx=vy=0;zoom=1;targetOpen=0}else if(cmd==='explode'){targetOpen=targetOpen?0:1}else if(cmd==='zoom'){zoom=zoom===1?1.22:1}request()}
 function down(e){drag={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false};vx=vy=0;el.setPointerCapture(e.pointerId)}
 function move(e){if(drag){let dx=e.clientX-drag.lastX,dy=e.clientY-drag.lastY;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>4)drag.moved=true;if(drag.moved){yaw+=dx*.009;pitch=Math.max(-1,Math.min(1,pitch+dy*.008));vx=dx*.006;vy=dy*.005}drag.lastX=e.clientX;drag.lastY=e.clientY}else if(e.pointerType==='mouse'&&!reduced){let r=el.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.20;ty=((e.clientY-r.top)/r.height-.5)*.12;request()}request()}
 function end(){drag=null;request()}
 function leave(){if(!drag){tx=ty=0;request()}}
 function key(e){let d=.15;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Home','r'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')yaw-=d;if(e.key==='ArrowRight')yaw+=d;if(e.key==='ArrowUp')pitch=Math.max(-1,pitch-d);if(e.key==='ArrowDown')pitch=Math.min(1,pitch+d);if(e.key===' ')command('explode');if(e.key==='Home'||e.key==='r')command('reset');request()}}
 el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('pointerleave',leave);el.addEventListener('keydown',key);
 let resize=new ResizeObserver(request);resize.observe(el);
 obs=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)request()});obs.observe(el);
 if(gl){
  if(!meshCache.has(id))meshCache.set(id,fetch('/assets/'+id+'.mesh').then(r=>{if(!r.ok)throw Error('mesh');return r.arrayBuffer()}));
  meshCache.get(id).then(data=>{if(dead)return;let head=new Uint32Array(data,0,2),n=head[0],m=head[1];
   program=gl.createProgram();let a=shader(gl.VERTEX_SHADER,vsSrc),b=shader(gl.FRAGMENT_SHADER,fsSrc);gl.attachShader(program,a);gl.attachShader(program,b);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('link');gl.deleteShader(a);gl.deleteShader(b);
   vao=gl.createVertexArray();gl.bindVertexArray(vao);buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data,8,n*9),gl.STATIC_DRAW);
   for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12)}
   idx=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idx);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(data,8+n*36,m),gl.STATIC_DRAW);num=m;gl.enable(gl.DEPTH_TEST);ready=true;canvas.classList.add('ready');request();
  }).catch(()=>{});
 }
 return {command,dispose(){dead=true;if(frame)cancelAnimationFrame(frame);resize.disconnect();obs.disconnect();if(gl){if(buf)gl.deleteBuffer(buf);if(idx)gl.deleteBuffer(idx);if(vao)gl.deleteVertexArray(vao);if(program)gl.deleteProgram(program)}}};
}
render();

