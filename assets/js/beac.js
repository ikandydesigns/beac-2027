/* BEAC 2027 — scroll story, header, countdown, counters, role selector, worksheet */
(function(){
'use strict';
document.documentElement.classList.add('js');
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var vh=function(){return window.innerHeight||document.documentElement.clientHeight};

/* ---------- header menus ---------- */
var nbs=$$('.nb');
function closeDD(ex){nbs.forEach(function(b){if(b!==ex){b.setAttribute('aria-expanded','false');var d=document.getElementById(b.getAttribute('aria-controls'));if(d)d.classList.remove('open')}})}
nbs.forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();var o=b.getAttribute('aria-expanded')==='true';closeDD(b);b.setAttribute('aria-expanded',String(!o));document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open',!o)})});
document.addEventListener('click',function(){closeDD()});
var mb=$('.mbtn'),mn=$('.mnav');
function menu(o){if(!mb||!mn)return;mn.classList.toggle('open',o);document.body.classList.toggle('lock',o);mb.setAttribute('aria-expanded',String(o));mb.textContent=o?'Close':'Menu'}
if(mb){mb.addEventListener('click',function(){menu(!mn.classList.contains('open'))})}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeDD();menu(false)}});
$$('.mnav a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});

/* ---------- reveal ---------- */
var rv=$$('.rv');
if('IntersectionObserver' in window&&!reduce){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  rv.forEach(function(el){io.observe(el)});
}else{rv.forEach(function(el){el.classList.add('in')})}

/* ---------- marquees: duplicate content for a seamless loop ---------- */
$$('.mq-t,.logos').forEach(function(t){t.innerHTML=t.innerHTML+t.innerHTML;t.setAttribute('aria-hidden','false')});

/* ---------- parallax ---------- */
var pars=$$('[data-par]'),ticking=false;
function par(){
  ticking=false;if(reduce)return;
  var h=vh();
  pars.forEach(function(img){
    var c=img.parentElement,r=c.getBoundingClientRect();
    if(r.bottom<-100||r.top>h+100)return;
    var off=(r.top+r.height/2-h/2),max=r.height*0.055;
    var y=Math.max(-max,Math.min(max,off*-0.07));
    img.style.transform='translate3d(0,'+y.toFixed(1)+'px,0)';
  });
}

/* ---------- pinned story ---------- */
var pins=$$('.pin');
pins.forEach(function(p){
  var beats=$$('.beat',p);p.style.setProperty('--beats',beats.length);
  if(reduce){p.classList.add('static');beats.forEach(function(b){b.classList.add('on')});return}
  var prog=$('.pin-prog',p);if(prog){prog.innerHTML=beats.map(function(){return '<i></i>'}).join('')}
  p._beats=beats;
});
function pin(){
  pins.forEach(function(p){
    if(!p._beats)return;
    var r=p.getBoundingClientRect(),total=r.height-vh()+72;
    var prog=Math.max(0,Math.min(.9999,(-r.top+72)/Math.max(1,total)));
    var n=p._beats.length,idx=Math.min(n-1,Math.floor(prog*n));
    p._beats.forEach(function(b,i){b.classList.toggle('on',i===idx);b.classList.toggle('past',i<idx)});
    p.setAttribute('data-stage',String(idx));
    $$('.pin-prog i',p).forEach(function(d,i){d.classList.toggle('on',i<=idx)});
  });
}
function onScroll(){
  if(!ticking){ticking=true;requestAnimationFrame(function(){par();pin();seat()})}
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',onScroll);

/* ---------- sticky seat button ---------- */
var sb=$('.seatbar'),fin=$('.final');
function seat(){
  if(!sb)return;
  var y=window.scrollY||0,hide=false;
  if(fin){var r=fin.getBoundingClientRect();hide=r.top<vh()*.7&&r.bottom>0}
  sb.classList.toggle('show',y>vh()*.7&&!hide&&!document.body.classList.contains('lock'));
}

/* ---------- countdown ---------- */
var cd=$('[data-countdown]');
if(cd){
  var target=new Date('2027-04-22T00:00:00-05:00').getTime();
  var cells={d:$('[data-cd=d]',cd),h:$('[data-cd=h]',cd),m:$('[data-cd=m]',cd),s:$('[data-cd=s]',cd)};
  var pad=function(n){return n<10?'0'+n:String(n)};
  var tick=function(){
    var ms=target-Date.now();
    if(ms<=0){cd.innerHTML='<b style="font:900 2.6rem var(--f-disp);color:var(--gold-b)">THE ROOM IS OPEN</b>';return}
    var s=Math.floor(ms/1000);
    cells.d.textContent=Math.floor(s/86400);cells.h.textContent=pad(Math.floor(s%86400/3600));cells.m.textContent=pad(Math.floor(s%3600/60));cells.s.textContent=pad(s%60);
  };
  tick();setInterval(tick,1000);
}

/* ---------- count-up numbers ---------- */
$$('[data-count]').forEach(function(el){
  var to=parseFloat(el.getAttribute('data-count')),suf=el.getAttribute('data-suffix')||'',pre=el.getAttribute('data-prefix')||'';
  var set=function(v){el.textContent=pre+Math.round(v).toLocaleString()+suf};
  if(reduce||!('IntersectionObserver' in window)){set(to);return}
  set(0);
  var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();var t0=performance.now(),d=1600;(function f(t){var k=Math.min(1,(t-t0)/d);set(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}},{threshold:.4});
  o.observe(el);
});

/* ---------- role selector ---------- */
$$('[data-roles]').forEach(function(w){
  var tabs=$$('[role=tab]',w),panels=$$('.role-panel',w);
  function sel(t,focus){tabs.forEach(function(x){x.setAttribute('aria-selected',String(x===t));x.tabIndex=x===t?0:-1});panels.forEach(function(p){p.classList.toggle('show',p.id===t.getAttribute('aria-controls'))});if(focus)t.focus()}
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){sel(t)});
    t.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowRight'||k==='ArrowLeft'){e.preventDefault();sel(tabs[(i+(k==='ArrowRight'?1:tabs.length-1))%tabs.length],true)}});
  });
  sel(tabs[0]);
});

