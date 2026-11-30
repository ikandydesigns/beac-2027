/* BEAC 2027 — share-graphic renderer (canvas). Two styles:
   "light"  = editorial cream style modeled on the Featured Speaker sample
   "dark"   = bold teal style
   Used by the promotion kit page and by print/sample.html to render example PNGs. */
(function(){
'use strict';
var FD='"Big Shoulders Display","Arial Narrow",Impact,sans-serif',FS='"Instrument Serif",Georgia,serif',FB='"Plus Jakarta Sans",Arial,sans-serif';
var TYPES={
 speaking:{badge:"I'M SPEAKING",light:"I'm Speaking"},
 keynote:{badge:'KEYNOTE SPEAKER',light:'Keynote Speaker'},
 panel:{badge:'FEATURED PANELIST',light:'Featured Panelist'},
 workshop:{badge:'LEADING A WORKSHOP',light:'Workshop Leader'},
 featured:{badge:'FEATURED SPEAKER',light:'Featured Speaker'},
 sponsor:{badge:'PROUD SPONSOR',light:'Proud Sponsor'},
 exhibit:{badge:'EXHIBITING',light:'Exhibiting'}
};
var DARK_ACC={gold:'#FBCD57',red:'#FF5A4F',green:'#4BD07A',teal:'#4FD1D3'};
var LIGHT_ACC={gold:'#B8832A',red:'#D1010F',green:'#15931B',teal:'#04797A'};
var SIZES={square:[1080,1080],story:[1080,1920],linkedin:[1200,627]};
var fullLogo=new Image();fullLogo.src=(window.BEAC_ASSET_BASE||'')+'assets/img/logo/beac-2027-full.png';
var whiteLogo=new Image();whiteLogo.src=(window.BEAC_ASSET_BASE||'')+'assets/img/logo/beac-2027-white.png';

function font(w,s,fam){return w+' '+s+'px '+fam}
function ls(c,v){try{c.letterSpacing=v+'px'}catch(e){}}
function wrap(c,t,max){var w=t.split(/\s+/),l=[],cur='';w.forEach(function(x){var q=cur?cur+' '+x:x;if(c.measureText(q).width>max&&cur){l.push(cur);cur=x}else cur=q});if(cur)l.push(cur);return l}
function fit(c,t,wt,fam,start,min,max,extra){var s=start;c.font=(extra||'')+font(wt,s,fam);while(c.measureText(t).width>max&&s>min){s-=2;c.font=(extra||'')+font(wt,s,fam)}return s}
function initials(n){return (n||'BEAC').split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w[0]}).join('').toUpperCase()}
function rrect(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)}
function img(c,im,x,y,w){if(im&&im.complete&&im.naturalWidth){c.drawImage(im,x,y,w,w*im.naturalHeight/im.naturalWidth);return w*im.naturalHeight/im.naturalWidth}return 0}

/* circular photo, cover-fit, biased toward the top (faces) */
function circle(c,im,cx,cy,r,mono,ring,ringW){
  c.save();c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.closePath();c.clip();
  if(im){var s=Math.max(2*r/im.width,2*r/im.height),w=im.width*s,h=im.height*s;c.drawImage(im,cx-w/2,cy-h/2-(h>2*r?(h-2*r)*0.2:0),w,h)}
  else{var g=c.createLinearGradient(cx-r,cy-r,cx+r,cy+r);g.addColorStop(0,'#04797A');g.addColorStop(1,'#013937');c.fillStyle=g;c.fillRect(cx-r,cy-r,2*r,2*r);c.fillStyle='rgba(255,255,255,.92)';c.textAlign='center';c.textBaseline='middle';c.font=font(900,r*1.1,FD);c.fillText(mono,cx,cy+r*0.06);c.textBaseline='alphabetic'}
  c.restore();
  if(ring){c.beginPath();c.arc(cx,cy,r+ringW/2,0,Math.PI*2);c.lineWidth=ringW;c.strokeStyle=ring;c.stroke()}
}
function logoCard(c,im,x,y,w,h,light,sample){
  c.fillStyle=light?'#ffffff':'#ffffff';rrect(c,x,y,w,h,28);c.fill();
  if(light){c.strokeStyle='#E5DCC8';c.lineWidth=3;rrect(c,x,y,w,h,28);c.stroke()}
  if(im){var s=Math.min((w-60)/im.width,(h-60)/im.height),iw=im.width*s,ih=im.height*s;c.drawImage(im,x+(w-iw)/2,y+(h-ih)/2,iw,ih)}
  else if(sample){c.save();c.setLineDash([14,10]);c.strokeStyle='#9DB0AD';c.lineWidth=3;rrect(c,x+22,y+22,w-44,h-44,18);c.stroke();c.restore();c.fillStyle='#6b7f7c';c.textAlign='center';c.font=font(800,Math.min(w,h)*0.13,FB);c.fillText('YOUR LOGO',x+w/2,y+h/2+8)}
}


