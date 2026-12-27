(function(){
const $=id=>document.getElementById(id);
$('menu').onclick=()=>{const o=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',o)};
const dlg=$('search'),q=$('q'),res=$('results');
$('find').onclick=()=>{dlg.showModal();q.focus()};$('close').onclick=()=>dlg.close();
q.oninput=()=>{
  const words=q.value.toLowerCase().split(/\s+/).filter(Boolean);res.textContent='';
  if(!words.length)return;
  const hits=(window.SEARCH_INDEX||[]).map(e=>{const t=e.t.toLowerCase(),x=(t+' '+e.x+' '+e.p).toLowerCase();
    return [words.every(w=>x.includes(w))?1+words.filter(w=>t.includes(w)).length:0,e]}).filter(h=>h[0]).sort((a,b)=>b[0]-a[0]).slice(0,8);
  if(!hits.length){res.innerHTML='<li>No match. Call or WhatsApp 0333-8130903.</li>';return}
  for(const [,e] of hits){const li=document.createElement('li'),a=document.createElement('a'),s=document.createElement('small');
    a.href=e.u;a.textContent=e.t+' ('+e.p+')';s.textContent=e.x.slice(0,120);li.append(a,s);res.append(li)}
};
const fmt=n=>Math.round(n).toLocaleString('en-PK');
if($('inst')){const f=()=>{const p=+$('price').value,d=+$('down').value,m=+$('months').value;
  if(!(p>0&&d>=0&&d<=100&&m>=1)){$('instOut').textContent='Enter a valid price, percentage and number of months.';return}
  const dp=p*d/100;$('instOut').textContent='Down payment: PKR '+fmt(dp)+' | Monthly: PKR '+fmt((p-dp)/m)};
  $('inst').oninput=f;$('inst').onsubmit=e=>e.preventDefault();f()}
if($('area')){const f=()=>{const sq=+$('size').value*($('unit').value==='kanal'?20:1)*+$('std').value;
  $('areaOut').textContent=sq.toLocaleString('en-PK',{maximumFractionDigits:2})+' sq ft | '+(sq/9).toLocaleString('en-PK',{maximumFractionDigits:2})+' sq yd'};
  $('area').oninput=f;$('area').onsubmit=e=>e.preventDefault();f()}
if($('enq'))$('enq').onsubmit=e=>{e.preventDefault();
  const t='Assalam o Alaikum, my name is '+$('n').value+'. I want to '+$('i').value.toLowerCase()+' property in '+$('c').value+'. '+$('m').value;
  location.href='https://wa.me/923338130903?text='+encodeURIComponent(t)};
})();