/* ---------- expanding cards: tap to open on touch ---------- */
$$('.xc').forEach(function(c){c.addEventListener('click',function(){$$('.xc').forEach(function(o){if(o!==c)o.classList.remove('open')});c.classList.toggle('open')})});

/* ---------- worksheet + letter ---------- */
var calc=$('[data-calc]');
if(calc){var upd=function(){var g=function(n){var e=calc.querySelector('[name="'+n+'"]');return e?parseFloat(e.value)||0:0};var per=g('reg')+g('nights')*g('rate')+g('travel')+g('meals');var tot=g('people')*per+g('other');$('[data-total]',calc).textContent='$'+tot.toLocaleString(undefined,{maximumFractionDigits:0});$('[data-per]',calc).textContent='$'+per.toLocaleString(undefined,{maximumFractionDigits:0})+' per person'};calc.addEventListener('input',upd);upd()}
$$('[data-fill]').forEach(function(inp){var t=inp.getAttribute('data-fill');inp.addEventListener('input',function(){$$('[data-slot="'+t+'"]').forEach(function(s){s.textContent=inp.value.trim()||s.getAttribute('data-default')})})});
var cp=$('[data-copy]');
if(cp){cp.addEventListener('click',function(){var el=document.getElementById(cp.getAttribute('data-copy'));if(navigator.clipboard){navigator.clipboard.writeText(el.innerText).then(function(){cp.textContent='Copied!';setTimeout(function(){cp.textContent='Copy letter text'},2000)})}})}
var pr=$('[data-print]');if(pr){pr.addEventListener('click',function(){window.print()})}

onScroll();par();pin();seat();
})();

/* Drop-in real photos: list file names in assets/img/real/manifest.json (e.g. ["welcome-trio.jpg"]);
   any concept image with that file name is replaced automatically and its "Concept image" label removed. */
(function(){
  if(!window.fetch)return;
  fetch('assets/img/real/manifest.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():[]}).then(function(list){
    if(!list||!list.length)return;
    [].slice.call(document.querySelectorAll('img[src*="assets/img/photos/"]')).forEach(function(im){
      var src=im.getAttribute('src'),name=src.split('/').pop().split('?')[0];
      if(list.indexOf(name)<0)return;
      im.src='assets/img/real/'+name;var tag=im.parentNode&&im.parentNode.querySelector('.tag-img');if(tag)tag.remove();im.alt=im.alt.replace(/^Concept image:?\s*/,'');
    });
  }).catch(function(){});
})();
