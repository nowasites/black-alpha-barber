const groups=[
 {name:'Popularne usługi',type:'barber',services:[
  ['Strzyżenie męskie — Barber Arsentii','Profesjonalne strzyżenie dopasowane do kształtu głowy i stylu życia. Precyzja, detale i stylowe wykończenie.','45 min','100 zł'],
  ['Strzyżenie męskie','Profesjonalne strzyżenie dopasowane do kształtu głowy i stylu życia. Precyzja, detale i stylowe wykończenie.','45 min','90 zł'],
  ['Combo (włosy + broda)','Kompleksowa usługa: strzyżenie włosów oraz modelowanie brody. Spójny, zadbany wygląd w jednym pakiecie.','1 godz. 15 min','150 zł']]},
 {name:'Olena 🇵🇱🇺🇦',type:'barber',services:[
  ['Strzyżenie męskie','Profesjonalne strzyżenie dopasowane do kształtu głowy i stylu życia. Precyzja, detale i stylowe wykończenie.','45 min','90 zł'],
  ['Combo (włosy + broda)','Kompleksowa usługa: strzyżenie włosów oraz modelowanie brody. Spójny, zadbany wygląd w jednym pakiecie.','1 godz. 15 min','135 zł'],
  ['Strzyżenie damskie — włosy krótkie','','1 godz.','120 zł'],['Strzyżenie damskie — włosy półdługie','','1 godz. 15 min','130 zł'],['Strzyżenie damskie — włosy długie','','1 godz. 30 min','150 zł'],['Grzywka','','20 min','40 zł'],['Strzyżenie końcówek bez mycia włosów','','40 min','90 zł']]},
 {name:'Anastasiia 🇵🇱🇺🇦🇬🇧',type:'barber',services:[
  ['Strzyżenie męskie','Profesjonalne strzyżenie dopasowane do kształtu głowy i stylu życia. Precyzja, detale i stylowe wykończenie.','55 min','90 zł'],
  ['Combo (włosy + broda)','Kompleksowa usługa: strzyżenie włosów oraz modelowanie brody. Spójny, zadbany wygląd w jednym pakiecie.','1 godz. 30 min','135 zł']]},
 {name:'Arsentii 🇵🇱🇺🇦',type:'barber',services:[
  ['Strzyżenie męskie — Barber Arsentii','Profesjonalne strzyżenie dopasowane do kształtu głowy i stylu życia. Precyzja, detale i stylowe wykończenie.','45 min','100 zł'],
  ['Combo (włosy + broda)','Kompleksowa usługa: strzyżenie włosów oraz modelowanie brody. Spójny, zadbany wygląd w jednym pakiecie.','1 godz. 15 min','150 zł'],
  ['Hot Combo (włosy + broda)','Tradycyjny rytuał z użyciem gorącego ręcznika: zmiękczenie zarostu i precyzyjne golenie ostrzem.','1 godz. 30 min','160 zł']]},
 {name:'Pozostałe usługi',type:'extra',services:[
  ['Jedną długość + broda','','1 godz.','120 zł'],['Półdługie włosy + broda','','1 godz. 45 min','160 zł'],
  ['Strzyżenie maszynką na jedną długość','Strzyżenie maszynką na wybraną długość na całej głowie. Równe, czyste i estetyczne wykończenie.','30 min','60 zł'],
  ['Strzyżenie brody','','30 min','70 zł'],['Strzyżenie dziecięce (od 3 do 10 lat)','','40 min','85 zł'],
  ['Półdługie włosy','','1 godz. 15 min','120 zł'],['Regulacja brwi woskiem','','30 min','50 zł'],['Depilacja nosa','','15 min','25 zł'],
  ['Depilacja woskiem (nos + uszy)','','20 min','50 zł'],['Depilacja uszu','','15 min','25 zł'],
  ['Płatki pod oczy','Delikatne płatki nawilżają i odświeżają skórę oraz pomagają zmniejszyć oznaki zmęczenia.','15 min','25 zł'],
  ['Farbowanie brody','Delikatne przyciemnienie siwizny w brodzie dla naturalnego i świeżego efektu.','45 min','70 zł'],
  ['Odsiwianie / farbowanie włosów | Hair Colour','Kamuflaż siwizny i naturalne wyrównanie koloru.','30 min','80 zł']]}
];
const list=document.querySelector('#service-list');
groups.forEach((group,index)=>{const section=document.createElement('section');section.className='service-group reveal';section.dataset.type=group.type;section.innerHTML=`<div class="group-title">${group.name}<span>${String(group.services.length).padStart(2,'0')} USŁUG</span></div>`;group.services.forEach(([name,desc,time,price])=>{const row=document.createElement('details');row.className='service-row';if(desc)row.classList.add('has-desc');row.innerHTML=`<summary class="service-summary"><span class="service-name">${name}</span><span class="service-time">${time}</span><span class="service-price">${price}</span>${desc?'<span class="service-toggle" aria-hidden="true">+</span>':''}</summary>${desc?`<p class="service-desc">${desc}</p>`:''}`;section.append(row)});list.append(section)});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.filter.active')?.classList.remove('active');button.classList.add('active');document.querySelectorAll('.service-group').forEach(group=>group.hidden=button.dataset.filter!=='all'&&group.dataset.type!==button.dataset.filter)}));
const menu=document.querySelector('.menu-toggle');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));document.querySelector('.nav').classList.toggle('open',open)});document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.nav').classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.querySelector('#year').textContent=new Date().getFullYear();
const reviews=[
 {name:'Michał',service:'Combo (włosy + broda)',barber:'Arsentii',quote:'Pełen profesjonalizm i dokładność.'},
 {name:'Maciej',service:'Strzyżenie męskie',barber:'Arsentii',quote:'Precyzja, profesjonalizm w pełnej krasie.'},
 {name:'Kostiantyn',service:'Strzyżenie maszynką',barber:'Olena',quote:'Wszystko było dobrze. Polecam Olenę!'},
 {name:'Vladislav',service:'Strzyżenie męskie',barber:'Anastasiia',quote:'Хорошая атмосфера! Мастера своего дела!'},
 {name:'Przemek',service:'Strzyżenie męskie',barber:'Olena',quote:'10/10'}
];
let reviewIndex=0;const reviewTrack=document.querySelector('#review-track');
function showReview(index){reviewIndex=(index+reviews.length)%reviews.length;const r=reviews[reviewIndex];reviewTrack.innerHTML=`<article class="review-card"><div class="review-card-top"><span class="stars">★★★★★</span><span class="review-check">BOOKSY · POTWIERDZONY KLIENT</span></div><blockquote>„${r.quote}”</blockquote><p class="review-author">${r.name}<span>${r.service} · ${r.barber}</span></p></article>`;document.querySelector('#review-position').textContent=`${String(reviewIndex+1).padStart(2,'0')} / ${String(reviews.length).padStart(2,'0')}`}
showReview(0);document.querySelector('#review-prev').addEventListener('click',()=>showReview(reviewIndex-1));document.querySelector('#review-next').addEventListener('click',()=>showReview(reviewIndex+1));
let swipeStart=0;reviewTrack.addEventListener('pointerdown',e=>swipeStart=e.clientX);reviewTrack.addEventListener('pointerup',e=>{const delta=e.clientX-swipeStart;if(Math.abs(delta)>45)showReview(reviewIndex+(delta<0?1:-1))});
const cookieBanner=document.querySelector('#cookie-banner'),cookiePrefs=document.querySelector('#cookie-preferences');
const cookieKey='black-alpha-cookie-preferences';let savedConsent=null;try{savedConsent=JSON.parse(localStorage.getItem(cookieKey)||'null')}catch{}
if(!savedConsent)cookieBanner.hidden=false;else{document.querySelector('#cookie-analytics').checked=Boolean(savedConsent.analytics);document.querySelector('#cookie-marketing').checked=Boolean(savedConsent.marketing)}
function saveCookieChoice(choice){try{localStorage.setItem(cookieKey,JSON.stringify({necessary:true,analytics:Boolean(choice.analytics),marketing:Boolean(choice.marketing),savedAt:new Date().toISOString()}))}catch{}cookieBanner.hidden=true}
document.querySelector('#cookies-accept').addEventListener('click',()=>saveCookieChoice({analytics:true,marketing:true}));
document.querySelector('#cookies-reject').addEventListener('click',()=>{document.querySelector('#cookie-analytics').checked=false;document.querySelector('#cookie-marketing').checked=false;saveCookieChoice({analytics:false,marketing:false})});
document.querySelector('#cookies-customize').addEventListener('click',()=>saveCookieChoice({analytics:document.querySelector('#cookie-analytics').checked,marketing:document.querySelector('#cookie-marketing').checked}));
document.querySelector('#cookie-settings-open').addEventListener('click',()=>{cookieBanner.hidden=false;cookiePrefs.open=true});
const starCanvas=document.querySelector('#starfield'),starCtx=starCanvas.getContext('2d'),reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
let stars=[],scrollDepth=0,starFrame=0;
function resizeStars(){const dpr=Math.min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight;starCanvas.width=w*dpr;starCanvas.height=h*dpr;starCanvas.style.width=`${w}px`;starCanvas.style.height=`${h}px`;starCtx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:Math.min(115,Math.floor(w*h/10000))},()=>({x:Math.random()*w,y:Math.random()*h,z:.2+Math.random()*.8,r:.35+Math.random()*1.25,phase:Math.random()*6.28}))}
function paintStars(time=0){const w=innerWidth,h=innerHeight;starCtx.clearRect(0,0,w,h);for(const s of stars){const drift=(scrollDepth*s.z*.075+time*.002*s.z),y=((s.y+drift)%h+h)%h,x=(s.x+Math.sin(time*.00035+s.phase)*9*s.z+w)%w,alpha=.16+s.z*.38*(.76+.24*Math.sin(time*.001+s.phase));starCtx.beginPath();starCtx.arc(x,y,s.r*s.z,0,Math.PI*2);starCtx.fillStyle=`rgba(235,240,244,${alpha})`;starCtx.fill();if(s.z>.75){starCtx.fillRect(x-3*s.z,y-.35,6*s.z,.7);starCtx.fillRect(x-.35,y-3*s.z,.7,6*s.z)}}if(!reducedMotion)starFrame=requestAnimationFrame(paintStars)}
resizeStars();paintStars();addEventListener('resize',resizeStars,{passive:true});addEventListener('scroll',()=>{scrollDepth=scrollY;if(reducedMotion)paintStars(0)},{passive:true});


