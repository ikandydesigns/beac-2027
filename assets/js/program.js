/* BEAC 2027 â€” renders presenters (past + 2027) and the agenda from data.js */
(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var GRADS=['linear-gradient(135deg,#013937,#04797A)','linear-gradient(135deg,#550705,#D1010F)','linear-gradient(135deg,#055024,#15931B)','linear-gradient(135deg,#8A6212,#D09D44)'];
function initials(n){return n.replace(/\b(Dr|Ph\.?D\.?|LCSW|M\.Ed\.?)\b\.?,?/gi,'').split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w[0]}).join('').toUpperCase()}

/* ---------- people card ---------- */
function photoHTML(p,i){
  if(p.photo)return '<img src="'+esc(p.photo)+'" alt="Portrait of '+esc(p.name)+'" loading="lazy">';
  return '<div class="mono" style="background:'+GRADS[i%GRADS.length]+'" aria-hidden="true"><span>'+esc(initials(p.name))+'</span></div>';
}
function pastCard(p,i){
  var sess=p.session?'<p class="pc-sess"><small>'+(p.title?'Session':'Session focus')+'</small><em>'+(p.title?'&ldquo;'+esc(p.session)+'&rdquo;':esc(p.session))+'</em></p>':'';
  return '<article class="pc'+(p.keynote?' key':'')+'" data-group="'+esc(p.group)+'">'+
    '<div class="pc-ph">'+photoHTML(p,i)+'<span class="pc-yr">'+esc(p.year)+'</span></div>'+
    '<div class="pc-b"><h3>'+esc(p.name)+'</h3><p class="pc-role">'+esc(p.role)+'</p>'+sess+
    '<p class="pc-spiel">'+esc(p.spiel)+'</p>'+
    '<details><summary>The full story</summary><p>'+esc(p.bio)+'</p></details></div></article>';
}
var past=$('#past-grid');
if(past&&window.PAST_PRESENTERS){
  past.innerHTML=window.PAST_PRESENTERS.map(pastCard).join('');
  $$('[data-pfilter]').forEach(function(b){b.addEventListener('click',function(){
    $$('[data-pfilter]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
    var g=b.getAttribute('data-pfilter');
    $$('.pc',past).forEach(function(c){c.hidden=!(g==='all'||c.getAttribute('data-group')===g)});
  })});
}

/* ---------- 2027 presenters ---------- */
var now=$('#now-grid');
if(now){
  var list=window.PRESENTERS_2027||[];
  if(list.length){
    now.innerHTML=list.map(function(p,i){
      var t=(window.TRACKS||[]).filter(function(x){return x.id===p.track})[0];
      return '<article class="pc'+(p.keynote?' key':'')+'" data-track="'+esc(p.track||'')+'"><div class="pc-ph">'+photoHTML(p,i)+(t?'<span class="pc-yr" style="background:'+t.color+';color:#fff">'+esc(t.short)+'</span>':'')+'</div><div class="pc-b"><h3>'+esc(p.name)+'</h3><p class="pc-role">'+esc(p.role)+(p.org?', '+esc(p.org):'')+'</p>'+(p.session?'<p class="pc-sess"><small>Session</small><em>&ldquo;'+esc(p.session)+'&rdquo;</em></p>':'')+(p.hook?'<p class="pc-spiel">'+esc(p.hook)+'</p>':'')+'</div></article>';
    }).join('');
  }else{
    var sk='';for(var k=0;k<6;k++){var t=(window.TRACKS||[])[k%5];
      sk+='<article class="pc sk" aria-label="Presenter spotlight, announced soon"><div class="pc-ph"><div class="mono sk-m"><span>?</span></div><span class="pc-yr" style="background:'+t.color+';color:#fff">'+esc(t.short)+'</span></div><div class="pc-b"><h3>Announced soon</h3><p class="pc-role">Role &middot; Organization</p><p class="pc-sess"><small>Session</small><em>Title appears here</em></p><div class="sk-l"></div><div class="sk-l s"></div></div></article>';}
    now.innerHTML=sk;
  }
}

/* ---------- tracks list + chips ---------- */
var tl=$('#trk-list');
if(tl&&window.TRACKS){
  var AUD={teacher:'Teachers',school:'School leaders',district:'District leaders',partner:'Partners'};
  tl.innerHTML=window.TRACKS.map(function(t){return '<article class="rv in" style="--tc:'+t.color+'"><h4>'+esc(t.name)+'</h4><p>'+esc(t.blurb)+'</p><p class="lv"><b>You leave with:</b> '+esc(t.leave)+'</p><p class="lv"><b>Best for:</b> '+t.for.map(function(a){return AUD[a]}).join(', ')+'</p><button class="btn btn-line btn-sm" type="button" data-form="proposal" data-prefill=\'{"topic":"'+t.topic+'"}\'>Pitch a session here</button></article>'}).join('');
}
var tc=$('#trk-chips');
if(tc&&window.TRACKS){
  tc.innerHTML='<button type="button" data-trk="all" aria-pressed="true" style="--tc:#013937">All tracks</button>'+window.TRACKS.map(function(t){return '<button type="button" data-trk="'+t.id+'" aria-pressed="true" style="--tc:'+t.color+'">'+esc(t.short)+'</button>'}).join('');
}

/* ---------- agenda ---------- */
var app=$('#agenda-app');
if(app){
  var tracks=window.TRACKS,days=window.DAYS_2027,sess=window.SESSIONS_2027||[];
  var state={day:'d1',tracks:tracks.map(function(t){return t.id}),aud:'all'};
  var plan={};try{plan=JSON.parse(localStorage.getItem('beac-plan')||'{}')}catch(e){}
  function render(){
    var d=days.filter(function(x){return x.id===state.day})[0];
    var vis=tracks.filter(function(t){return state.tracks.indexOf(t.id)>-1&&(state.aud==='all'||t.for.indexOf(state.aud)>-1)});
    var html='<div class="ag-head"><div><span class="chip y">'+esc(d.name)+' &middot; '+esc(d.date)+'</span><h3 class="ag-title">'+esc(d.theme)+'</h3></div></div>';
    d.blocks.forEach(function(b){
      if(b.type!=='round'){
        html+='<div class="ag-row bar '+b.type+'"><div class="ag-t">'+esc(b.t)+'</div><div class="ag-bar"><b>'+esc(b.label)+'</b><span>'+esc(b.note||'')+'</span></div></div>';
        return;
      }
      html+='<div class="ag-row"><div class="ag-t">'+esc(b.t)+'<small>'+esc(b.len)+'</small></div><div class="ag-main"><div class="ag-lab">'+esc(b.label)+'</div>';
      if(!vis.length){html+='<p class="note-s">No tracks match these filters.</p>'}
      html+='<div class="ag-cells">';
      vis.forEach(function(t){
        var s=sess.filter(function(x){return x.day===d.id&&x.round===b.id&&x.track===t.id})[0];
        if(s){var k=d.id+'|'+b.id+'|'+t.id;html+='<article class="ag-c on" style="--tc:'+t.color+'"><span class="ag-tr">'+esc(t.short)+'</span><h4>'+esc(s.title)+'</h4><p class="ag-p">'+esc(s.presenter)+(s.org?', '+esc(s.org):'')+'</p>'+(s.takeaway?'<p class="ag-k"><b>You\'ll leave with:</b> '+esc(s.takeaway)+'</p>':'')+'<p class="ag-r">'+(s.room?'Room '+esc(s.room):'Room TBA')+'</p><button class="ag-star" type="button" data-k="'+esc(k)+'" aria-pressed="'+(!!plan[k])+'" aria-label="Add to my plan">&#9733;</button></article>'}
        else{html+='<button class="ag-c open" type="button" style="--tc:'+t.color+'" data-form="proposal" data-prefill=\'{"topic":"'+t.topic+'"}\'><span class="ag-tr">'+esc(t.short)+'</span><b>Open slot</b><span>'+(b.workshop?'Hands-on workshop':'Breakout')+' &middot; proposals welcome</span><em>Pitch this slot &rarr;</em></button>'}
      });
      html+='</div></div></div>';
    });
    app.querySelector('.ag-body').innerHTML=html;
    $$('.ag-star',app).forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-k');if(plan[k])delete plan[k];else plan[k]=1;b.setAttribute('aria-pressed',String(!!plan[k]));try{localStorage.setItem('beac-plan',JSON.stringify(plan))}catch(e){}})});
  }
  $$('[data-day]',app).forEach(function(b){b.addEventListener('click',function(){state.day=b.getAttribute('data-day');$$('[data-day]',app).forEach(function(x){x.setAttribute('aria-selected',String(x===b))});render()})});
  $$('[data-trk]',app).forEach(function(b){b.addEventListener('click',function(){
    var id=b.getAttribute('data-trk'),all=tracks.map(function(t){return t.id});
    if(id==='all'){state.tracks=all.slice()}
    else if(state.tracks.length===all.length){state.tracks=[id]}
    else{var i=state.tracks.indexOf(id);if(i>-1)state.tracks.splice(i,1);else state.tracks.push(id);if(!state.tracks.length)state.tracks=all.slice()}
    $$('[data-trk]',app).forEach(function(x){var k=x.getAttribute('data-trk');x.setAttribute('aria-pressed',String(k==='all'?state.tracks.length===all.length:state.tracks.indexOf(k)>-1))});
    render();
  })});
  var sel=$('[data-aud]',app);if(sel)sel.addEventListener('change',function(){state.aud=sel.value;render()});
  render();
}
})();