/* ---------------------------------------------------------------- shared "site" look: grain, arch photo, date card, ribbon */
var _grain=null;
function grain(){
  if(_grain)return _grain;var g=document.createElement('canvas');g.width=g.height=220;var x=g.getContext('2d'),d=x.createImageData(220,220),s=7;
  for(var i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;var v=(s%255);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=(s%7===0)?46:0}
  x.putImageData(d,0,0);_grain=g;return g;
}
function applyGrain(c,W,H,alpha){var p=c.createPattern(grain(),'repeat');c.save();c.globalAlpha=alpha;c.fillStyle=p;c.fillRect(0,0,W,H);c.restore()}
function archPath(c,x,y,w,h){var r=Math.min(28,w/8);c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath()}
function photoArch(c,im,x,y,w,h,acc,dk){
  /* gold offset frame, then the photo in an arch */
  c.save();archPath(c,x+16,y+16,w,h);c.lineWidth=5;c.strokeStyle=acc;c.stroke();c.restore();
  c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=44;c.shadowOffsetY=16;archPath(c,x,y,w,h);c.fillStyle='#0b2b2c';c.fill();c.restore();
  c.save();archPath(c,x,y,w,h);c.clip();
  if(im){var s=Math.max(w/im.width,h/im.height),iw=im.width*s,ih=im.height*s;c.drawImage(im,x+(w-iw)/2,y+(h-ih)*0.12,iw,ih)}
  else{var g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#04797A');g.addColorStop(1,'#011F24');c.fillStyle=g;c.fillRect(x,y,w,h);
    c.fillStyle='rgba(255,255,255,.55)';c.textAlign='center';c.font=font(800,Math.max(18,w*0.06),FB);ls(c,4);c.fillText('YOUR PHOTO',x+w/2,y+h*0.55);ls(c,0)}
  var sh=c.createLinearGradient(0,y+h*.55,0,y+h);sh.addColorStop(0,'rgba(1,31,36,0)');sh.addColorStop(1,'rgba(1,31,36,.55)');c.fillStyle=sh;c.fillRect(x,y,w,h);
  c.restore();
}
function logoFrame(c,im,x,y,w,h,acc,sample){
  c.save();rrect(c,x+16,y+16,w,h,30);c.lineWidth=5;c.strokeStyle=acc;c.stroke();c.restore();
  c.save();c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=40;c.shadowOffsetY=14;logoCard(c,im,x,y,w,h,true,sample);c.restore();
}
function dateCard(c,x,y,w,h,k){
  c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=26;c.shadowOffsetY=10;c.fillStyle='#D1010F';c.fillRect(x,y,w,h);c.restore();
  c.fillStyle='#FBCD57';c.fillRect(x,y,w,6*k);
  c.textAlign='center';c.fillStyle='#fff';var s=fit(c,'APR 22–23',900,FD,76*k,30,w-28*k);c.font=font(900,s,FD);ls(c,2);c.fillText('APR 22–23',x+w/2,y+h*0.58);ls(c,0);
  c.fillStyle='#FBCD57';var ss=Math.max(11,16*k);c.font=font(800,ss,FB);ls(c,2);while(c.measureText('2027 · CHAMPAIGN, IL').width>w-20*k&&ss>9){ss-=1;c.font=font(800,ss,FB)}c.fillText('2027 · CHAMPAIGN, IL',x+w/2,y+h*0.86);ls(c,0);
}
function ribbon(c,W,H,hgt,dk,k){
  var y=H-hgt;c.fillStyle=dk?'rgba(0,0,0,.28)':'#013937';c.fillRect(0,y,W,hgt);
  c.textAlign='center';c.fillStyle='#FBCD57';c.font=font(800,Math.max(14,hgt*0.34),FB);ls(c,Math.max(3,hgt*0.07));c.fillText('PEOPLE  ·  PRACTICE  ·  POLICY  ·  IMPACT',W/2,y+hgt*0.62);ls(c,0);
  var tt=W/3,bh=Math.max(6,Math.round(H*.008));c.fillStyle='#D1010F';c.fillRect(0,H-bh,tt+1,bh);c.fillStyle='#FBCD57';c.fillRect(tt,H-bh,tt+1,bh);c.fillStyle='#15931B';c.fillRect(2*tt,H-bh,tt,bh);
}
function nameLines(c,nm,maxW,start,min){var s=start,ln;while(s>min){c.font=font(900,s,FD);ln=wrap(c,nm,maxW);if(ln.length<=2&&ln.every(function(l){return c.measureText(l).width<=maxW}))return {s:s,l:ln};s-=4}c.font=font(900,min,FD);return {s:min,l:wrap(c,nm,maxW).slice(0,2)}}

