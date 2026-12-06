const 
track=$('#track'),
rail=$('#rail');
const 
PITCH=150,
N=ITEMS.length,
SETW=N*PITCH,
SETS=Math
.ceil((innerWidth+400)/SETW)+2;
track.style.width=SETS*SETW+'px';
for
(let i=0;i<N*SETS;i++)
{
 const it=ITEMS[i%N],
 e=document.createElement('div');
 e.className='item';
 e.style.left=i*PITCH+'px';
 e.style.zIndex=300-(i%N);
 e.dataset.id=it.id;
 e.innerHTML=`<div class="sw"><div class="flip">
 <div class="face">
 ${svg(it,false)}
 </div>
 <div class="face b">
 ${svg(it,true)}
 </div>
 </div>
 </div>`;
 track.appendChild(e);
}
let off=0,hover=false,drag=false,fling=0,hold=0;
function frame(t){
 if(!hover&&!drag&&performance.now()>hold&&!matchMedia('(prefers-reduced-motion:reduce)').matches)off+=.6;
 off+=fling;fling*=.94;if(Math.abs(fling)<.05)fling=0;
 off=((off%SETW)+SETW)%SETW;
 track.style.transform=`translateX(${-off-SETW/2}px)`;
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
rail.addEventListener('pointerenter',
  e=>{if(e.pointerType==='mouse')hover=true});
rail.addEventListener('pointerleave',()=>{hover=false});
$('#el').onclick=()=>{fling=-14;hold=performance.now()+1200};$('#er')
.onclick=()=>{fling=14;hold=performance.now()+1200};
const cap=$('#cap');
track.addEventListener('pointerover',e=>{const i=e.target
  .closest('.item');if(i){const it=ITEMS.find(x=>x.id===i.dataset.id);
  cap.innerHTML=`<b>${it.name}</b>
  <span>${money(it.price)} · Click to open · Drag to bag</span>`}});
// drag to bag
const zone=$('#zone');let press=null,ghost=null;
track.addEventListener('pointerdown',e=>{const i=e.target.closest('.item');
  if(!i||e.button)return;
  press={id:i.dataset.id,x:e.clientX,y:e.clientY,el:i}});
addEventListener('pointermove',e=>{
 if(!press)return;
 if(!ghost&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>10){
  const it=ITEMS.find(x=>x.id===press.id);ghost=document.createElement('div');
  ghost.className='ghost';
  ghost.innerHTML=svg(it,false);document.body.appendChild(ghost);drag=true;
  zone.classList.add('on');press.el.style.visibility='hidden'}
 if(ghost){ghost.style.transform=`translate(${e.clientX-75}px,
 ${e.clientY-20}px)`;
  const r=zone.getBoundingClientRect();
  zone.classList.toggle('hot',Math.hypot(e.clientX-(r.left+r.width/2),
  e.clientY-(r.top+r.height/2))<80)}
});
addEventListener('pointerup',e=>{
 if(!press)return;const p=press;press=null;
 if(ghost){const hot=zone.classList.contains('hot');ghost.remove();
  ghost=null;drag=false;
  p.el.style.visibility='';zone.classList.remove('on','hot');if(hot)openSheet(p.id)}
 else if(Math.hypot(e.clientX-p.x,e.clientY-p.y)<10)openSheet(p.id);
});
addEventListener('pointercancel',()=>{if(ghost){ghost.remove();
  ghost=null}drag=false;if(press)press.el.style.visibility='';
  press=null;zone.classList.remove('on','hot')});
