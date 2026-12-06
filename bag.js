function 
renderBag()
{
    const sub=bag.reduce((n,l)=>n+lineOf(l)
    .price*l.q,0),
    d=sub>=FREE||!sub?0:SHIP;
    $('#bagv').innerHTML=`<div class='page'><h2 class='sec'
     style='margin:0 0 10px'>Your bag</h2>`
     +(bag.length?bag
        .map(
            (l,i)=>{const it=lineOf(l);
                return `<div class='line'><div class='lthumb'>
                ${svg(it,false)}</div><div style='flex:1'>
                ${it.name}
                <small>Size ${l.s} ·
                 ${money(it.price)}
                 </small></div><div><button data-d='${i}' aria-label='One fewer'>−</button> 
                 ${l.q} 
                 <button data-u='${i}' aria-label='One more'>+</button>
                 </div>
                 <b>
                 ${money(it.price*l.q)

                 }
                 </b>
                 </div>`
                }
            )
            .join('')+`<p>Subtotal ${money(sub)}<br>Delivery
             ${d?money(d):'Free'}<br><b>Total ${money(sub+d)}
             </b>
             </p>
             <small>${sub>=FREE?'Free delivery unlocked.':money(FREE-sub)+' more for free delivery.'}</small>
             <button class='cta ready' data-co style='margin-top:12px'>Checkout</button>`
             :`<p>Your bag is empty.</p><a class='cta ready' 
             href='#shop' 
             style='display:block;
             text-align:center;
             text-decoration:none
             '>Shop
             </a>`
            )
            +`
            </div>`
        }
$('#bagv')
.onclick=e=>{
    const t=e.target;
    if(t.dataset.u!==undefined)
        bag[+t.dataset.u]
    .q++;
    else if(t.dataset.d!==undefined)
        {const l=bag[+t.dataset.d];
            if(--l.q<=0)bag.splice(+t.dataset.d,1)
            }
        else if
        (t.hasAttribute('data-co')
    )
    {
        
        if(BRAND.whatsapp)
            {const msg='Order from '+BRAND.name+':\n'+bag.map(l=>l.q+' x '+lineOf(l).name+' ('+l.s+')').join('\n');
                window.open('https://wa.me/'+BRAND.whatsapp+'?text='+encodeURIComponent(msg),'_blank')
            }
            else 
                toast('Checkout is not available yet');
            return}
            else 
                return;
            
            save();
            renderBag()
        };