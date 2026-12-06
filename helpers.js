const TEE='M70 34L40 52L12 92L40 110L54 90V222H146V90L160 110L188 92L160 52L130 34Q100 56 70 34Z';

const JKT='M72 32L36 48L16 176L44 182L58 98V224H142V98L156 182L184 176L164 48L128 32Q100 54 72 32Z';

function
 photo(it,back)
{
    const m=MEDIA[it.id]||{};
return (back&&m.back)||m.front||''
}
function
 svg(it,back)
 {
    const src=photo(it,back)
    ;
 const 
 d=it.kind==='tee'?TEE:JKT,
 txt=back?`<text x="100" y="${it.kind==='tee'?120:130}
 " text-anchor="middle"
  font-family="Georgia,serif" 
  font-size="20" 
  font-weight="700"
   fill="#fff" 
   fill-opacity=".85"
    letter-spacing="3"
    >LOOM</text>
    <text x="100" y="
    ${it.kind==='tee'?144:154}
    " text-anchor="middle"
     font-family="Georgia,serif"
      font-size="20" 
      font-weight="700" 
      fill="#fff"
       fill-opacity=".85" 
       letter-spacing="3"
       >LANE</text>`
 :`<rect x="116" y="84" width="22" height="22" rx="3"
  fill="#fff"
   fill-opacity=".25"
   /><text x="100" y="170"
    text-anchor="middle"
     font-family="Arial" 
     font-size="10" 
     fill="#fff" 
     fill-opacity=".6"
     >PHOTO</text>`+(it.kind==='jacket'?'<path d="M100 56V224" stroke="#0004" stroke-width="3"/>':'');

 return src?`<img src='${src}' alt='' style='width:100%;height:100%;object-fit:contain'>`:`<svg viewBox="0 0 200 240" aria-hidden="true">
 <path d="M100 8v12M100 8a6 6 0 1 1 6 6"
  fill="none"
   stroke="#888"
    stroke-width="3"
    /><path d="${d}"
     fill="${it.col}"/>${txt}
     </svg>`;
}
const 
$=s=>document
.querySelector(s),
money=n=>'Rs '+n
.toLocaleString('en-US');