let flt='all';
function 
renderShop()
{
    const L=ITEMS.filter(i=>flt==='all'||i.kind===flt);
    $('#shop').innerHTML=`<div class='page'>
    <h2 class='sec' style='margin:0'>Shop</h2>
    <div class='chips'>
    ${
        ['all','tee','jacket']
        
        .map(f=>`<button class='chip' aria-pressed='${f===flt}'
             data-f='${f}'>${f==='all'?'All':f==='tee'?'Tees':'Jackets'}
            
            </button>`)
            .join('')
        }
        <span>
        
        ${L.length} 
        pieces</span>
        </div>
        
        <div class='grid' style='padding:20px 0'>
        ${L.map
            (it=>`<button class='card' data-id='${it.id}'>${svg(it,false)}
            <b>${it.name}</b><span>
            ${money
                (it.price)}
                </span>
                </button>`)
                .join('')}
                </div>
                </div>`
            
            }
$('#shop')
.onclick=e=>{const c=e.target.closest('.card'),f=e.target
    .closest('.chip');if(c)location.hash='product-'+c.dataset.id;
    else if(f)
        {flt=f.dataset.f;renderShop()

        }
    };