function render(cv,fmt,d,st,dk){
  var sz=SIZES[fmt],W=sz[0],H=sz[1];cv.width=W;cv.height=H;var c=cv.getContext('2d'),T=TYPES[d.t]||TYPES.speaking;
  var acc=dk?DARK_ACC[d.color||'gold']:LIGHT_ACC[d.color||'gold'],k=W/1080,brand=(d.t==='sponsor'||d.t==='exhibit');
  var TXT=dk?'#ffffff':'#013937',SUB=dk?'#CFE3DF':'#435454',SES=dk?acc:((d.color==='gold'||!d.color)?'#960604':acc);
  /* background: depth, light, grain */
  if(dk){var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#011F24');g.addColorStop(1,'#013937');c.fillStyle=g;c.fillRect(0,0,W,H);
    var r1=c.createRadialGradient(W*.88,H*.18,0,W*.88,H*.18,W*.75);r1.addColorStop(0,'rgba(4,121,122,.6)');r1.addColorStop(1,'rgba(4,121,122,0)');c.fillStyle=r1;c.fillRect(0,0,W,H);
    var r2=c.createRadialGradient(0,H,0,0,H,W*.9);r2.addColorStop(0,'rgba(209,1,15,.38)');r2.addColorStop(1,'rgba(209,1,15,0)');c.fillStyle=r2;c.fillRect(0,0,W,H);
    var v=c.createRadialGradient(W/2,H/2,W*.35,W/2,H/2,Math.max(W,H)*.8);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.4)');c.fillStyle=v;c.fillRect(0,0,W,H);
    applyGrain(c,W,H,.9)}
  else{var g2=c.createLinearGradient(0,0,W,H);g2.addColorStop(0,'#FBF4E6');g2.addColorStop(1,'#F3E7CF');c.fillStyle=g2;c.fillRect(0,0,W,H);
    var r3=c.createRadialGradient(W*.85,H*.2,0,W*.85,H*.2,W*.7);r3.addColorStop(0,'rgba(255,255,255,.8)');r3.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r3;c.fillRect(0,0,W,H);applyGrain(c,W,H,.55)}
  var L={}; /* layout per format */
  if(fmt==='square')L={logo:{x:60,y:52,w:200},ph:{x:610,y:120,w:380,h:470},dc:{x:556,y:520,w:250,h:128},tx:{x:60,y:330,w:470,al:'left',sc:1},foot:{y:H-136,x:60,al:'left'},rib:64};
  else if(fmt==='story')L={logo:{x:(W-240)/2,y:90,w:240},ph:{x:270,y:340,w:540,h:600},dc:{x:330,y:850,w:420,h:178},tx:{x:W/2,y:1110,w:900,al:'center',sc:1.1},foot:{y:H-200,x:W/2,al:'center'},rib:90};
  else L={logo:{x:1000,y:24,w:150},ph:{x:58,y:42,w:250,h:400},dc:{x:30,y:380,w:210,h:92},tx:{x:372,y:110,w:740,al:'left',sc:.78},foot:{y:H-112,x:372,al:'left'},rib:46};
  var lg=dk?whiteLogo:fullLogo;img(c,lg,L.logo.x,L.logo.y,L.logo.w);
  if(brand)logoFrame(c,st.logo,L.ph.x,L.ph.y+(fmt==='story'?120:60),L.ph.w,fmt==='story'?420:(fmt==='square'?300:230),acc,st.sample);else photoArch(c,st.photo,L.ph.x,L.ph.y,L.ph.w,L.ph.h,acc,dk);
  dateCard(c,L.dc.x,brand?(fmt==='story'?L.dc.y:(fmt==='square'?L.dc.y-60:L.dc.y-60)):L.dc.y,L.dc.w,L.dc.h,fmt==='story'?1.45:(fmt==='square'?1:.78));
  /* text block */
  var sc=L.tx.sc,x=L.tx.x,al=L.tx.al,cy=L.tx.y;c.textAlign=al;
  /* badge pill */
  c.font=font(800,26*sc,FB);ls(c,4*sc);var bw=c.measureText(T.badge).width+44*sc,bx=al==='center'?x-bw/2:x;ls(c,0);
  c.fillStyle=acc;rrect(c,bx,cy-30*sc,bw,44*sc,22*sc);c.fill();c.fillStyle=dk?'#011F24':'#fff';c.font=font(800,22*sc,FB);ls(c,4*sc);c.textAlign='left';c.fillText(T.badge,bx+22*sc,cy+1*sc);ls(c,0);c.textAlign=al;cy+=36*sc;
  /* name */
  var nm=(d.name||'YOUR NAME').toUpperCase(),nl=nameLines(c,nm,L.tx.w,150*sc,52*sc);c.fillStyle=TXT;c.font=font(900,nl.s,FD);
  nl.l.forEach(function(l){cy+=nl.s*.92;c.fillText(l,x,cy)});cy+=14*sc;
  c.fillStyle=SUB;if(d.role){c.font=font(600,30*sc,FB);wrap(c,d.role,L.tx.w).slice(0,2).forEach(function(l){cy+=38*sc;c.fillText(l,x,cy)})}
  if(d.session){cy+=16*sc;c.fillStyle=SES;c.font='italic 400 '+(46*sc)+'px '+FS;wrap(c,'“'+d.session+'”',L.tx.w).slice(0,3).forEach(function(l){cy+=50*sc;c.fillText(l,x,cy)})}
  /* footer lines */
  c.textAlign=L.foot.al;c.fillStyle=dk?'#A9C2BE':'#435454';c.font=font(700,Math.max(15,24*k*(fmt==='story'?1.2:1)),FB);ls(c,1);
  c.fillText((fmt==='story'?'':'6th Annual BEAC Equity Conference  ·  ')+(fmt==='linkedin'||fmt==='story'?'':'I Hotel, Champaign  ·  ')+'#BEACEquity2027',L.foot.x,L.foot.y);ls(c,0);
  c.fillStyle=acc;c.font=font(800,Math.max(16,28*k*(fmt==='story'?1.2:1)),FB);c.fillText(d.link,L.foot.x,L.foot.y+Math.max(24,38*k*(fmt==='story'?1.2:1)));
  ribbon(c,W,H,L.rib,dk,k);
}
function dark(cv,fmt,d,st){render(cv,fmt,d,st,true)}
function light(cv,fmt,d,st){render(cv,fmt,d,st,false)}

window.BEAC_DRAW={draw:function(cv,fmt,d,st){(d.style==='light'?light:dark)(cv,fmt,d,st||{})},TYPES:TYPES,SIZES:SIZES,fullLogo:fullLogo,whiteLogo:whiteLogo};
})();
