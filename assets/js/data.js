/* BEAC 2027 — content data for presenters and the agenda.
   HOW TO UPDATE: add a person to PRESENTERS_2027 or a session to SESSIONS_2027 and rebuild nothing —
   the Speakers and Two Days pages draw themselves from this file.
   Sources for PAST_PRESENTERS: bios and proposals in BEAC "Previous years" (no emails or phones are used). */

/* ---------- 2027 TRACKS (proposed from survey themes, 2025+2026) ---------- */
window.TRACKS=[
 {id:'classroom',name:'Classroom Practice',short:'Classroom',color:'#D1010F',topic:'curriculum',for:['teacher','school'],
  blurb:'Inclusive teaching, culturally meaningful activities, literacy and math, and using AI without leaving students behind.',
  leave:'a lesson, a protocol or a tool you can use Monday'},
 {id:'leadership',name:'Leadership & Systems',short:'Leadership',color:'#15931B',topic:'leadership',for:['school','district'],
  blurb:'Equity-centered leadership, hiring, procurement and policy, plus the legal update everyone asks about.',
  leave:'a decision framework your cabinet can use'},
 {id:'climate',name:'Climate, Discipline & Restorative Practice',short:'Climate & Discipline',color:'#D09D44',topic:'restorative',for:['teacher','school','district'],
  blurb:'Restorative interventions, dignity-centered discipline, belonging before behavior.',
  leave:'a discipline practice that holds students and keeps them in class'},
 {id:'wellbeing',name:'Wellbeing & Sustainability',short:'Wellbeing',color:'#04797A',topic:'wellbeing',for:['teacher','school','district'],
  blurb:'Educator burnout, student mental health, trauma-informed practice and healing-centered engagement.',
  leave:'a plan to sustain the people who sustain students'},
 {id:'community',name:'Family & Community Partnerships',short:'Community',color:'#7A3FA0',topic:'community',for:['school','district','partner'],
  blurb:'Parent engagement, school and business alliances, and how partners can help in ways that matter.',
  leave:'a partnership you can start next month'}
];
window.AUDIENCES=[{id:'teacher',name:'Teachers'},{id:'school',name:'School leaders'},{id:'district',name:'District leaders'},{id:'partner',name:'Partners'}];

/* ---------- 2027 SCHEDULE FRAMEWORK (proposed; times to be confirmed) ---------- */
window.DAYS_2027=[
 {id:'d1',name:'Thursday',date:'April 22',theme:'Open. Learn. Connect.',blocks:[
  {t:'7:30',label:'Check-in, coffee and expo opens',type:'bar',note:'Badges, program and a quiet start.'},
  {t:'9:00',label:'Welcome and keynote',type:'plenary',note:'The address that frames the two days.'},
  {t:'10:15',label:'Break and expo',type:'break',note:'Refreshments live in the expo hall, away from session rooms.'},
  {t:'10:45',label:'Breakout round 1',type:'round',id:'r1',len:'60 min'},
  {t:'11:55',label:'Breakout round 2',type:'round',id:'r2',len:'60 min'},
  {t:'12:55',label:'Lunch and legal and policy update',type:'plenary',note:'A recurring favorite. Short, practical and Q&A.'},
  {t:'2:00',label:'Hands-on workshops',type:'round',id:'w1',len:'90 min',workshop:true},
  {t:'3:30',label:'Break and expo',type:'break',note:'Sponsor time.'},
  {t:'3:55',label:'Breakout round 3',type:'round',id:'r3',len:'60 min'},
  {t:'5:30',label:'Networking reception',type:'social',note:'Structured introductions, then free mingling.'}]},
 {id:'d2',name:'Friday',date:'April 23',theme:'Go deeper. Commit. Carry it home.',blocks:[
  {t:'8:00',label:'Coffee and expo',type:'bar',note:'Open before the first session.'},
  {t:'8:45',label:'Community forum',type:'plenary',note:'Families, educators and partners in one conversation.'},
  {t:'10:00',label:'Breakout round 4',type:'round',id:'r4',len:'60 min'},
  {t:'11:10',label:'Breakout round 5',type:'round',id:'r5',len:'60 min'},
  {t:'12:15',label:'Lunch and expo',type:'break',note:'Last chance to visit partners.'},
  {t:'1:15',label:'Action-planning workshops',type:'round',id:'w2',len:'90 min',workshop:true},
  {t:'2:45',label:'Closing session',type:'plenary',note:'Commitments, thank-yous and a look ahead.'},
  {t:'3:15',label:'Close',type:'bar',note:'Safe travels.'}]}
];

