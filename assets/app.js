(function(){
'use strict';
const $=id=>document.getElementById(id);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const WA='923338130903';

/* Header: menu + shadow */
const menu=$('menu'),nav=$('nav'),header=document.querySelector('header');
if(menu&&nav){menu.onclick=()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(o));menu.textContent=o?'Close':'Menu';};}
if(header){const onScroll=()=>header.classList.toggle('scrolled',window.scrollY>12);onScroll();window.addEventListener('scroll',onScroll,{passive:true});}

/* Site search */
const dlg=$('search'),q=$('q'),res=$('results');
if(dlg&&q&&$('find')){
  $('find').onclick=()=>{dlg.showModal();q.focus();};
  $('close').onclick=()=>dlg.close();
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
  q.oninput=()=>{
    const words=q.value.toLowerCase().split(/\s+/).filter(Boolean);res.textContent='';
    if(!words.length)return;
    const hits=(window.SEARCH_INDEX||[]).map(e=>{const t=e.t.toLowerCase(),x=(t+' '+e.x+' '+e.p).toLowerCase();
      return [words.every(w=>x.includes(w))?1+words.filter(w=>t.includes(w)).length:0,e]}).filter(h=>h[0]).sort((a,b)=>b[0]-a[0]).slice(0,8);
    if(!hits.length){res.innerHTML='<li>No match. Call or WhatsApp 0333-8130903.</li>';return;}
    for(const [,e] of hits){const li=document.createElement('li'),a=document.createElement('a'),s=document.createElement('small');
      a.href=e.u;a.textContent=e.t+' ('+e.p+')';s.textContent=e.x.slice(0,130);li.append(a,s);res.append(li);}
  };
}

/* Reveal on scroll */
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('revealed');io.unobserve(en.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  $$('[data-reveal]').forEach(el=>io.observe(el));
}else{$$('[data-reveal]').forEach(el=>el.classList.add('revealed'));}

/* MGC featured showcase */
const showcase=document.querySelector('[data-showcase]');
if(showcase){
  const slides=$$('.showcase-slide',showcase),dots=$$('[data-dot]',showcase),count=showcase.querySelector('[data-count]');
  let i=0,timer=null;const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let meta=[];try{const d=$('showcaseData');if(d)meta=JSON.parse(d.textContent||'[]');}catch(e){meta=[];}
  const cap=showcase.querySelector('[data-scap]'),loc=showcase.querySelector('[data-sloc]');
  const go=n=>{i=(n+slides.length)%slides.length;
    slides.forEach((s,k)=>{const on=k===i;s.classList.toggle('is-active',on);s.setAttribute('aria-hidden',String(!on));});
    dots.forEach((d,k)=>d.setAttribute('aria-current',String(k===i)));
    if(count)count.textContent=String(i+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
    if(meta[i]){if(cap)cap.textContent=meta[i][0];if(loc)loc.textContent=meta[i][1];}};
  const start=()=>{if(reduce)return;stop();timer=setInterval(()=>go(i+1),6500);};
  const stop=()=>{if(timer){clearInterval(timer);timer=null;}};
  dots.forEach((d,k)=>d.addEventListener('click',()=>{go(k);start();}));
  const prev=showcase.querySelector('[data-prev]'),next=showcase.querySelector('[data-next]');
  if(prev)prev.addEventListener('click',()=>{go(i-1);start();});
  if(next)next.addEventListener('click',()=>{go(i+1);start();});
  showcase.addEventListener('mouseenter',stop);showcase.addEventListener('mouseleave',start);
  showcase.addEventListener('focusin',stop);showcase.addEventListener('focusout',start);
  showcase.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){go(i-1);start();}if(e.key==='ArrowRight'){go(i+1);start();}});
  go(0);start();
}

/* Project filters */
const filters=$$('[data-filter]');
if(filters.length){
  const items=$$('[data-cat]');
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    const f=btn.dataset.filter;
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    items.forEach(it=>{it.hidden=!(f==='all'||it.dataset.cat.split(' ').includes(f));});
  }));
}

/* Gallery lightbox */
const lb=$('lightbox');
if(lb){
  const lbImg=lb.querySelector('img'),lbCap=lb.querySelector('figcaption');
  $$('.gitem').forEach(btn=>btn.addEventListener('click',()=>{
    const im=btn.querySelector('img');lbImg.src=im.currentSrc||im.src;lbImg.alt=im.alt;lbCap.textContent=btn.dataset.caption||im.alt;
    if(lb.showModal)lb.showModal();
  }));
  lb.querySelector('.lb-close').onclick=()=>lb.close();
  lb.addEventListener('click',e=>{if(e.target===lb)lb.close();});
}

/* Installment calculator (legacy page) */
const fmt=n=>Math.round(n).toLocaleString('en-PK');
if($('inst')){const f=()=>{const p=+$('price').value,d=+$('down').value,m=+$('months').value;
  if(!(p>0&&d>=0&&d<=100&&m>=1)){$('instOut').textContent='Enter a valid price, percentage and number of months.';return;}
  const dp=p*d/100;$('instOut').textContent='Down payment: PKR '+fmt(dp)+' | Monthly: PKR '+fmt((p-dp)/m);};
  $('inst').oninput=f;$('inst').onsubmit=e=>e.preventDefault();f();}
if($('area')){const f=()=>{const sq=+$('size').value*($('unit').value==='kanal'?20:1)*+$('std').value;
  $('areaOut').textContent=sq.toLocaleString('en-PK',{maximumFractionDigits:2})+' sq ft | '+(sq/9).toLocaleString('en-PK',{maximumFractionDigits:2})+' sq yd';};
  $('area').oninput=f;$('area').onsubmit=e=>e.preventDefault();f();}

/* Contact enquiry form (generic) */
if($('enq'))$('enq').onsubmit=e=>{e.preventDefault();
  const pj=$('pj')&&$('pj').value?(' Project of interest: '+$('pj').value+'.'):'';
  const t='Assalam o Alaikum, my name is '+$('n').value+'. I want to '+$('i').value.toLowerCase()+' property in '+$('c').value+'.'+pj+' '+$('m').value;
  window.location.href='https://wa.me/'+WA+'?text='+encodeURIComponent(t);};

/* Investment / property inquiry form */
if($('inq'))$('inq').onsubmit=e=>{e.preventDefault();
  const g=id=>(($(id)&&$(id).value)||'').trim();
  const lines=['Assalam o Alaikum,','My name is '+g('inqName')+'.','Phone: '+g('inqPhone'),
    'Project of interest: '+g('inqProject'),'Property type: '+g('inqType'),'Budget range: '+g('inqBudget'),
    'Details: '+g('inqMsg')];
  const t=lines.filter(l=>!l.endsWith(': ')).join('\n');
  window.location.href='https://wa.me/'+WA+'?text='+encodeURIComponent(t);};
})();
