const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const storage=new Map(),nodes=new Map();
const node=()=>({innerHTML:'',textContent:'',classList:{add(){},remove(){}}});
const document={querySelector(s){if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)},querySelectorAll(){return []},addEventListener(){}};
const context=vm.createContext({document,window:{addEventListener(){},scrollTo(){}},location:{pathname:'/'},history:{pushState(){}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},setTimeout(){return 1},clearTimeout(){},console});
vm.runInContext(fs.readFileSync('public/app.js','utf8'),context);
const run=s=>vm.runInContext(s,context);
assert.match(nodes.get('#app').innerHTML,/Le goût qui/);
assert.equal(run("products.length"),8);
assert.equal(run("modelFor('bigmac','Sans salade')"),'bigmac-3');
assert.equal(run("price(get('coke'),'Grand')"),3.6);
run("add('bigmac','Sans salade',2);add('menu',get('menu').options[0],1,true)");
assert.equal(run('count()'),3);
assert.ok(Math.abs(run('total()')-23.61)<0.001);
assert.ok(storage.has('mc-cart'));
for(const p of run('products'))for(const v of p.variants){
 for(const ext of ['png','mesh'])assert.ok(fs.existsSync('public/assets/'+v.model+'.'+ext),v.model+'.'+ext);
}
run("cart.splice(0,1);save()");
assert.equal(run('count()'),1);
assert.ok(Math.abs(run('total()')-9.81)<0.001);
console.log('OK : accueil, variantes, ressources, panier, remise et persistance.');
