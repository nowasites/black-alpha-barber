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
const art=document.querySelector('.hero-art');if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){art.addEventListener('pointermove',e=>{const r=art.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;art.style.setProperty('--tilt-y',`${x*7}deg`);art.style.setProperty('--tilt-x',`${-y*6}deg`)});art.addEventListener('pointerleave',()=>{art.style.setProperty('--tilt-y','0deg');art.style.setProperty('--tilt-x','0deg')})}
