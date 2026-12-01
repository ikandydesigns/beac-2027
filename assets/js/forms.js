/* BEAC 2027 — form engine + every form definition.
   Any element with data-form="id" opens that form in a modal.
   Any element with data-form-embed="id" renders it inline.
   PROTOTYPE: forms validate and show a success screen but send nothing. */
(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var uid=0;

/* ---------- tiny field builders ---------- */
function O(a){return a.map(function(s){var p=s.split('|');return {v:p[0],t:p[1]||p[0],s:p[2]||''}})}
function f(type,name,label,o){return Object.assign({type:type,name:name,label:label},o||{})}
var T=function(n,l,o){return f('text',n,l,o)};
var EM=function(n,l,o){return f('email',n,l,Object.assign({ac:'email'},o||{}))};
var TEL=function(n,l,o){return f('tel',n,l,Object.assign({ac:'tel'},o||{}))};
var URL_=function(n,l,o){return f('url',n,l,o)};
var TA=function(n,l,o){return f('textarea',n,l,o)};
var SEL=function(n,l,opts,o){return f('select',n,l,Object.assign({options:O(opts)},o||{}))};
var TILE=function(n,l,opts,o){return f('tiles',n,l,Object.assign({options:O(opts)},o||{}))};
var MULTI=function(n,l,opts,o){return f('multi',n,l,Object.assign({options:O(opts)},o||{}))};
var FILE=function(n,l,o){return f('file',n,l,o)};
var NAME=T('name','Your name',{req:1,half:1,ac:'name'});
var EMAIL=EM('email','Email address',{req:1,half:1});
var ORG=T('org','School, district, or organization',{ac:'organization'});
var CONSENT=f('consent','consent','Yes, BEAC may contact me with conference updates. I can unsubscribe any time.',{req:1});
var ROLES=['teacher|Classroom teacher|I want tools I can use Monday','coach|Instructional coach','school|School administrator|I lead a building','district|District leader|I lead across schools','partner|Community or business partner','other|Something else'];

/* ---------- the forms ---------- */
var FORMS={
register:{title:'Register',kicker:'2027 registration',intro:'Tell us who is coming and how you will pay. Under five minutes. Teams and purchase orders welcome.',submit:'Complete registration',
 steps:[
  {t:'Who is registering?',f:[TILE('who','',['individual|Just me|One attendee','group|A team or district|Two or more attendees on one invoice'],{req:1})]},
  {t:'Your details.',sub:'The person who receives the confirmation.',f:[NAME,EMAIL,TEL('phone','Phone',{half:1}),T('org','School, district, or organization',{req:1,ac:'organization'}),T('title','Your title',{half:1}),SEL('role','Your role',['teacher|Classroom teacher','coach|Instructional coach','school|School administrator','district|District leader','board|School board member','partner|Community or business partner','other|Something else'],{req:1,half:1})]},
  {t:'Your registration rate.',sub:'Per person.',f:[
    TILE('rate','',['early|Early bird, $250|Per person. The best price, while it lasts.','general|General, $300|Per person, once early bird ends.'],{req:1}),
    SEL('size','How many people are attending?',['2-5|2 to 5','6-10|6 to 10','11-20|11 to 20','20+|More than 20'],{req:1,show:{n:'who',v:['group']}}),
    TA('names','Attendee names and emails, one per line',{req:1,rows:4,show:{n:'who',v:['group']},hint:'Names print on badges, so spell them as they should appear.'})]},
  {t:'Make it work for you.',f:[
    SEL('meal','Meal preference',['none|No restrictions','veg|Vegetarian','vegan|Vegan','gf|Gluten-free','halal|Halal','kosher|Kosher','other|Other (tell us below)'],{half:1}),
    TILE('cpdh','Professional learning credit',['yes|Yes, send me CPDH documentation|Up to 6 CPDHs','no|Not needed'],{half:1}),
    TA('diet','Allergies or dietary details',{rows:2}),
    TILE('access','Does anyone need an accessibility accommodation?',['no|No','yes|Yes'],{req:1}),
    TA('accessdetail','What would help?',{req:1,rows:3,show:{n:'access',v:['yes']},hint:'Share only what you are comfortable sharing. We coordinate with the venue.'})]},
  {t:'How will you pay?',f:[
    TILE('pay','',['card|Credit card|We email a secure payment link','po|Purchase order|Your business office sends it','check|Check|Mail it to BEAC','invoice|Invoice me|W-9 available on request'],{req:1}),
    T('po','Purchase order number',{half:1,show:{n:'pay',v:['po']}}),
    EM('bizemail','Business office email',{half:1,show:{n:'pay',v:['po','invoice']}}),
    TA('notes','Billing address or anything else we should know',{rows:2}),
    f('consent','consent','BEAC may contact me about my registration and conference updates.',{req:1})]}],
 done:{t:'You are registered.',m:'Thanks, {name}. A confirmation and payment instructions are on their way by email. If anything is missing, a BEAC team member will follow up.',next:[['Get the supervisor letter','bring-your-team.html'],['Plan your trip','hotel-travel.html']]}},

partner:{title:'Partner with us',kicker:'Sponsors, exhibitors and advertisers',intro:'Tell us what you have in mind. We match you to the right option and handle the rest, from invoice to logo placement.',submit:'Send to the team',
 steps:[
  {t:'What would you like to do?',f:[MULTI('kind','Pick all that apply',['sponsor|Sponsor the conference|Levels from Bronze to Platinum','exhibit|Exhibit or vendor table|Meet educators and leaders','ad|Program book ad|Full, half or quarter page'],{req:1})]},
  {t:'Who is partnering with us?',f:[T('org','Organization or business',{req:1,ac:'organization'}),NAME,T('title','Your title',{half:1}),EMAIL,TEL('phone','Phone',{half:1}),URL_('site','Website',{half:1})]},
  {t:'A few details.',f:[
    TILE('level','Sponsorship level you are curious about',['bronze|Bronze|Visibility and a booth','silver|Silver|Reception sponsor','gold|Gold|Keynote luncheon sponsor','platinum|Platinum|Premier partner','unsure|Not sure yet|Help me choose'],{req:1,show:{n:'kind',v:['sponsor']}}),
    SEL('type','What best describes your table?',['materials|Curriculum or instructional materials','tech|Technology or software','pd|Professional development provider','consulting|Consulting or services','univ|University or nonprofit','other|Other'],{req:1,show:{n:'kind',v:['exhibit']}}),
    TA('desc','What will you share at your table?',{rows:3,show:{n:'kind',v:['exhibit']},hint:'For the vendor directory. Short and specific.'}),
    MULTI('needs','Table needs',['power|Electricity','wifi|Wi-Fi','space|Extra table space'],{show:{n:'kind',v:['exhibit']}}),
    TILE('adsize','Ad size',['full|Full page','half|Half page','quarter|Quarter page','unsure|Not sure yet'],{req:1,show:{n:'kind',v:['ad']}}),
    TILE('pay','Payment',['card|Card','check|Check','po|Purchase order'],{show:{n:'kind',v:['sponsor','exhibit','ad']}}),
    FILE('logo','Logo or ad artwork (you can send it later)',{accept:'.eps,.svg,.pdf,.ai,.png,.jpg',hint:'Vector logos stay sharp at every size.'}),
    TA('goals','What would you like to achieve?',{rows:3}),
    f('consent','consent','BEAC may contact me about partnering.',{req:1})]}],
 done:{t:'Received.',m:'Thanks, {name}. A BEAC team member will reply soon to talk through options and next steps.',next:[['See sponsorship levels','sponsor.html#levels'],['Back to the site','index.html']]}},

survey:{title:'Tell us how we did',kicker:'After the conference',intro:'Two minutes. Your answers shape next year, and we read every comment.',submit:'Send my feedback',
 steps:[
  {t:'Overall, how was it?',f:[TILE('overall','Rate the conference overall (10 = excellent)',['10|10','9|9','8|8','7|7','6|6','5|5','4|4','3|3','2|2','1|1'],{req:1}),TILE('recommend','How likely are you to recommend it to a colleague?',['yes|Definitely','probably|Probably','unsure|Not sure','no|Probably not'],{req:1})]},
  {t:'What worked?',f:[MULTI('best','What was most valuable?',['keynote|Keynote','breakouts|Breakout sessions','workshops|Workshops','networking|Networking','expo|Expo and partners','venue|Venue and hotel','food|Food and breaks'],{req:1}),TA('try','One thing you will try on Monday',{rows:3,req:1})]},
  {t:'What could be better?',f:[TA('better','What would make it better next year?',{rows:3}),TA('topics','Topics or speakers you would like to see',{rows:3}),MULTI('who','Which best describes you?',['teacher|Teacher','school|School leader','district|District leader','partner|Partner or vendor','other|Other'])]},
  {t:'Stay in touch?',f:[T('name','Name (optional)',{half:1,ac:'name'}),EM('email','Email (optional)',{half:1}),f('consent','consent','You may quote my comments anonymously.')]}],
 done:{t:'Thank you.',m:'Your feedback helps us make 2028 better.',next:[['Back to the site','index.html']]}},

seat:{title:'Save my seat',kicker:'Registration list',intro:'Registration opens soon. Tell us who you are and you will be first in line.',submit:'Save my seat',
 steps:[
  {t:'Who is coming to Champaign?',f:[TILE('role','',ROLES,{req:1})]},
  {t:'Where should we send your seat?',sub:'One email the day registration opens. That is it.',f:[NAME,EMAIL,ORG]},
  {t:'Bringing a team?',sub:'Groups register in one transaction, and districts can pay by purchase order.',f:[
    TILE('team','How many people might come?',['1|Just me','2-5|2 to 5 people','6-10|6 to 10 people','11+|11 or more'],{req:1}),
    TILE('po','Will your district pay by purchase order?',['yes|Yes','no|No, card or check','unsure|Not sure yet'],{show:{n:'team',v:['2-5','6-10','11+']}}),
    MULTI('alerts','Extras (optional)',['early|Alert me before the early-bird rate ends|The best price goes to people who register early','speakers|Tell me when speakers are announced']),
    CONSENT]}],
 done:{t:'Your seat is saved.',m:'You are on the registration list, {name}. We will email you the moment it opens. While you wait, make the case to your team.',next:[['Get the supervisor letter','bring-your-team.html'],['Add it to your calendar','calendar.html']]}},

interest:{title:'What brings you to BEAC?',kicker:'Start here',intro:'One question decides what you hear from us, so it only ever matters to you.',submit:'Send my preferences',
 steps:[
  {t:'What brings you here?',f:[TILE('interest','',['attend|I want to attend|Two days of practical equity work','present|I want to present|Share what works in my school','sponsor|I want to sponsor or exhibit|Stand with this work','volunteer|I want to volunteer|Help make the days run','informed|Just keep me informed'],{req:1})]},
  {t:'Who should we write to?',f:[NAME,EMAIL,ORG]},
  {t:'A little more, so it fits.',f:[
    SEL('role','Your role',ROLES.map(function(r){var p=r.split('|');return p[0]+'|'+p[1]}),{show:{n:'interest',v:['attend','informed']}}),
    TA('topic','What would you like to present about?',{rows:3,hint:'A sentence or two. The full proposal comes later.',show:{n:'interest',v:['present']}}),
    MULTI('interests','What are you interested in?',['sponsor|Sponsorship','exhibit|Exhibit table','ad|Program book ad'],{show:{n:'interest',v:['sponsor']}}),
    MULTI('roles','Where would you like to help?',['desk|Registration desk','rooms|Room host','stage|Stage and screens','any|Wherever needed'],{show:{n:'interest',v:['volunteer']}}),
    CONSENT]}],
 done:{t:'You are in.',m:'Thanks, {name}. We will send updates that match what you told us.',next:[['See the two days','agenda.html'],['Explore the venue','hotel-travel.html']]}},

group:{title:'Plan a group registration',kicker:'Districts and teams',intro:'Tell us about your team and we will set it up with you, including purchase orders.',submit:'Send group request',
 steps:[
  {t:'Tell us about your team.',f:[T('org','District or organization',{req:1,ac:'organization'}),NAME,T('title','Your title',{half:1}),EMAIL,TEL('phone','Phone',{half:1}),SEL('size','How many people will attend?',['2-5|2 to 5','6-10|6 to 10','11-20|11 to 20','20+|More than 20'],{req:1,half:1})]},
  {t:'How will you pay?',f:[TILE('po','Purchase order?',['yes|Yes, by purchase order','no|No, card or check','unsure|Not sure yet'],{req:1}),MULTI('needs','What would help?',['w9|W-9','invoice|Invoice or quote','letter|Justification letter','hotel|Hotel information']),TA('notes','Anything else?',{rows:3}),f('consent','consent','BEAC may contact me about this request.',{req:1})]}],
 done:{t:'Request received.',m:'A BEAC team member will follow up about group and purchase-order registration.',next:[['Justification letter and cost worksheet','bring-your-team.html'],['W-9 and invoices','w9.html']]}},

proposal:{title:'Submit a session',kicker:'Call for presenters',intro:'About ten minutes. If your session is still taking shape, submit anyway.',submit:'Submit my proposal',
 steps:[
  {t:'First, who are you?',f:[T('name','Full name (as it should appear in the program)',{req:1,half:1,ac:'name'}),T('cred','Credentials or title',{half:1}),T('org','Role and organization',{req:1}),EMAIL,TEL('phone','Phone',{half:1}),TA('bio','Brief bio',{req:1,words:[30,120],rows:4,hint:'About 50 words, in the third person.'})]},
  {t:'What will you teach?',f:[T('title','Session title',{req:1}),TA('desc','Session description',{req:1,words:[75,100],rows:6,hint:'Written to attendees: what happens in the room and what they take away.'}),T('o1','Learning objective 1',{req:1,hint:'By the end of this session, participants will be able to...'}),T('o2','Learning objective 2',{half:1}),T('o3','Learning objective 3',{half:1})]},
  {t:'Who is it for, and how will it run?',f:[TILE('format','Format',['breakout|Breakout presentation','workshop|Hands-on workshop or toolkit','panel|Panel','other|Other'],{req:1}),SEL('topic','Topic area',['inclusive|Inclusive teaching and AI','leadership|Equity-centered leadership','wellbeing|Educator wellbeing and burnout','restorative|Restorative practices and discipline','curriculum|Culturally responsive curriculum','community|Family and community partnership','policy|Policy and systems','other|Other'],{req:1,half:1,hint:'2027 topic areas to be confirmed.'}),SEL('level','Experience level',['new|New to this work','practicing|Practicing','advanced|Advanced','all|All levels'],{half:1}),MULTI('audience','Primary audience',['teachers|Classroom teachers','building|Building administrators','district|District leaders','all|All educators'],{req:1}),TA('co','Co-presenters (names and roles)',{rows:2})]},
  {t:'One last thing.',f:[TILE('access','Do you need an accessibility accommodation to present?',['no|No','yes|Yes'],{half:1}),TA('accessdetail','What would help?',{rows:2,show:{n:'access',v:['yes']}}),f('consent','vol','I understand presenting is voluntary and unpaid.',{req:1}),f('consent','ok','My information is accurate and may be used to describe my session if accepted.',{req:1})]}],
 done:{t:'Proposal received.',m:'Thank you, {name}. A confirmation will come by email. Dr. Young, Dr. Rice and the board reviewers read every proposal, and decisions go out by the date on the call-for-presenters page.',next:[['Meet past presenters','speakers.html#past'],['See the two days','agenda.html']]}},

'presenter-info':{title:'About you',kicker:'Speaker Hub',intro:'One per presenter and co-presenter.',submit:'Submit my information',
 steps:[
  {t:'Your program details.',f:[T('name','Full name (as it should appear in the program)',{req:1,half:1,ac:'name'}),T('pron','Name pronunciation',{half:1,hint:'Phonetic spelling, for your introduction.'}),T('cred','Credentials or title',{half:1}),T('org','Role and organization',{req:1,half:1}),EMAIL,TEL('mobile','Mobile (conference week only)',{half:1})]},
  {t:'Your bios and headshot.',f:[TA('short','Short bio',{req:1,words:[35,65],rows:3,hint:'About 50 words, for the program and your introduction.'}),TA('full','Full bio',{req:1,words:[150,250],rows:7,hint:'150 to 250 words, for the website.'}),FILE('headshot','Headshot',{req:1,accept:'.jpg,.jpeg,.png',hint:'Head and shoulders, plain background. Name it Lastname_Firstname_Headshot.'})]},
  {t:'Details we plan around.',f:[URL_('site','Organization website',{half:1}),T('social','Social handles',{half:1}),T('book','Book or product to list with your bio'),T('diet','Dietary needs',{half:1}),T('access','Accessibility needs',{half:1}),T('emn','Emergency contact (name)',{half:1}),TEL('emp','Emergency contact phone',{half:1})]}],
 done:{t:'Got it.',m:'Your presenter information was received. Next up: your session details.',next:[['Session details','form:session-details'],['AV and tech','form:av-tech']]}},

'session-details':{title:'Session details',kicker:'Speaker Hub',intro:'One per session. This text is published, so write it the way you want attendees to read it.',submit:'Submit session details',
 steps:[
  {t:'The session, as attendees will see it.',f:[T('title','Final session title',{req:1}),TA('desc','Session description',{req:1,words:[75,100],rows:6}),T('o1','Learning objective 1',{req:1}),T('o2','Learning objective 2',{half:1}),T('o3','Learning objective 3',{half:1})]},
  {t:'Format and room.',f:[TILE('format','Format',['breakout|Breakout presentation','workshop|Hands-on workshop or toolkit','panel|Panel','other|Other'],{req:1}),MULTI('audience','Primary audience',['teachers|Classroom teachers','building|Building administrators','district|District leaders','all|All educators'],{req:1}),TA('co','Co-presenters',{rows:2,hint:'Each must also complete the About you form.'}),TA('room','Room setup you require',{rows:2})]}],
 done:{t:'Session saved.',m:'Your final session details were received.',next:[['AV and tech needs','form:av-tech'],['Make my share graphic','presenter-promo-kit.html']]}},

'av-tech':{title:'AV and tech',kicker:'Speaker Hub',intro:'Rooms are set once, from this form.',submit:'Submit AV needs',
 steps:[
  {t:'What do you need in the room?',f:[MULTI('av','Check all that apply',['laptop|Connect my own laptop','conf|Conference laptop provided','clicker|Clicker or remote','podium|Podium microphone','hand|Handheld microphone','panel|Panel microphones','speakers|Speakers for audio or video','flip|Flip chart and markers']),T('adapter','My laptop output or adapter',{half:1,show:{n:'av',v:['laptop']}}),T('internet','Internet-dependent activity (describe)'),TA('other','Anything else',{rows:2})]},
  {t:'Slides and handouts.',f:[FILE('slides','Slides',{accept:'.pptx,.ppt,.pdf,.key',hint:'Or share a link below. Accepted formats to be confirmed.'}),URL_('link','Link to slides',{half:1}),TILE('handouts','Handouts',['digital|Digital handout in the program','print|I will bring printed copies','none|None'],{half:1})]}],
 done:{t:'AV needs received.',m:'We will set your room from this. Bring a USB backup of your slides.',next:[['Back to the hub','speaker-hub.html']]}},

agreement:{title:'Presenter agreement',kicker:'Speaker Hub',intro:'A volunteer commitment to a community of peers.',submit:'Sign and submit',
 steps:[
  {t:'Read and agree.',sub:'1. I will present my session at my assigned time on April 22 or 23, 2027, and tell the team early if an emergency prevents me. 2. I will meet the deadlines in the Speaker Hub; the printed program locks about six weeks before the conference. 3. My title, description and bio are accurate and may be published. 4. My session will be respectful, inclusive, and free of commercial promotion. 5. My session may be photographed or recorded per the policy in the FAQ. 6. Presenting is voluntary and unpaid.',f:[NAME,T('session','Session title',{req:1,half:1}),f('date','date','Date',{req:1,half:1}),f('consent','agree','I have read and agree to the presenter expectations above. Typing my name above is my signature.',{req:1})]}],
 done:{t:'Signed.',m:'Thank you, {name}. Your agreement was received. Next, let your network know you are in.',next:[['Make my share graphic','presenter-promo-kit.html'],['Back to the hub','speaker-hub.html']]}},

'sponsor-inquiry':{title:'Sponsor the conference',kicker:'Sponsorship inquiry',intro:'Tell us a little. We match you to the right level and handle everything from invoice to logo placement.',submit:'Send inquiry',
 steps:[
  {t:'Who is partnering with us?',f:[T('org','Organization',{req:1,ac:'organization'}),NAME,T('title','Your title',{half:1}),EMAIL,TEL('phone','Phone',{half:1})]},
  {t:'What would you like to do?',f:[TILE('level','Level you are curious about',['bronze|Bronze|Visibility and a booth','silver|Silver|Reception sponsor','gold|Gold|Keynote luncheon sponsor','platinum|Platinum|Premier partner','unsure|Not sure yet|Help me choose'],{req:1}),MULTI('also','Also interested in',['exhibit|Exhibit table','ad|Program book ad','inkind|In-kind or session sponsorship']),TA('goals','What would you like to achieve?',{rows:3}),f('consent','consent','BEAC may contact me about sponsorship.',{req:1})]}],
 done:{t:'Inquiry received.',m:'Thanks, {name}. A BEAC team member will reply soon to talk through options.',next:[['See sponsorship levels','sponsor.html#levels'],['Program book ads','program-ad.html']]}},

'sponsor-intake':{title:'Sponsor information',kicker:'Confirmed sponsors',intro:'One form per sponsor. It drives your invoice, logo placement and passes.',submit:'Submit sponsor information',
 steps:[
  {t:'Your organization.',f:[T('org','Organization name (exactly as it should appear in print)',{req:1}),SEL('level','Sponsorship level',['bronze|Bronze','silver|Silver','gold|Gold','platinum|Platinum','other|Other (as agreed)'],{req:1,half:1}),URL_('site','Website for your sponsor link',{half:1}),T('pn','Primary contact',{req:1,half:1}),EM('pe','Primary contact email',{req:1,half:1}),TEL('pp','Primary contact phone',{half:1}),T('bn','Billing contact (if different)',{half:1}),EM('be','Billing contact email',{half:1})]},
  {t:'Payment and logo.',f:[TILE('pay','Payment method',['card|Card','check|Check','po|Purchase order'],{req:1}),FILE('logo','Logo (vector file required)',{req:1,accept:'.eps,.svg,.pdf,.png,.jpg',hint:'EPS, SVG or vector PDF stay sharp at every size. If you have none, upload your largest PNG or JPG.'}),T('social','Social handles',{half:1}),TILE('exh','Exhibitor table?',['yes|Yes','no|No'],{half:1}),TA('passes','Names of attendees using your passes',{rows:3}),TA('notes','Anything we should know',{rows:2})]}],
 done:{t:'Information received.',m:'We will confirm receipt of every item as it arrives, so nothing sits in doubt.',next:[['Invoice and W-9','w9.html']]}},

exhibitor:{title:'Apply for a table',kicker:'Exhibit and vendor tables',intro:'Applications are reviewed in order. Space is limited.',submit:'Submit application',
 steps:[
  {t:'Who are you?',f:[T('org','Organization or business',{req:1,ac:'organization'}),NAME,EMAIL,TEL('phone','Phone',{half:1}),URL_('site','Website',{half:1})]},
  {t:'What will you share?',f:[SEL('type','What best describes you?',['materials|Curriculum or instructional materials','tech|Technology or software','pd|Professional development provider','consulting|Consulting or services','univ|University or nonprofit','other|Other'],{req:1}),TA('desc','What will you share at your table?',{req:1,words:[20,80],rows:4,hint:'For the vendor directory. Short and specific.'}),MULTI('needs','Table needs',['power|Electricity','wifi|Wi-Fi','space|Extra table space']),FILE('logo','Logo (vector preferred)',{accept:'.eps,.svg,.pdf,.png,.jpg'}),f('consent','policy','I have read the exhibitor expectations and agree to follow them.',{req:1})]}],
 done:{t:'Application received.',m:'Thanks, {name}. We will confirm and send acceptance details.',next:[['Sponsor instead','sponsor.html']]}},

'program-ad':{title:'Reserve a program ad',kicker:'Program book',intro:'In every attendee\'s hands, long after the sessions end.',submit:'Reserve my ad',
 steps:[
  {t:'Who is advertising?',f:[T('org','Organization',{req:1,ac:'organization'}),NAME,EMAIL,TEL('phone','Phone',{half:1})]},
  {t:'Your ad.',f:[TILE('size','Ad size',['full|Full page','half|Half page','quarter|Quarter page','unsure|Not sure yet'],{req:1}),TILE('pay','Payment',['card|Card','check|Check','po|Purchase order'],{req:1}),FILE('art','Artwork (you can send it later)',{accept:'.pdf,.eps,.ai,.png,.jpg',hint:'Print-ready files preferred.'}),TA('notes','Notes',{rows:2}),f('consent','ok','I understand artwork is due at the program content lock.',{req:1})]}],
 done:{t:'Ad reserved.',m:'We will confirm availability and send an invoice.',next:[['Become a sponsor','sponsor.html']]}},

volunteer:{title:'Volunteer',kicker:'The people behind the day',intro:'Show up early, stay late, care about the details nobody sees. We see you.',submit:'Sign me up',
 steps:[
  {t:'Where would you shine?',f:[MULTI('roles','Pick as many as you like',['desk|Registration and check-in|Welcome people at the desk','badges|Badges and materials|Setup the day before','rooms|Room host|Keep sessions on time','stage|Stage and screens|Slides, cues and timing','wayfinding|Wayfinding and support','care|Speaker and sponsor care','any|Wherever needed'],{req:1})]},
  {t:'When can you help?',f:[MULTI('when','Check all that apply',['wed|Wednesday, April 21 (setup)','thu|Thursday, April 22','fri|Friday, April 23'],{req:1})]},
  {t:'How do we reach you?',f:[NAME,EMAIL,TEL('phone','Phone',{half:1}),T('org','School or organization',{half:1}),TA('exp','Anything we should know?',{rows:3}),TILE('access','Do you need an accessibility accommodation?',['no|No','yes|Yes'],{half:1}),TA('accessdetail','What would help?',{rows:2,show:{n:'access',v:['yes']}}),f('consent','consent','BEAC may contact me about volunteering.',{req:1})]}],
 done:{t:'Welcome to the team.',m:'Thank you, {name}. We will be in touch with next steps.',next:[['See the two days','agenda.html']]}},

membership:{title:'BEAC membership',kicker:'Stay connected all year',intro:'The conference is two days. The community is all year.',submit:'Keep me posted',
 steps:[
  {t:'Membership for...',f:[TILE('type','',['individual|Myself','district|My school or district','org|My organization'],{req:1})]},
  {t:'Tell us who you are.',f:[NAME,EMAIL,T('org','Organization',{show:{n:'type',v:['district','org']}}),CONSENT]}],
 done:{t:'We will keep you posted.',m:'Membership details are being finalized. You will be first to know.',next:[['About BEAC','about.html']]}},

contact:{title:'Talk to us',kicker:'Contact',intro:'A real person on the team will reply.',submit:'Send message',
 steps:[
  {t:'What is this about?',f:[TILE('topic','',['registration|Registration or purchase orders','paperwork|W-9, invoice or receipt','change|Change or transfer a registration','access|Accessibility','present|Presenting','partner|Sponsoring or exhibiting','volunteer|Volunteering','other|Something else'],{req:1})]},
  {t:'Your message.',f:[NAME,EMAIL,T('org','School or organization',{ac:'organization'}),T('order','Order or confirmation number',{half:1,show:{n:'topic',v:['paperwork','change']}}),T('po','Purchase order number',{half:1,show:{n:'topic',v:['paperwork']}}),TA('msg','Your message',{req:1,rows:6,hint:'For a W-9 or invoice, tell us which documents you need.'}),f('consent','consent','BEAC may contact me about this message.',{req:1})]}],
 done:{t:'Message sent.',m:'Thanks, {name}. We will reply by email.',next:[['Read the FAQ','faq.html']]}},

'manage-reg':{title:'Change my registration',kicker:'Manage your registration',intro:'Update details, transfer to a colleague, or get a copy of your receipt.',submit:'Send request',
 steps:[
  {t:'What do you need?',f:[TILE('type','',['update|Update my details','transfer|Transfer to a colleague','receipt|Copy of my confirmation or receipt','refund|Cancellation or refund question'],{req:1})]},
  {t:'Find your registration.',f:[NAME,EMAIL,T('order','Order number',{half:1,hint:'If you have one.'}),T('org','School or organization',{half:1}),T('nn','Colleague\'s name',{half:1,show:{n:'type',v:['transfer']}}),EM('ne','Colleague\'s email',{half:1,show:{n:'type',v:['transfer']}}),TA('notes','Details',{rows:3})]}],
 done:{t:'Request received.',m:'We will confirm changes by email.',next:[['Registration policy','registration-policy.html']]}},

w9:{title:'W-9 and invoices',kicker:'Paperwork for your business office',intro:'Tell us what you need and we will send it promptly.',submit:'Send request',
 steps:[
  {t:'What do you need?',f:[MULTI('docs','Check all that apply',['w9|W-9','invoice|Invoice','quote|Quote or cost estimate','poack|Purchase order acknowledgment','receipt|Payment receipt'],{req:1})]},
  {t:'Where should it go?',f:[T('org','District or organization',{req:1,ac:'organization'}),NAME,EMAIL,SEL('for','This is for',['reg|Registration (individual)','group|Group registration','sponsor|Sponsorship','exhibit|Exhibitor table','ad|Program book ad'],{req:1,half:1}),T('po','Purchase order number',{half:1}),TA('notes','Billing address or special instructions',{rows:3})]}],
 done:{t:'Request received.',m:'BEAC finance will reply by email.',next:[['Registration and POs','register.html#po']]}},

accommodation:{title:'Accessibility request',kicker:'Everyone belongs in the room',intro:'Tell us what you need. Share only what you are comfortable sharing.',submit:'Send request',
 steps:[
  {t:'What would help?',f:[MULTI('type','Check all that apply',['mobility|Mobility or physical access','interp|Sign language or interpretation','format|Materials in another format','diet|Dietary needs','quiet|Quiet or rest space','other|Other'],{req:1})]},
  {t:'How do we reach you?',f:[NAME,EMAIL,TA('details','Tell us more',{rows:4})]}],
 done:{t:'Request received.',m:'We will follow up and coordinate with the venue.',next:[['Know before you go','know-before-you-go.html']]}},

'speaker-alerts':{title:'Speaker announcements',kicker:'Be first to know',intro:'We will email you when the keynote and featured speakers are announced.',submit:'Notify me',
 steps:[{t:'Where do we send it?',f:[NAME,EMAIL,CONSENT]}],
 done:{t:'You are on the list.',m:'We will tell you the moment speakers are announced.',next:[['See the two days','agenda.html']]}}
};

Object.keys(FORMS).forEach(function(k){FORMS[k].id=k});
/* directory used by the Forms Center page */
window.BEAC_FORM_LIST=Object.keys(FORMS);
window.BEAC_FORMS=FORMS;
/* guide info for every form: minutes, who it is for, what to have ready, and whether it is private */
var META={
 register:{t:5,g:'Attendees and districts',who:['attendee','district'],d:'Register yourself or your whole team. Rates, meals, accessibility and payment, in one place.',ready:['Your name and email','Team size and attendee names, if bringing a team','Purchase order details, if paying that way']},
 partner:{t:3,g:'Sponsors and exhibitors',who:['sponsor','exhibitor'],d:'Sponsor, exhibit or advertise. One form.',ready:['Your organization','What you would like to do','Logo or artwork, if you have it']},
 survey:{t:2,private:1,g:'After the conference',who:['attendee'],d:'A two-minute survey for attendees after the conference.',ready:['Nothing to prepare']},
 seat:{t:2,g:'Attendees and districts',who:['attendee','district','curious'],d:'Join the registration list. First in line when seats open, plus the early-bird alert.',ready:['Your name and email','A rough headcount if you are bringing a team']},
 interest:{t:1,g:'Community',who:['attendee','presenter','sponsor','volunteer','curious'],d:'One question that tailors the updates you receive.',ready:['Your email']},
 group:{t:3,g:'Attendees and districts',who:['district'],d:'Plan a team registration, including purchase orders and paperwork for your business office.',ready:['Team size','Whether you will pay by purchase order']},
 'manage-reg':{t:2,g:'Attendees and districts',who:['attendee','district'],d:'Update details, transfer to a colleague, or get a copy of your receipt.',ready:['The name and email you registered with','Your order number, if you have it']},
 w9:{t:2,g:'Attendees and districts',who:['district','sponsor','exhibitor'],d:'Request BEAC\'s W-9, an invoice, a quote or a payment receipt.',ready:['Your organization name','Purchase order number, if you have one']},
 accommodation:{t:2,g:'Attendees and districts',who:['attendee','presenter','volunteer'],d:'Tell us what you need to take part fully, and we will coordinate with the venue.',ready:['Nothing required. Share only what you are comfortable sharing.']},
 proposal:{t:10,g:'Presenters',who:['presenter'],d:'Pitch a breakout, workshop or panel for the 2027 program.',ready:['A session title','A 75 to 100 word description','Up to three learning objectives','A short bio']},
 'speaker-alerts':{t:1,g:'Presenters',who:['attendee','presenter','curious'],d:'Be first to know who is on the stage.',ready:['Your email']},
 'sponsor-inquiry':{t:3,g:'Sponsors and exhibitors',who:['sponsor'],d:'Tell us who you are. We match you with the right sponsorship level.',ready:['Your organization','What you hope to achieve']},
 exhibitor:{t:4,g:'Sponsors and exhibitors',who:['exhibitor'],d:'Apply for an exhibit or vendor table.',ready:['A short description of what you will share','Your logo, vector if you have it']},
 'program-ad':{t:3,g:'Sponsors and exhibitors',who:['sponsor','exhibitor'],d:'Reserve a full, half or quarter page in the printed program.',ready:['Your ad size and payment method','Artwork, or send it later']},
 volunteer:{t:3,g:'Community',who:['volunteer'],d:'Pick your role and the times you can help.',ready:['Which days you are free']},
 membership:{t:1,g:'Community',who:['attendee','district','curious'],d:'Stay connected with BEAC all year.',ready:['Your email']},
 contact:{t:2,g:'Community',who:['attendee','district','presenter','sponsor','exhibitor','volunteer','curious'],d:'A real person on the team will reply.',ready:['Your question']},
 'presenter-info':{t:10,private:1,g:'Accepted presenters',who:['presenter'],d:'Program details, bios and headshot.',ready:['Short bio (about 50 words)','Full bio (150 to 250 words)','A high-resolution headshot']},
 'session-details':{t:8,private:1,g:'Accepted presenters',who:['presenter'],d:'The final title, description and objectives attendees will read.',ready:['Final title','75 to 100 word description','Learning objectives']},
 'av-tech':{t:4,private:1,g:'Accepted presenters',who:['presenter'],d:'What you need in the room, plus your slides.',ready:['Your laptop connection type','Slides, or a link']},
 agreement:{t:2,private:1,g:'Accepted presenters',who:['presenter'],d:'Six commitments, signed in one step.',ready:['Your session title']},
 'sponsor-intake':{t:6,private:1,g:'Confirmed sponsors',who:['sponsor'],d:'Logo, contacts, passes and payment for confirmed sponsors.',ready:['Vector logo (EPS, SVG or PDF)','Names of pass holders','Billing contact']}
};
window.BEAC_FORM_META=META;

/* ---------- engine ---------- */
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var TICK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
function renderField(fd,id){
  var cls='fld'+(fd.half?' half':'')+(fd.third?' third':'');
  var label=fd.label?esc(fd.label)+(fd.req&&fd.type!=='consent'?'<span class="rq" aria-hidden="true"> *</span>':''):'';
  var hint=fd.hint?'<p class="hint" id="'+id+'-h">'+esc(fd.hint)+'</p>':'';
  var attrs=' data-name="'+fd.name+'"'+(fd.show?' data-show=\''+JSON.stringify(fd.show)+'\'':'');
  var req=fd.req?' required aria-required="true"':'';
  var er='<p class="er" id="'+id+'-e" role="alert" hidden></p>';
  var t=fd.type;
  if(t==='text'||t==='email'||t==='tel'||t==='url'||t==='number'||t==='date'){
    return '<div class="'+cls+'"'+attrs+'><label for="'+id+'">'+label+'</label>'+hint+'<input id="'+id+'" name="'+fd.name+'" type="'+t+'"'+req+(fd.ac?' autocomplete="'+fd.ac+'"':'')+' aria-describedby="'+(fd.hint?id+'-h ':'')+id+'-e">'+er+'</div>';
  }
  if(t==='textarea'){
    return '<div class="'+cls+'"'+attrs+'><label for="'+id+'">'+label+'</label>'+hint+'<textarea id="'+id+'" name="'+fd.name+'" rows="'+(fd.rows||5)+'"'+req+(fd.words?' data-words="'+fd.words.join('-')+'"':'')+' aria-describedby="'+(fd.hint?id+'-h ':'')+id+'-e"></textarea>'+er+'</div>';
  }
  if(t==='select'){
    return '<div class="'+cls+'"'+attrs+'><label for="'+id+'">'+label+'</label>'+hint+'<select id="'+id+'" name="'+fd.name+'"'+req+' aria-describedby="'+id+'-e"><option value="">Select&hellip;</option>'+fd.options.map(function(o){return '<option value="'+esc(o.v)+'">'+esc(o.t)+'</option>'}).join('')+'</select>'+er+'</div>';
  }
  if(t==='tiles'||t==='multi'){
    var it=t==='tiles'?'radio':'checkbox';
    return '<fieldset class="'+cls+'"'+attrs+(fd.req?' data-req="1"':'')+'>'+(label?'<legend>'+label+'</legend>':'')+hint+'<div class="tiles">'+fd.options.map(function(o,i){return '<label class="tile" for="'+id+'-'+i+'"><input type="'+it+'" id="'+id+'-'+i+'" name="'+fd.name+'" value="'+esc(o.v)+'"><span><b>'+esc(o.t)+'</b>'+(o.s?'<small>'+esc(o.s)+'</small>':'')+'</span></label>'}).join('')+'</div>'+er+'</fieldset>';
  }
  if(t==='file'){
    return '<div class="'+cls+'"'+attrs+'><label for="'+id+'">'+label+'</label>'+hint+'<input id="'+id+'" name="'+fd.name+'" type="file"'+(fd.accept?' accept="'+fd.accept+'"':'')+req+'>'+er+'</div>';
  }
  if(t==='consent'){
    return '<div class="'+cls+'"'+attrs+'><label class="tile" for="'+id+'"><input type="checkbox" id="'+id+'" name="'+fd.name+'" value="yes" data-must="1"><span><b>'+esc(fd.label)+'</b></span></label>'+er+'</div>';
  }
  return '';
}

function Wizard(def,host,opts){
  opts=opts||{};
  var n=++uid, self=this, data={}, idx=0;
  var steps=def.steps;
  host.innerHTML='<div class="wiz" role="group" aria-label="'+esc(def.title)+'">'+
    '<div class="wiz-top"><div class="wiz-bar"><i></i></div><div class="wiz-meta"><span class="wm-k">'+esc(def.kicker||'')+'</span><span class="wm-s"></span></div></div>'+
    '<form novalidate><div class="wiz-body">'+steps.map(function(s,si){
      return '<section class="wiz-step" data-si="'+si+'"><h3 tabindex="-1">'+esc(s.t)+'</h3>'+(s.sub?'<p class="sub">'+esc(s.sub)+'</p>':(si===0&&def.intro?'<p class="sub">'+esc(def.intro)+'</p>':''))+'<div class="fgrid">'+s.f.map(function(fd,fi){return renderField(fd,'w'+n+'-'+si+'-'+fi)}).join('')+'</div></section>';
    }).join('')+'</div>'+
    '<div class="wiz-nav"><button type="button" class="wiz-back">&larr; Back</button><button type="submit" class="btn btn-red wiz-next">Next <span class="arr" aria-hidden="true">&rarr;</span></button></div>'+
    '<p class="wiz-note">Prototype: this form checks your answers but does not send them anywhere yet.</p></form>'+
    '<div class="wiz-done" tabindex="-1"><div class="tick">'+TICK+'</div><h3></h3><p class="lede" style="margin-inline:auto"></p><div class="next"></div></div></div>';
  var form=$('form',host), stepEls=$$('.wiz-step',host), bar=$('.wiz-bar i',host), meta=$('.wm-s',host);
  var M=META[def.id];
  if(M&&stepEls[0]){
    var info=document.createElement('div');info.className='wiz-info';
    info.innerHTML='<span class="wi-t">&#9201; About '+M.t+' minute'+(M.t>1?'s':'')+'</span><span>'+(steps.length>1?steps.length+' short steps':'1 step')+'</span><span class="wi-r"><b>Helpful to have:</b> '+M.ready.map(esc).join(' &middot; ')+'</span>';
    stepEls[0].insertBefore(info,$('.fgrid',stepEls[0]));
  }
  var backB=$('.wiz-back',host), nextB=$('.wiz-next',host);

  function val(name){
    var els=$$('[name="'+name+'"]',form);
    if(!els.length)return '';
    var e=els[0];
    if(e.type==='radio'){var c=els.filter(function(x){return x.checked})[0];return c?c.value:''}
    if(e.type==='checkbox'&&els.length>1||(e.type==='checkbox'&&e.closest('.tiles'))){return els.filter(function(x){return x.checked}).map(function(x){return x.value})}
    if(e.type==='checkbox')return e.checked?'yes':'';
    return e.value.trim();
  }
  function collect(){var d={};$$('[name]',form).forEach(function(e){d[e.name]=val(e.name)});return d}
  function condOK(c,d){if(!c)return true;var v=d[c.n];var arr=Array.isArray(v)?v:[v];return arr.some(function(x){return c.v.indexOf(x)>-1})}
  function applyCond(){
    var d=collect();
    $$('[data-show]',form).forEach(function(el){var c=JSON.parse(el.getAttribute('data-show'));var ok=condOK(c,d);el.hidden=!ok;$$('input,select,textarea',el).forEach(function(i){i.disabled=!ok})});
  }
  function stepVisible(si){var s=steps[si];return !s.show||condOK(s.show,collect())}
  function visIdx(){var v=[];steps.forEach(function(s,i){if(stepVisible(i))v.push(i)});return v}
  function setErr(el,msg){
    var w=el.closest('.fld');var er=$('.er',w);
    if(msg){er.textContent=msg;er.hidden=false;if(el.setAttribute&&el.tagName)el.setAttribute('aria-invalid','true')}
    else{er.hidden=true;er.textContent='';el.removeAttribute&&el.removeAttribute('aria-invalid')}
  }
  function validateStep(si){
    var bad=[];
    $$('.fld',stepEls[si]).forEach(function(w){
      if(w.hidden)return;
      if(w.tagName==='FIELDSET'){
        if(w.getAttribute('data-req')){var ok=$$('input:checked',w).length>0;var er=$('.er',w);er.hidden=ok;er.textContent=ok?'':'Please choose an option.';if(!ok)bad.push($('input',w))}
        return;
      }
      var c=$('input,select,textarea',w);if(!c)return;
      if(c.type==='checkbox'){if(!c.checked){setErr(c,'This confirmation is required.');bad.push(c)}else setErr(c,'');return}
      var v=(c.value||'').trim();
      if(c.required&&!v){setErr(c,'Please complete this field.');bad.push(c);return}
      if(v&&c.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){setErr(c,'Enter a valid email, like name@school.org.');bad.push(c);return}
      if(v&&c.type==='url'&&!/^https?:\/\/.+\..+/.test(v)){setErr(c,'Enter a full address starting with https://');bad.push(c);return}
      var wr=c.getAttribute('data-words');
      if(wr&&v){var p=wr.split('-'),cnt=v.split(/\s+/).length;if(cnt<+p[0]||cnt>+p[1]){setErr(c,'Please write '+p[0]+' to '+p[1]+' words (now '+cnt+').');bad.push(c);return}}
      setErr(c,'');
    });
    return bad;
  }
  function show(i,focus){
    idx=i;
    stepEls.forEach(function(s,si){s.classList.toggle('show',si===i)});
    var v=visIdx(),pos=v.indexOf(i);if(pos<0)pos=0;
    bar.style.width=Math.round(((pos+1)/v.length)*100)+'%';
    meta.textContent=v.length>1?'Step '+(pos+1)+' of '+v.length:'';
    var last=pos===v.length-1;
    nextB.innerHTML=(last?esc(def.submit||'Submit'):'Next')+' <span class="arr" aria-hidden="true">&rarr;</span>';
    backB.classList.toggle('off',pos===0);
    if(focus!==false){var h=$('h3',stepEls[i]);if(h)h.focus({preventScroll:true});}
    if(opts.onStep)opts.onStep();
  }
  function go(dir){
    applyCond();
    var v=visIdx(),pos=v.indexOf(idx);
    if(dir>0){
      var bad=validateStep(idx);
      if(bad.length){bad[0].focus();return}
      if(pos===v.length-1){finish();return}
      show(v[pos+1]);
    }else if(pos>0){show(v[pos-1])}
  }
  function finish(){
    var d=collect();
    var done=$('.wiz-done',host);
    $('h3',done).textContent=def.done.t;
    $('.lede',done).textContent=def.done.m.replace(/\{name\}/g,(d.name||'friend').split(' ')[0]);
    var nx=$('.next',done);nx.innerHTML='';
    (def.done.next||[]).forEach(function(x,i){
      var a=document.createElement(x[1].indexOf('form:')===0?'button':'a');
      a.className='btn '+(i===0?'btn-red':'btn-line');a.textContent=x[0];
      if(a.tagName==='A'){a.href=x[1]}else{a.type='button';a.setAttribute('data-form',x[1].slice(5))}
      nx.appendChild(a);
    });
    form.style.display='none';$('.wiz-top',host).style.display='none';done.classList.add('show');done.focus();
    if(opts.onDone)opts.onDone();
    try{console.info('[BEAC prototype] form submitted (not sent):',def.title,d)}catch(e){}
  }
  form.addEventListener('submit',function(e){e.preventDefault();go(1)});
  backB.addEventListener('click',function(){go(-1)});
  form.addEventListener('change',function(e){
    applyCond();
    var t=e.target;
    if(t.type==='file'){var h=t.closest('.fld').querySelector('.fn');if(!h){h=document.createElement('p');h.className='hint fn';t.closest('.fld').appendChild(h)}h.textContent=Array.prototype.map.call(t.files,function(x){return x.name}).join(', ')}
    if(t.type==='radio'){
      var st=stepEls[idx],flds=$$('.fld',st).filter(function(w){return !w.hidden});
      if(flds.length===1&&flds[0].tagName==='FIELDSET'&&flds[0].getAttribute('data-req')){var v=visIdx();if(v.indexOf(idx)<v.length-1)setTimeout(function(){go(1)},260)}
    }
  });
  $$('textarea[data-words]',form).forEach(function(t){
    var r=t.getAttribute('data-words').split('-');var c=document.createElement('div');c.className='wc';c.setAttribute('aria-live','polite');t.parentNode.insertBefore(c,$('.er',t.parentNode));
    var up=function(){var k=t.value.trim()?t.value.trim().split(/\s+/).length:0;c.textContent=k+' words (aim for '+r[0]+' to '+r[1]+')';c.classList.toggle('bad',k>0&&(k<+r[0]||k>+r[1]))};
    t.addEventListener('input',up);up();
  });
  $$('input:not([type=radio]):not([type=checkbox]):not([type=file]),select,textarea',form).forEach(function(el){el.addEventListener('input',function(){if(el.getAttribute('aria-invalid')){setErr(el,'')}})});
  self.prefill=function(p){
    Object.keys(p||{}).forEach(function(k){var els=$$('[name="'+k+'"]',form);els.forEach(function(e){if(e.type==='radio'||e.type==='checkbox'){if(e.value===p[k])e.checked=true}else e.value=p[k]})});
    applyCond();
    var fs=$$('fieldset[data-req]',stepEls[0]);
    if(fs.length===1&&$$('input:checked',fs[0]).length&&steps.length>1){show(visIdx()[1],false);return}
  };
  self.focus=function(){var h=$('h3',stepEls[idx]);var i=$('input:not([type=radio]):not([type=checkbox]):not([type=hidden]),select,textarea',stepEls[idx]);(i||h).focus({preventScroll:true})};
  applyCond();show(0,false);
}

/* ---------- modal + wiring ---------- */
var modal,lastOpener;
function ensureModal(){
  if(modal)return modal;
  modal=document.createElement('div');modal.className='modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Form');
  modal.innerHTML='<div class="mh" style="position:relative;width:100%;max-width:820px;margin:auto"><button type="button" class="modal-x" aria-label="Close form">&times;</button><div class="mb"></div></div>';
  document.body.appendChild(modal);
  modal.addEventListener('mousedown',function(e){if(e.target===modal)close()});
  $('.modal-x',modal).addEventListener('click',close);
  modal.addEventListener('keydown',function(e){
    if(e.key==='Tab'){var fs=$$('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select,textarea',modal).filter(function(x){return x.offsetParent!==null});if(!fs.length)return;var a=fs[0],z=fs[fs.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
  });
  return modal;
}
function open(id,prefill,opener){
  var def=FORMS[id];if(!def){console.warn('unknown form',id);return}
  ensureModal();lastOpener=opener||document.activeElement;
  var mb=$('.mb',modal);
  var w=new Wizard(def,mb,{});
  if(prefill)w.prefill(prefill);
  modal.classList.add('open');document.body.classList.add('lock');
  modal.scrollTop=0;setTimeout(function(){w.focus()},60);
  try{history.replaceState(null,'',location.pathname+location.search+'#form-'+id)}catch(e){}
}
function close(){
  if(!modal)return;modal.classList.remove('open');document.body.classList.remove('lock');$('.mb',modal).innerHTML='';
  try{if(location.hash.indexOf('#form-')===0)history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  if(lastOpener&&lastOpener.focus)lastOpener.focus();
}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-form]');
  if(b){e.preventDefault();var pre=null;try{pre=b.getAttribute('data-prefill')?JSON.parse(b.getAttribute('data-prefill')):null}catch(x){}
    if(modal&&modal.classList.contains('open')&&b.closest('.modal')){close();setTimeout(function(){open(b.getAttribute('data-form'),pre,null)},30)}else open(b.getAttribute('data-form'),pre,b)}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal&&modal.classList.contains('open'))close()});
$$('[data-form-embed]').forEach(function(h){var def=FORMS[h.getAttribute('data-form-embed')];if(def){var w=new Wizard(def,h,{});var p=h.getAttribute('data-prefill');if(p){try{w.prefill(JSON.parse(p))}catch(x){}}}});
if(location.hash.indexOf('#form-')===0){var fid=location.hash.slice(6);if(FORMS[fid])window.addEventListener('load',function(){open(fid)})}
/* newsletter mini form */
$$('form[data-mini]').forEach(function(m){m.addEventListener('submit',function(e){e.preventDefault();var i=$('input[type=email]',m);if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim())){var er=$('.er',m)||document.createElement('p');er.className='er';er.textContent='Enter a valid email address.';m.appendChild(er);i.focus();return}m.innerHTML='<p role="status" style="margin:0;font-weight:800;color:#fff">You are on the list. (Prototype: nothing was sent.)</p>'})});
window.BEAC_OPEN_FORM=open;
})();