/* ---------- Forms Center (renders from forms.js metadata) ---------- */
(function(){
var grid=document.getElementById('fc-grid');if(!grid||!window.BEAC_FORM_META)return;
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var P={ticket:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',building:'<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/>',doc:'<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 01-14 0v-1M12 18v4M8 22h8"/>',star:'<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 000-7.8z"/>',mail:'<path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z"/><path d="M22 6l-10 7L2 6"/>',users:'<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>',access:'<circle cx="12" cy="4.5" r="2"/><path d="M5 8l7 1 7-1M12 9v5M9 22l3-8 3 8"/>',download:'<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>',print:'<path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',bag:'<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 01-8 0"/>'};
var IC={seat:'ticket',interest:'users',group:'building','manage-reg':'doc',w9:'download',accommodation:'access',proposal:'mic','speaker-alerts':'mail','sponsor-inquiry':'star',exhibitor:'bag','program-ad':'print',volunteer:'heart',membership:'users',contact:'mail'};
var NAMES={seat:'Save my seat',interest:'What brings you here?',group:'Group and district registration','manage-reg':'Change my registration',w9:'W-9 and invoices',accommodation:'Accessibility request',proposal:'Session proposal','speaker-alerts':'Speaker announcements','sponsor-inquiry':'Sponsorship inquiry',exhibitor:'Exhibitor application','program-ad':'Program book ad',volunteer:'Volunteer',membership:'Membership interest',contact:'Contact the team',survey:'Post-conference survey'};
var WHO=[['all','Anyone'],['attendee','Attending'],['district','Bringing a team or district'],['presenter','Presenting'],['sponsor','Sponsoring'],['exhibitor','Exhibiting'],['volunteer','Volunteering'],['curious','Just curious']];
var ORDER=['seat','group','proposal','sponsor-inquiry','exhibitor','volunteer','program-ad','manage-reg','w9','accommodation','speaker-alerts','membership','interest','contact'];
var list=ORDER.filter(function(id){return window.BEAC_FORM_META[id]&&!window.BEAC_FORM_META[id].private});
var cur='all';
function card(id){var m=window.BEAC_FORM_META[id];return '<article class="fc" data-id="'+id+'" data-who="'+m.who.join(' ')+'" data-q="'+esc((NAMES[id]+' '+m.d+' '+m.g).toLowerCase())+'"><div class="top"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[IC[id]||'doc']+'</svg></span><span class="chip">'+esc(m.g)+'</span></div><h4>'+esc(NAMES[id])+'</h4><p>'+esc(m.d)+'</p><div class="meta"><span>&#9201; About '+m.t+' min</span></div><div class="acts"><button class="btn btn-red btn-sm" type="button" data-form="'+id+'">Fill out online</button></div></article>'}
grid.innerHTML=list.map(card).join('');
var chips=$('#fc-chips');chips.innerHTML=WHO.map(function(w,i){return '<button type="button" data-w="'+w[0]+'" aria-pressed="'+(i===0)+'">'+w[1]+'</button>'}).join('');
function apply(){
  var q=($('#fc-q').value||'').toLowerCase().trim(),n=0;
  $$('.fc',grid).forEach(function(c){var ok=(cur==='all'||c.getAttribute('data-who').indexOf(cur)>-1)&&(!q||c.getAttribute('data-q').indexOf(q)>-1);c.hidden=!ok;if(ok)n++});
  $('#fc-count').textContent=n+' form'+(n===1?'':'s');$('#fc-empty').hidden=n>0;
}
$$('button',chips).forEach(function(b){b.addEventListener('click',function(){cur=b.getAttribute('data-w');$$('button',chips).forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});apply()})});
$('#fc-q').addEventListener('input',apply);apply();
var DOCS=[['BEAC-2027-Sponsorship-Prospectus','Sponsorship prospectus','Levels, benefits and how sponsoring works. Forward it inside your organization.'],['BEAC-2027-Call-for-Presenters','Call for presenters flyer','One page: what we look for, how to submit, what is provided.'],['BEAC-2027-Supervisor-Letter-and-Cost-Worksheet','Supervisor letter and cost worksheet','A letter to get approval, plus the numbers your business office needs.'],['BEAC-2027-Know-Before-You-Go','Know before you go','One-page attendee checklist for conference week.'],['BEAC-2027-Exhibitor-Guide','Exhibitor guide','Table details, what to bring, and how to apply.']];
$('#doc-list').innerHTML=DOCS.map(function(d){return '<div class="docp" style="cursor:default" data-pdf="'+d[0]+'" data-title="'+esc(d[1])+'"><span class="th"><img src="assets/img/docs/'+d[0]+'.png" alt="" loading="lazy"></span><span class="tx"><b>'+d[1]+'</b><small>'+d[2]+'</small><em>Preview only &middot; shared in person</em></span></div>'}).join('');
(function(){
  var dlg=document.createElement('div');dlg.className='pv';dlg.hidden=true;dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');dlg.setAttribute('aria-label','Document preview');
  dlg.innerHTML='<div class="pv-bg" data-x></div><div class="pv-box"><div class="pv-bar"><b id="pv-t"></b><span><a class="btn btn-red btn-sm" id="pv-dl" download>Download PDF</a><a class="btn btn-line btn-sm" id="pv-new" target="_blank" rel="noopener">Open in new tab</a><button class="btn btn-dark btn-sm" type="button" data-x>Close</button></span></div><iframe id="pv-f" title="Document preview"></iframe></div>';
  document.body.appendChild(dlg);var last=null;
  function close(){dlg.hidden=true;document.getElementById('pv-f').src='about:blank';document.documentElement.classList.remove('pv-open');if(last)last.focus()}
  dlg.addEventListener('click',function(e){if(e.target.hasAttribute('data-x'))close()});
  document.addEventListener('keydown',function(e){if(!dlg.hidden&&e.key==='Escape')close()});
  document.getElementById('doc-list').addEventListener('click',function(e){return;var b=e.target.closest('.docp');if(!b)return;last=b;var u='downloads/'+b.getAttribute('data-pdf')+'.pdf';
    document.getElementById('pv-t').textContent=b.getAttribute('data-title');document.getElementById('pv-dl').href=u;document.getElementById('pv-new').href=u;document.getElementById('pv-f').src=u+'#view=FitH';dlg.hidden=false;document.documentElement.classList.add('pv-open');dlg.querySelector('.btn-dark').focus()});
})();
})();
