/* BEAC 2027 — promotion kit page: wires the form to the share-graphic renderer, captions and email copy.
   Runs entirely in the visitor's browser. Nothing is uploaded anywhere. */
(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var app=$('#promo-app');if(!app||!window.BEAC_DRAW)return;
var D=window.BEAC_DRAW;
var VERB={
 speaking:{verb:"I'll be speaking at",lead:"I'm honored to be speaking at"},
 featured:{verb:"I'll be a featured speaker at",lead:"I'm honored to be a featured speaker at"},
 keynote:{verb:"I'll be delivering the keynote at",lead:"I'm honored to be the keynote speaker at"},
 panel:{verb:"I'll be a featured panelist at",lead:"I'm honored to join the panel at"},
 workshop:{verb:"I'll be leading a workshop at",lead:"I'm excited to lead a hands-on workshop at"},
 sponsor:{verb:'We are proud to sponsor',lead:'We are proud to sponsor'},
 exhibit:{verb:"We'll be exhibiting at",lead:"We're excited to exhibit at"}
};
var SIZES={square:'Square (Instagram, Facebook, LinkedIn) • 1080 × 1080 px',story:'Story or reel cover (Instagram, Facebook) • 1080 × 1920 px',linkedin:'Wide (LinkedIn, X, email header) • 1200 × 627 px'};
var st={fmt:'square',photo:null,logo:null};
var cv=$('#promo-canvas',app);

function val(id){var e=$('#'+id,app);return e?e.value.trim():''}
function data(){return {style:val('p-style')||'dark',t:val('p-type')||'speaking',name:val('p-name'),role:val('p-role'),session:val('p-session'),link:val('p-link')||'thebeac.org',color:val('p-color')||'gold',hash:'#BEACEquity2027'}}
function redraw(){D.draw(cv,st.fmt,data(),st)}

/* uploads */
function loadFile(file,cb){if(!file)return;var r=new FileReader();r.onload=function(){var i=new Image();i.onload=function(){cb(i)};i.src=r.result};r.readAsDataURL(file)}
$('#p-photo',app).addEventListener('change',function(e){loadFile(e.target.files[0],function(i){st.photo=i;redraw()})});
$('#p-logo',app).addEventListener('change',function(e){loadFile(e.target.files[0],function(i){st.logo=i;redraw()})});
function typeUI(){var b=(val('p-type')==='sponsor'||val('p-type')==='exhibit');$('#row-photo',app).hidden=b;$('#row-logo',app).hidden=!b;$('#lbl-name',app).textContent=b?'Organization name':'Your name';$('#lbl-role',app).textContent=b?'Tagline or website (optional)':'Title and organization'}

/* captions */
var DIRTY={};
function captions(){
  var d=data(),V=VERB[d.t]||VERB.speaking,nm=d.name||'[your name]',sess=d.session?'“'+d.session+'”':'',brand=(d.t==='sponsor'||d.t==='exhibit');
  var noun={keynote:'keynote',workshop:'workshop',panel:'panel'}[d.t]||'session';
  var core=brand?(V.lead+' the 6th Annual BEAC Equity Conference, April 22–23, 2027, at the I Hotel and Conference Center in Champaign, Illinois.'):(V.lead+' the 6th Annual BEAC Equity Conference, April 22–23, 2027, in Champaign, Illinois.'+(sess?' My '+noun+', '+sess+', is for educators ready to turn equity from a value into a practice.':''));
  var what='Two days of keynotes, practitioner-led breakouts, hands-on workshops and real networking for educators, school and district leaders, and the partners who serve them.';
  var tags=d.hash+' #EquityInEducation #BlackEducators';
  return {
   linkedin:core+'\n\n'+what+'\n\nJoin us: '+d.link+'\n\n'+tags,
   facebook:core+' '+what+'\n\nLearn more and save your seat: '+d.link+'\n\n'+d.hash,
   instagram:(brand?'Proud to stand with this work. ':'Equity isn’t a slogan. It’s a practice. ')+core+'\n\n'+what+'\n\nLink in bio: '+d.link+'\n\n'+tags+' #Educators #SchoolLeadership',
   x:V.verb+' the 6th Annual #BEACEquity2027, April 22–23 in Champaign.'+(sess&&sess.length<70?' '+sess:'')+' '+d.link,
   emailnet:'Subject: '+(brand?'We are proud to sponsor':'Join me in Champaign')+' – BEAC Equity Conference, April 22–23\n\nHi [first name],\n\n'+core+'\n\n'+what+'\n\nIf you work on equity in schools or districts, I’d love to see you there. You can save your seat and see the schedule here: '+d.link+'\n\nHope to see you in Champaign,\n'+nm,
   signature:(brand?'Proud sponsor of':'Speaking at')+' the 6th Annual BEAC Equity Conference • April 22–23, 2027 • Champaign, IL • '+d.link
  };
}
function fillCaptions(){var c=captions();Object.keys(c).forEach(function(k){var t=$('#cap-'+k,app);if(t&&!DIRTY[k])t.value=c[k]})}
$$('textarea[data-cap]',app).forEach(function(t){t.addEventListener('input',function(){DIRTY[t.getAttribute('data-cap')]=true})});
$$('[data-copy-cap]',app).forEach(function(b){b.addEventListener('click',function(){var t=$('#cap-'+b.getAttribute('data-copy-cap'),app);var done=function(){var o=b.textContent;b.textContent='Copied!';setTimeout(function(){b.textContent=o},1800)};if(navigator.clipboard){navigator.clipboard.writeText(t.value).then(done)}else{t.select();document.execCommand('copy');done()}})});
$$('[data-captab]',app).forEach(function(b){b.addEventListener('click',function(){$$('[data-captab]',app).forEach(function(x){x.setAttribute('aria-selected',String(x===b))});$$('.cap-panel',app).forEach(function(p){p.hidden=p.id!=='panel-'+b.getAttribute('data-captab')})})});

/* size tabs + downloads */
$$('[data-fmt]',app).forEach(function(b){b.addEventListener('click',function(){st.fmt=b.getAttribute('data-fmt');$$('[data-fmt]',app).forEach(function(x){x.setAttribute('aria-selected',String(x===b))});$('#fmt-note',app).textContent=SIZES[st.fmt];redraw()})});
function dl(fmt){var c=document.createElement('canvas');D.draw(c,fmt,data(),st);var d=data();c.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='BEAC-2027-'+d.t+'-'+(d.name||'share').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+fmt+'.png';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)},'image/png')}
$('#dl-one',app).addEventListener('click',function(){dl(st.fmt)});
$('#dl-all',app).addEventListener('click',function(){dl('square');setTimeout(function(){dl('story')},350);setTimeout(function(){dl('linkedin')},700)});

/* wire inputs */
$$('input,select',app).forEach(function(e){if(e.type!=='file')e.addEventListener('input',function(){typeUI();redraw();fillCaptions()})});
typeUI();redraw();fillCaptions();
if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load('900 80px "Big Shoulders Display"'),document.fonts.load('italic 400 40px "Instrument Serif"'),document.fonts.load('400 40px "Instrument Serif"'),document.fonts.load('700 26px "Plus Jakarta Sans"'),document.fonts.load('800 26px "Plus Jakarta Sans"')]).then(redraw).catch(function(){})}
D.fullLogo.onload=redraw;D.whiteLogo.onload=redraw;
})();
