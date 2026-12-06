document.title=BRAND.name;
if(BRAND.accent)document.documentElement.style.setProperty('--acc',BRAND.accent);
document.querySelectorAll('.logo')
.forEach
(
    l=>{if(BRAND.logo)
        l.innerHTML=`<img src='${BRAND.logo}'
         alt='${BRAND.name}' 
style='height:26px'>`;
else 
    l.textContent=BRAND.name}
);
$
('#bagbtn')
.onclick=()=>{location.hash='bag'};
function route()
{
    const h=location.hash.slice(1)||'home',v=h.startsWith('product-')?'prod':h==='shop'?'shop':h==='bag'?
    'bagv':'home';['home','shop','prod','bagv']
    .forEach(x=>$('#'+x).hidden=x!==v);
    const cur=v==='prod'?'shop':v==='bagv'?'bag':v;
    document.querySelectorAll('nav a')
    .forEach(a=>a.classList.toggle('cur',a.getAttribute('href')==='#'+cur));
    if(v==='shop')renderShop();
    if(v==='prod')renderProd(h.slice(8));
    if(v==='bagv')renderBag();
    scrollTo(0,0)
}
addEventListener('hashchange',route);
save();
route();
