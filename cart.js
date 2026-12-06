let
 bag=[];
 try
 {
    bag=JSON
    .parse(localStorage.getItem('ll-bag')||'[]')
}
catch(_){}
const ov=$('#ov'),
sheet=$('#sheet');
function save()
{$('#cnt')
    .textContent=bag.reduce((n,l)=>n+l.q,0);
    try{localStorage.setItem('ll-bag',JSON.stringify(bag))

    }
    catch(_){}
}
function toast(m)
{const t=$('#toast');
    t.textContent=m;t.classList
    .add('on');clearTimeout(toast.t);
    toast.t=setTimeout(()=>t.classList.remove('on'),2200)
}
function openSheet(id){
 const it=ITEMS.find(x=>x.id===id);let size=null,side=false;
 const draw=()=>{sheet.innerHTML=`<button class="x" aria-label="Close">×</button>
    <div class="pic" id="pic">${svg(it,side)}
    </div>
 <button class="sz" data-flip 
 style="width:auto;
 padding:0 14px;
 border-radius:99px;
 height:34px"
 >${side?'Front':'Back'}
 </button>
 <h3>${it.name}</h3>
 <div>
 ${money(it.price)}
 </div>
 <div class="sizes">
 ${['S','M','L','XL']
    .map(s=>`<button class="sz 
        ${s===size?'on':''}" data-s="${s}">${s}
        </button>`)
        .join('')
    }
    </div>
 <button class="cta ${size?'ready':''}"
  data-add>${size?`Add to bag · ${size}`:'Select a size'}
  </button>`
};
 draw();
 ov.hidden=false;
 sheet.onclick=e=>{
  if(e.target.closest('.x'))ov.hidden=true;
  else if(e.target.dataset.s){size=e.target.dataset.s;draw()}
  else if(e.target.hasAttribute('data-flip')){side=!side;draw()}
  else if(e.target.hasAttribute('data-add')&&size)
    {const l=bag.find(x=>x.id===id&&x.s===size);
        l?l.q++:bag.push({id,s:size,q:1});
        save();ov.hidden=true;toast('Added · '+it.name+' · '+size)}
 };
}
ov.onclick=e=>{if(e.target===ov)ov.hidden=true};
const FREE=15000,SHIP=250,
lineOf=l=>ITEMS
.find(x=>x.id===l.id);
function addBag(id,s)
{
    const l=bag.find(x=>x.id===id&&x.s===s);
    l?l.q++:bag
    .push(
        {id,s,q:1}
    )
    ;save()
}
