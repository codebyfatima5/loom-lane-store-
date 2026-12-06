const 
DESC={
    tee:'Heavyweight cotton, boxy fit.',
    jacket:'Structured jacket, relaxed cut.'};
function
 renderProd(id){const it=ITEMS
    .find(x=>x.id===id);
    if(!it)
        {location.hash='shop';return}
    let size=null;const i=ITEMS
    .indexOf(it),
    pv=ITEMS[(i+N-1)%N],
    nx=ITEMS[(i+1)%N];
const 
draw=()=>{$('#prod').innerHTML=`<div class='page pd'>
    <div class='pstage' id='pst'>
    <div class='bar2'>
    </div>
    <div class='flip pf'>
    <div class='face'>
    ${svg(it,false)}
    </div>
    <div class='face b'>
    ${svg(it,true)}
    </div>
    </div>
    </div>
    
    <div>
    <a href='#shop'>← Shop</a>
    
    <h1>
    
    ${it.name}
    </h1>
    <div class='pr'>
    ${money(it.price)}
    </div>
    <p>${DESC[it.kind]}</p>
    
    <small>Picture par tap karke palten</small>
    <div class='sizes'>
    ${['S','M','L','XL']
        .map(s=>`<button class='sz ${s===size?'on':''}' data-s='${s}'>${s}</button>`)
        .join('')}
        </div>
        <button 
        class='cta ${size?'ready':''}' data-add>
        ${size?'Add to bag · '+size:'Select a size'}
        </button>
        <div class='step'>
        <a href='#product-${pv.id}'>← ${pv.name}</a>
        <a href='#product-${nx.id}'>${nx.name} →</a>
        </div>
        </div>
        </div>`};
draw();$('#prod').onclick=e=>{const t=e.target;if(t.closest('#pst'))document
    .querySelector('.pf').classList.toggle('t');
    else if(t.dataset.s){size=t.dataset.s;
        draw()}else if(t.hasAttribute('data-add')&&size)
            {addBag(it.id,size);
                toast('Added · '+it.name+' · '+size)}}
            }