/* ---------- 2027 SESSIONS (empty until confirmed) ----------
   Each: {day:'d1', round:'r1', track:'classroom', title:'', presenter:'', org:'', room:'', audience:['teacher'], takeaway:''} */
window.SESSIONS_2027=[];

/* ---------- 2027 PRESENTERS (empty until confirmed) ----------
   Each: {name:'', role:'', org:'', photo:'assets/img/people/xxx.jpg', track:'classroom', session:'', hook:'Come if you want to…', keynote:false} */
window.PRESENTERS_2027=[];

/* ---------- PAST PRESENTERS (from BEAC documents) ---------- */
window.PAST_PRESENTERS=[
 {name:'Alfred W. Tatum, Ph.D.',role:'Professor of Literacy Education, MSU Denver',year:'2026 keynote',group:'2026',keynote:true,photo:null,
  session:'The Mismeasure of Equity: The Advanced Literacy Development of Black Students Requires More',title:true,
  spiel:'The title says it all. Dr. Tatum came to our 2026 stage with one big idea: the advanced literacy development of Black students requires more than schools usually give it. He has spent a career on that question as a professor, a dean at UIC, provost at MSU Denver, and director of a reading clinic for 13 years.',
  bio:'Professor of Literacy Education and Executive Director of the MSU Denver Literacy Research Center and Clinic. He joined MSU Denver in 2021 as provost, was dean of the College of Education at the University of Illinois at Chicago, and directed the UIC Reading Clinic from 2007 to 2020.'},
 {name:'Aisha Huisar',role:'Educator, curator and equity consultant',year:'2025',group:'2025',photo:null,
  session:'Empowering Youth to C.A.R.E',title:true,
  spiel:'Forget the lecture. Aisha built a session around an exhibit. After co-organizing a family-friendly protest in Orland Park in 2020, she gathered interviews and, with local artists, turned them into A Child\'s Vision. Then she gave educators the C.A.R.E. mindset (Connect, Activate, Research, Express) to get students truly engaged.',
  bio:'An award-winning educator, curator and educational consultant committed to racial and social justice. Since 2010 she has been a classroom teacher and a district-wide Diversity, Equity and Inclusion trainer.'},
 {name:'Anni Keane',role:'Child welfare advocate and consultant',year:'2025',group:'2025',photo:null,
  session:'Community Connectors: School-Business Stakeholder Alliance',title:true,
  spiel:'Anni knows the child welfare system from the inside, and she used that to change laws. She founded the Nobody Ages Out Youth Initiative and helped pass seven bills for youth aging out of care. Then she showed schools and local businesses how to team up so students graduate career-ready and civically engaged.',
  bio:'A nationally recognized child welfare advocate who uses her lived experience in foster care and adoption to drive systems change. Now a Child Welfare Consultant, she advises organizations on equitable, experience-informed policy and mentors emerging leaders.'},
 {name:'Charese Munoz',role:'Middle school ELA teacher, Chicago',year:'2025',group:'2025',photo:null,
  session:'Academic Health: Using Representation to Promote Mental Wellness in the Classroom',title:true,
  spiel:'Picture a brown-skinned unicorn with afro puffs and locs, holding space for kids carrying a lot. That is the Lunacorn Unacorn mental health journal, created by Charese, a Chicago ELA teacher of more than 10 years. Her session asked what happens when children finally see themselves in the tools meant to help them.',
  bio:'Earned her Master of Education in Instructional Leadership from UIC and has taught middle school ELA in a Chicago public school for over 10 years. Creator of the Lunacorn Unacorn emotional support brand.'},
 {name:'Dr. Mary Camper',role:'CEO, Reestablishing Hope Inc.',year:'2025',group:'2025',photo:null,
  session:'Recognizing and responding to trauma in students',title:false,
  spiel:'A clinician, a faith leader, an author and a radio host, all in one. Dr. Camper helped school professionals spot the emotional and behavioral signs that a student may have lived through trauma, and showed how to build a classroom where kids feel safe and valued.',
  bio:'A behavioral health expert, faith leader, author and radio host. CEO of Reestablishing Hope Inc., a licensed behavioral health clinic offering trauma-informed care, grief counseling, violence prevention and academic support services for schools.'},
 {name:'Heather L. Watson, LCSW',role:'Director of Behavioral Health, Med Advo C',year:'2025',group:'2025',photo:null,
  session:'Racial socialization and protecting Black youth',title:false,
  spiel:'Heather studies something powerful: how Black families protect their children from racism while building a deep sense of dignity. A licensed social worker, behavioral health director and Ph.D. candidate at Loyola, she brought the research on racial socialization straight to educators.',
  bio:'A social work leader with over a decade of experience serving marginalized youth and families in the Chicagoland area, and a Ph.D. candidate at Loyola University Chicago studying how families foster dignity and protect children from the harms of racism.'},
 {name:'Jamar Scott',role:'Chief Equity and School Improvement Officer, Springfield Public Schools',year:'2025',group:'2025',photo:null,
  session:'DEI: Shifting from Polarizing Vocabulary to Intentional Positive Outcomes for All',title:true,
  spiel:'Words matter, and some of them shut a conversation down before it starts. Jamar led a hands-on workshop on moving from polarizing vocabulary to positive outcomes for everyone. A first-generation college graduate, he has spent more than two decades making sure every student gets an exceptional education.',
  bio:'More than two decades of work toward equitable outcomes for all students as an educator, leader and advocate for educational equity. A first-generation college graduate.'},
 {name:'Locha Brooks',role:'Founder, 1st Class Educator, LLC',year:'2025',group:'2025',photo:null,
  session:'A district-wide, self-directed equity program that worked',title:false,
  spiel:'Locha turns "we can\'t" into "here\'s how." Her session shared a real, district-wide equity program built by Cahokia Unit School District, Student First Consulting Group and BEAC, with practical moves for advancing equity even when the climate is uncertain.',
  bio:'An educator and entrepreneur, magna cum laude graduate of Harris-Stowe State University and Harvard-trained leader, whose company delivers professional development on cultural competency, behavioral intervention and classroom excellence.'},
 {name:'LeRoy C. Peters',role:'Founder and Chief Education Officer, The 7th University, LLC',year:'2025',group:'2025',photo:null,
  session:'Self Aware or Self Resisting: Are You Fostering Positive Equity in the Classroom?',title:true,
  spiel:'Are you fostering positive equity in your classroom, or quietly resisting it? LeRoy asked the question out loud, then handed educators and administrators practical strategies. He founded The 7th University, a community education group with 18-plus years of work in social-emotional learning, mental health and restorative justice.',
  bio:'Founder and Chief Education Officer of The 7th University, LLC, a community education consulting group. He advocates for educational and social change, particularly for Black and Brown youth in underserved communities.'},
 {name:'Marcella Woodson',role:'Principal Owner, Marcella Woodson Consulting, LLC',year:'2025',group:'2025',photo:null,
  session:'Equity in Education: Addressing Disparities in Communities and the Classroom',title:true,
  spiel:'Breathe in, breathe out. Marcella blends yoga, mindfulness and trauma-informed practice with equity work, and she has brought it to students, educators and administrators across multiple districts. Her session looked at disparities in communities and classrooms, from funding to culturally responsive teaching.',
  bio:'A Certified Trauma-Informed Youth Yoga Instructor and behavioral health consultant with over a decade in community organization, youth development and education reform. She facilitates the Breathe For Change Yoga and Mindfulness Curriculum.'},
 {name:'Sherese Johnson',role:'Senior HR Consultant, Strategic Human Resource Solutions',year:'2025',group:'2025',photo:null,
  session:'Where DEI stands now and what it means for you',title:false,
  spiel:'More than 25 years across corporate, nonprofit, K-12 and higher education. Sherese brought an honest, data-minded look at where DEI stands right now, and what it means for the people doing the work in schools.',
  bio:'A Certified DEIB Specialist and SHRM-CP with over 25 years of experience in Training and Development, DEIB, parent engagement workshops and cultural coaching.'},
 {name:'Dr. Keshia M. Swaringam',role:'Vice President of Sales, SIBME',year:'2025',group:'2025',photo:null,
  session:'Funding and professional learning that fits every educator',title:false,
  spiel:'From the classroom to the superintendent\'s office, Dr. Swaringam has seen how schools actually run. At SIBME she helps districts think about grant writing, creative funding and professional learning designed for educators at every stage of a career.',
  bio:'A licensed teacher, building-level administrator and superintendent in Indiana. She specializes in grant writing, innovative funding, strategic planning and designing high-quality professional development.'},
 {name:'Dr. Michael Robinson',role:'Education leader, Proximity Learning',year:'2025',group:'2025',photo:null,
  session:'Reaching students wherever they live',title:false,
  spiel:'Thirty-five years in education, from measurement consulting to leadership roles at Sylvan, Learn It Systems and Proximity Learning. Dr. Robinson\'s through-line is simple: every student deserves a great education, no matter where they live.',
  bio:'Thirty-five years in education, including roles at a psychological corporation, Sylvan Learning, Learn It Systems and Proximity Learning.'},
 {name:'Dr. Shawn Joseph',role:'Co-Director, AASA/Howard Urban Superintendent Academy',year:'Earlier conference',group:'earlier',photo:null,
  session:'',title:false,
  spiel:'A teacher who became a school leader, and then a superintendent in Delaware and Tennessee. Now Dr. Joseph helps train the next generation of urban superintendents at Howard University. In 2009 he was honored as Maryland\'s Met-Life Middle School Principal of the Year.',
  bio:'An educator and consultant who has been an English teacher, school administrator, central office administrator and superintendent, and is Assistant Professor of Educational Leadership at Howard University.'},
 {name:'Dr. Dana Davis',role:'Senior Professional Services Director, AchieveLiteracy',year:'Earlier conference',group:'earlier',photo:null,
  session:'',title:false,
  spiel:'Dr. Davis has led schools at every level, elementary, middle and high, and has turned struggling ones around. She went on to run Diversity, Equity and Inclusion at Achieve3000 and now serves districts across the South as a Senior Professional Services Director.',
  bio:'More than 23 years in schools as a turnaround administrator, principal, consultant and adjunct professor. Ph.D. in Educational Leadership from Virginia Commonwealth University.'},
 {name:'Jenny Miranda-Gonzalez',role:'Professional Services Director, McGraw Hill',year:'Earlier conference',group:'earlier',photo:'', /* photo held until real headshots are collected: assets/img/people/jenny-miranda-gonzalez.jpg */
  session:'',title:false,
  spiel:'Jenny partners with district and school leaders to build real academic growth plans, and she co-chairs a committee making sure her company\'s products meet equity standards. She has even led the Superintendents\' Parent Academy in Miami-Dade County Public Schools.',
  bio:'A Professional Services Director who develops interactive professional development, facilitates workshops and coaches teachers. Co-Chair of the Community Action for Respect and Equity (C.A.R.E.) Content and Services Committee.'},
 {name:'Amber Mattos, M.Ed.',role:'Educational Equity Ambassador, McGraw Hill',year:'2022',group:'earlier',photo:null,
  session:'',title:false,
  spiel:'A former elementary literacy teacher turned Educational Equity Ambassador, Amber partners with districts to bring culturally relevant, responsive instruction to every student. Her goal is simple: empower and inspire lifelong learners.',
  bio:'Part of McGraw Hill\'s National Educational Equity Team and a former elementary educator who specialized in literacy, curriculum management and technology.'}
];
