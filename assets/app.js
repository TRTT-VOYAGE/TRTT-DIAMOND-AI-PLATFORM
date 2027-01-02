(()=>{
'use strict';
const KEY='learning-school-demo-v1';
const seed={
categories:['BCS','Bank','Primary','NTRCA','১১–২০তম গ্রেড','বিশ্ববিদ্যালয় ভর্তি'],
subjects:[
{id:'s1',name:'বাংলা',category:'BCS',chapters:['ভাষা ও ব্যাকরণ','সাহিত্য','বানান ও প্রয়োগ']},
{id:'s2',name:'English',category:'BCS',chapters:['Grammar','Vocabulary','Comprehension']},
{id:'s3',name:'গণিত',category:'Bank',chapters:['শতকরা','অনুপাত','লাভ-ক্ষতি']},
{id:'s4',name:'সাধারণ জ্ঞান',category:'Primary',chapters:['বাংলাদেশ বিষয়াবলি','আন্তর্জাতিক বিষয়াবলি']},
{id:'s5',name:'ICT',category:'NTRCA',chapters:['কম্পিউটার পরিচিতি','নেটওয়ার্ক']},
{id:'s6',name:'বিজ্ঞান',category:'বিশ্ববিদ্যালয় ভর্তি',chapters:['পদার্থবিজ্ঞান','রসায়ন']}
],
questions:[
{ id:'q1',subject:'s1',chapter:'ভাষা ও ব্যাকরণ',category:'BCS',text:'বাংলা বর্ণমালায় প্রচলিত স্বরবর্ণের সংখ্যা কত?',options:['৭টি','৯টি','১১টি','১৩টি'],answer:2,explanation:'প্রচলিত বাংলা বর্ণমালায় স্বরবর্ণ ১১টি।'},
{ id:'q2',subject:'s1',chapter:'ভাষা ও ব্যাকরণ',category:'BCS',text:'‘অগ্নি’ শব্দের সমার্থক কোনটি?',options:['অনল','অনিল','অম্বর','অচল'],answer:0,explanation:'অনল শব্দের অর্থ আগুন; এটি অগ্নির সমার্থক।'},
{ id:'q3',subject:'s1',chapter:'সাহিত্য',category:'BCS',text:'‘বিদ্রোহী’ কবিতার রচয়িতা কে?',options:['জীবনানন্দ দাশ','কাজী নজরুল ইসলাম','সুকান্ত ভট্টাচার্য','জসীমউদ্‌দীন'],answer:1,explanation:'‘বিদ্রোহী’ কবিতাটি কাজী নজরুল ইসলামের রচনা।'},
{ id:'q4',subject:'s2',chapter:'Grammar',category:'BCS',text:'Choose the correct passive form: “They make chairs.”',options:['Chairs made by them.','Chairs are made by them.','Chairs were made by them.','Chairs have made by them.'],answer:1,explanation:'Present simple passive uses am/is/are + past participle.'},
{ id:'q5',subject:'s2',chapter:'Vocabulary',category:'BCS',text:'Choose the closest meaning of “Diligent”.',options:['Careless','Hardworking','Impatient','Silent'],answer:1,explanation:'Diligent means showing careful and persistent effort; hardworking is closest.'},
{ id:'q6',subject:'s3',chapter:'শতকরা',category:'Bank',text:'৮০০ টাকার ১৫% কত টাকা?',options:['১০০','১১০','১২০','১৩০'],answer:2,explanation:'৮০০ × ১৫ ÷ ১০০ = ১২০ টাকা।'},
{ id:'q7',subject:'s3',chapter:'অনুপাত',category:'Bank',text:'২:৩ অনুপাতে মোট ২৫ ভাগ করলে প্রথম অংশ কত?',options:['৫','১০','১২','১৫'],answer:1,explanation:'মোট অনুপাত ৫। প্রথম অংশ = ২৫ × ২/৫ = ১০।'},
{ id:'q8',subject:'s4',chapter:'বাংলাদেশ বিষয়াবলি',category:'Primary',text:'বাংলাদেশের জাতীয় সংসদ ভবনের স্থপতি কে?',options:['এফ আর খান','লুই আই কান','মাজহারুল ইসলাম','পল রুডলফ'],answer:1,explanation:'জাতীয় সংসদ ভবনের নকশা করেন স্থপতি লুই আই কান।'},
{ id:'q9',subject:'s5',chapter:'কম্পিউটার পরিচিতি',category:'NTRCA',text:'CPU-এর পূর্ণরূপ কী?',options:['Central Processing Unit','Computer Power Utility','Central Program User','Control Processing Unit'],answer:0,explanation:'CPU-এর পূর্ণরূপ Central Processing Unit।'},
{ id:'q10',subject:'s6',chapter:'পদার্থবিজ্ঞান',category:'বিশ্ববিদ্যালয় ভর্তি',text:'শূন্যস্থানে আলোর বেগ প্রায় কত?',options:['৩×১০⁶ m/s','৩×১০⁷ m/s','৩×১০⁸ m/s','৩×১০⁹ m/s'],answer:2,explanation:'শূন্যস্থানে আলোর বেগ প্রায় ৩×১০⁸ মিটার/সেকেন্ড।'},
{ id:'q11',subject:'s3',chapter:'লাভ-ক্ষতি',category:'Bank',text:'১০০ টাকায় কেনা পণ্য ১২০ টাকায় বিক্রি করলে লাভের হার কত?',options:['১০%','১৫%','২০%','২৫%'],answer:2,explanation:'লাভ ২০ টাকা; ক্রয়মূল্যের ২০% হলো লাভের হার।'},
{ id:'q12',subject:'s1',chapter:'বানান ও প্রয়োগ',category:'BCS',text:'শুদ্ধ বানান কোনটি?',options:['মুমুর্ষু','মুমূর্ষু','মুমূর্ষূ','মুমুর্ষূ'],answer:1,explanation:'শুদ্ধ বানান ‘মুমূর্ষু’।'}
],
exams:[{id:'e1',name:'আজকের ফ্রি অনুশীলন',category:'সকল',duration:8,count:10,type:'Free Exam'},{id:'e2',name:'BCS প্রস্তুতি মডেল টেস্ট',category:'BCS',duration:15,count:10,type:'Model Test'},{id:'e3',name:'ব্যাংক নিয়োগ অনুশীলন',category:'Bank',duration:10,count:8,type:'Live Practice'}],
packages:[{id:'p1',name:'শুরু প্যাক',price:199,days:30},{id:'p2',name:'প্রস্তুতি প্লাস',price:499,days:90},{id:'p3',name:'লক্ষ্য প্যাক',price:899,days:180}],
students:[{id:'u1',name:'সাদিয়া রহমান',email:'student1@example.test',packageId:'p2'},{id:'u2',name:'রাফি হাসান',email:'student2@example.test',packageId:'p1'},{id:'u3',name:'নুসরাত জাহান',email:'student3@example.test',packageId:''}],
results:[],nextId:20
};
let data=load(),role='student',page='home',activeCategory='সকল',activeExam=null,examQuestions=[],answers=[],qIndex=0,remaining=0,timer=null,examStarted=0,lastResult=null,searchTerm='';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=prefix=>prefix+(data.nextId++);
function load(){try{const saved=JSON.parse(localStorage.getItem(KEY));return saved&&saved.categories?saved:structuredClone(seed)}catch{return structuredClone(seed)}}
function save(){localStorage.setItem(KEY,JSON.stringify(data))}
function subjectName(id){return data.subjects.find(x=>x.id===id)?.name||'বিষয়'}
function packageName(id){return data.packages.find(x=>x.id===id)?.name||'কোনো প্যাকেজ নেই'}
function demoNote(){return '<div class="notice"><b>Demo data, not real user data</b> · Original design by TRTT VOYAGE</div>'}
function go(name){page=name;if(name==='iqra')window.dispatchEvent(new Event('iqra:gate:open'));$$('.page').forEach(x=>x.classList.toggle('active',x.id==='page-'+name));$$('[data-page]').forEach(x=>x.classList.toggle('active',x.dataset.page===name));if(name==='home')renderHome();if(name==='bank')renderBank();if(name==='exams')renderExams();if(name==='progress')renderProgress();if(name==='profile')renderProfile();if(name==='admin')renderAdmin();window.scrollTo({top:0,behavior:'smooth'})}
function shell(){return}
function renderHome(){
const cats=data.categories.map((c,i)=>'<button class="card cat-card" data-category="'+esc(c)+'"><span class="glyph">'+esc(['BCS','৳','প্রা','শি','১১–২০','ভর্তি'][i%6])+'</span><span><strong>'+esc(c)+'</strong><small>বিষয় ও অধ্যায় দেখুন</small></span></button>').join('');
const exams=data.exams.map(e=>'<article class="card feature-card"><span class="badge">'+esc(e.type)+'</span><h3>'+esc(e.name)+'</h3><p>'+esc(e.category)+' · '+e.count+'টি প্রশ্ন · '+e.duration+' মিনিট</p><button class="btn" data-exam="'+esc(e.id)+'">পরীক্ষা শুরু</button></article>').join('');
$('#home-categories').innerHTML=cats;$('#home-exams').innerHTML=exams;
$('#home-stats').innerHTML='<div class="stat"><strong>'+data.subjects.length+'</strong><small>নমুনা বিষয়</small></div><div class="stat"><strong>'+data.questions.length+'</strong><small>নমুনা প্রশ্ন</small></div><div class="stat"><strong>'+data.exams.length+'</strong><small>পরীক্ষা</small></div>';
$('#home-search').value=searchTerm;
$('#home-packages').innerHTML=data.packages.map(p=>'<article class="card feature-card"><span class="badge">নমুনা প্যাকেজ</span><h3>'+esc(p.name)+'</h3><p>৳'+p.price+' · '+p.days+' দিন</p></article>').join('');
}
function renderBank(){
const cats=data.categories.map(c=>'<option '+(activeCategory===c?'selected':'')+'>'+esc(c)+'</option>').join('');
$('#bank-category').innerHTML='<option value="সকল">সব ক্যাটাগরি</option>'+cats;
const term=($('#bank-search').value||'').toLowerCase();
const subjects=data.subjects.filter(s=>(activeCategory==='সকল'||s.category===activeCategory)&&(s.name+' '+s.category+' '+s.chapters.join(' ')).toLowerCase().includes(term));
$('#subjects').innerHTML=subjects.length?subjects.map(s=>'<article class="card subject-card"><div class="row spread"><div><span class="badge">'+esc(s.category)+'</span><h3 style="margin-top:8px">'+esc(s.name)+'</h3><small class="muted">'+s.chapters.length+'টি অধ্যায়</small></div><span class="glyph">বই</span></div><div class="chapter-list">'+s.chapters.map(ch=>'<button class="chapter-btn" data-chapter="'+esc(s.id)+'" data-ch="'+esc(ch)+'"><span>'+esc(ch)+'</span><b>শুরু করুন →</b></button>').join('')+'</div></article>').join(''):'<div class="empty">কোনো বিষয় পাওয়া যায়নি। Admin Panel থেকে বিষয় যোগ করা যাবে।</div>';
}
function renderExams(){
$('#exam-list').innerHTML=data.exams.map(e=>'<article class="card feature-card"><span class="badge">'+esc(e.type)+'</span><h3>'+esc(e.name)+'</h3><p>'+esc(e.category)+' · '+e.count+' প্রশ্ন · '+e.duration+' মিনিট</p><button class="btn" data-exam="'+esc(e.id)+'">পরীক্ষা দিন</button></article>').join('');
}
function renderProgress(){
const mine=data.results.filter(r=>r.studentId==='u1').slice().reverse();
const avg=mine.length?Math.round(mine.reduce((n,r)=>n+r.percent,0)/mine.length):0;
$('#progress-stats').innerHTML='<div class="stat"><strong>'+mine.length+'</strong><small>সম্পন্ন পরীক্ষা</small></div><div class="stat"><strong>'+avg+'%</strong><small>গড় নম্বর</small></div><div class="stat"><strong>'+mine.reduce((n,r)=>n+r.correct,0)+'</strong><small>মোট সঠিক উত্তর</small></div>';
$('#progress-list').innerHTML=mine.length?mine.map(r=>'<div class="card row spread"><div><b>'+esc(r.examName)+'</b><div class="muted sample">'+new Date(r.date).toLocaleString('bn-BD')+'</div></div><strong>'+r.correct+'/'+r.total+' · '+r.percent+'%</strong></div>').join(''):'<div class="empty">এখনো কোনো পরীক্ষা দেওয়া হয়নি। একটি নমুনা পরীক্ষা শুরু করুন।</div>';
}
function renderProfile(){
$('#profile-card').innerHTML='<div class="card"><div class="row"><div class="logo">S</div><div><h2>সাদিয়া রহমান</h2><p class="muted">student1@example.test · নমুনা শিক্ষার্থী</p></div></div><hr style="border:0;border-top:1px solid var(--line);margin:16px 0"><p>বর্তমান প্যাকেজ: <b>'+esc(packageName(data.students[0]?.packageId))+'</b></p><p class="muted sample">Demo data, not real user data</p></div>';
$('#leaderboard').innerHTML=[['সাদিয়া রহমান',92],['রাফি হাসান',88],['নুসরাত জাহান',84]].map((x,i)=>'<div class="row spread card"><span>'+(i+1)+'. '+x[0]+'</span><b>'+x[1]+'%</b></div>').join('');
}
function startExam(examId,filter){
let exam=data.exams.find(e=>e.id===examId);
let pool=data.questions.filter(q=>(!filter||q.subject===filter.subject&&q.chapter===filter.chapter)&&(!exam||exam.category==='সকল'||q.category===exam.category));
if(!pool.length){pool=data.questions.filter(q=>!filter||q.subject===filter.subject&&q.chapter===filter.chapter)}
if(!pool.length){alert('এই অধ্যায়ে এখনো প্রশ্ন যোগ করা হয়নি। Admin Panel থেকে প্রশ্ন যোগ করুন।');return}
if(exam&&pool.length>exam.count)pool=pool.slice(0,exam.count);
if(!exam)exam={id:'chapter',name:filter.chapter+' অনুশীলন',duration:10,count:pool.length,category:filter.category||'সকল'};
activeExam=exam;examQuestions=pool;answers=Array(pool.length).fill(null);qIndex=0;remaining=exam.duration*60;examStarted=Date.now();lastResult=null;
go('exam');renderQuestion();if(timer)clearInterval(timer);updateTimer();timer=setInterval(()=>{remaining--;updateTimer();if(remaining<=0)finishExam()},1000);
}
function updateTimer(){$('#timer').textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0')}
function renderQuestion(){
const q=examQuestions[qIndex];$('#exam-title').textContent=activeExam.name;$('#exam-count').textContent='প্রশ্ন '+(qIndex+1)+' / '+examQuestions.length;$('#exam-progress').style.width=((qIndex+1)/examQuestions.length*100)+'%';$('#exam-subject').textContent=subjectName(q.subject)+' · '+q.chapter;$('#exam-question').textContent=q.text;
$('#exam-options').innerHTML=q.options.map((o,i)=>'<button class="option '+(answers[qIndex]===i?'selected':'')+'" data-answer="'+i+'"><b>'+['ক','খ','গ','ঘ'][i]+'</b>'+esc(o)+'</button>').join('');
$('#prev-question').disabled=qIndex===0;$('#next-question').textContent=qIndex===examQuestions.length-1?'ফলাফল দেখুন':'পরের প্রশ্ন →';
}
function finishExam(){
if(!activeExam||!examQuestions.length)return;if(timer){clearInterval(timer);timer=null}
const correct=answers.reduce((n,a,i)=>n+(a===examQuestions[i].answer?1:0),0),elapsed=Math.floor((Date.now()-examStarted)/1000),total=examQuestions.length;
lastResult={id:uid('r'),studentId:'u1',examName:activeExam.name,total,correct,wrong:total-correct,percent:Math.round(correct/total*100),elapsed,date:new Date().toISOString(),items:examQuestions.map((q,i)=>({question:q.text,options:q.options,selected:answers[i],answer:q.answer,explanation:q.explanation,subject:q.subject}))};
data.results.push(lastResult);save();$('#result-summary').innerHTML='<div class="metrics"><div class="metric"><strong>'+correct+'/'+total+'</strong><small>সঠিক উত্তর</small></div><div class="metric"><strong>'+ (total-correct)+'</strong><small>ভুল / উত্তরহীন</small></div><div class="metric"><strong>'+lastResult.percent+'%</strong><small>প্রাপ্ত নম্বর</small></div></div><p class="muted" style="text-align:center;margin-top:12px">সময়: '+Math.floor(elapsed/60)+' মিনিট '+(elapsed%60)+' সেকেন্ড · '+esc(activeExam.name)+'</p>';
$('#result-review').innerHTML=lastResult.items.map((it,i)=>'<article class="review-item"><span class="badge">'+(it.selected===it.answer?'সঠিক':'ভুল / উত্তরহীন')+' · '+(i+1)+'</span><p><b>'+esc(it.question)+'</b></p><p>আপনার উত্তর: '+(it.selected===null?'উত্তর দেননি':esc(it.options[it.selected]))+'</p><p>সঠিক উত্তর: <b>'+esc(it.options[it.answer])+'</b></p><small>ব্যাখ্যা: '+esc(it.explanation)+'</small></article>').join('');
go('result');
}
function renderAdmin(){
$('#admin-stats').innerHTML='<div class="stat"><strong>'+data.students.length+'</strong><small>মোট শিক্ষার্থী · নমুনা</small></div><div class="stat"><strong>'+data.results.filter(r=>new Date(r.date).toDateString()===new Date().toDateString()).length+'</strong><small>আজকের পরীক্ষা · নমুনা</small></div><div class="stat"><strong>৳'+data.students.reduce((n,s)=>n+(data.packages.find(p=>p.id===s.packageId)?.price||0),0)+'</strong><small>আনুমানিক প্যাকেজ মূল্য · নমুনা</small></div><div class="stat"><strong>'+data.packages.length+'</strong><small>সক্রিয় প্যাকেজ · নমুনা</small></div>';
renderStudents();renderAdminSelects();renderAdminPackages();renderWeakReport();
}
function renderStudents(){
const term=($('#student-search')?.value||'').toLowerCase();
$('#student-rows').innerHTML=data.students.filter(s=>(s.name+s.email).toLowerCase().includes(term)).map(s=>'<tr><td>'+esc(s.name)+'</td><td>'+esc(s.email)+'</td><td>'+esc(packageName(s.packageId))+'</td><td><button class="btn secondary small" data-assign="'+esc(s.id)+'">প্যাকেজ বদল</button></td></tr>').join('');
}
function renderAdminSelects(){
$('#q-subject').innerHTML=data.subjects.map(s=>'<option value="'+s.id+'">'+esc(s.name)+' · '+esc(s.category)+'</option>').join('');
$('#exam-category').innerHTML=data.categories.map(c=>'<option>'+esc(c)+'</option>').join('');
$('#subject-category').innerHTML=data.categories.map(c=>'<option>'+esc(c)+'</option>').join('');
$('#assign-student').innerHTML=data.students.map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join('');
$('#assign-package').innerHTML='<option value="">কোনো প্যাকেজ নয়</option>'+data.packages.map(p=>'<option value="'+p.id+'">'+esc(p.name)+'</option>').join('');
}
function renderAdminPackages(){
$('#package-rows').innerHTML=data.packages.map(p=>'<tr><td>'+esc(p.name)+'</td><td>৳'+p.price+'</td><td>'+p.days+' দিন</td><td>নমুনা</td></tr>').join('');
}
function renderWeakReport(){
const counts={};data.results.forEach(r=>r.items.forEach(it=>{const key=it.subject;counts[key]??={right:0,total:0};counts[key].total++;if(it.selected===it.answer)counts[key].right++}));
const rows=Object.entries(counts).map(([id,v])=>({name:subjectName(id),percent:Math.round(v.right/v.total*100),total:v.total})).sort((a,b)=>a.percent-b.percent);
$('#weak-report').innerHTML=rows.length?rows.map(r=>'<div class="row spread card"><span>'+esc(r.name)+' <small class="muted">('+r.total+' উত্তর)</small></span><b>'+r.percent+'% সঠিক</b></div>').join(''):'<div class="empty">পরীক্ষার ফলাফল জমা হলে বিষয়ভিত্তিক দুর্বলতার রিপোর্ট দেখা যাবে।</div>';
}
function switchAdmin(id){$$('.admin-section').forEach(x=>x.classList.toggle('active',x.id==='admin-'+id));$$('[data-admin-tab]').forEach(x=>x.classList.toggle('active',x.dataset.adminTab===id))}
function showLogin(){go('login');$('#login-role-student').classList.toggle('active',role==='student');$('#login-role-admin').classList.toggle('active',role==='admin');$('#login-title').textContent=role==='student'?'শিক্ষার্থী প্রবেশ':'Admin Panel প্রবেশ';$('#login-description').textContent=role==='student'?'নমুনা শিক্ষার্থী হিসেবে Student App দেখুন।':'নমুনা Admin হিসেবে SaaS Boss Panel খুলুন।'}
function enter(r){role=r;$('#role-label').textContent=r==='admin'?'ADMIN DEMO':'STUDENT DEMO';$('#admin-entry').classList.toggle('hidden',r!=='admin');$$('[data-student-only]').forEach(x=>x.classList.toggle('hidden',r==='admin'));go(r==='admin'?'admin':'home')}
function searchAll(term){searchTerm=term;activeCategory='সকল';go('bank');$('#bank-search').value=term;renderBank()}
document.addEventListener('click',e=>{
const nav=e.target.closest('[data-page]');if(nav){go(nav.dataset.page);return}
const cat=e.target.closest('[data-category]');if(cat){activeCategory=cat.dataset.category;go('bank');$('#bank-category').value=activeCategory;renderBank();return}
const chapter=e.target.closest('[data-chapter]');if(chapter){const s=data.subjects.find(x=>x.id===chapter.dataset.chapter);startExam(null,{subject:s.id,chapter:chapter.dataset.ch,category:s.category});return}
const exam=e.target.closest('[data-exam]');if(exam){startExam(exam.dataset.exam);return}
const answer=e.target.closest('[data-answer]');if(answer){answers[qIndex]=Number(answer.dataset.answer);renderQuestion();return}
const tab=e.target.closest('[data-admin-tab]');if(tab){switchAdmin(tab.dataset.adminTab);return}
const assign=e.target.closest('[data-assign]');if(assign){$('#assign-student').value=assign.dataset.assign;switchAdmin('assign');return}
if(e.target.id==='prev-question'&&qIndex>0){qIndex--;renderQuestion()}
if(e.target.id==='next-question'){if(qIndex<examQuestions.length-1){qIndex++;renderQuestion()}else finishExam()}
if(e.target.id==='finish-exam'&&confirm('পরীক্ষা শেষ করে ফলাফল দেখতে চান?'))finishExam();
if(e.target.id==='retry-exam'&&activeExam)startExam(activeExam.id==='chapter'?null:activeExam.id,activeExam.id==='chapter'?{subject:examQuestions[0].subject,chapter:examQuestions[0].chapter}:null);
if(e.target.id==='login-role-student'){role='student';showLogin()}
if(e.target.id==='login-role-admin'){role='admin';showLogin()}
if(e.target.id==='enter-student')enter('student');
if(e.target.id==='enter-admin')enter('admin');
});
$('#home-search').addEventListener('input',e=>{const term=e.target.value.toLowerCase();$$('#home-categories [data-category]').forEach(b=>b.classList.toggle('hidden',!b.textContent.toLowerCase().includes(term)));if(term.length>1)searchTerm=term});
$('#home-search').addEventListener('keydown',e=>{if(e.key==='Enter')searchAll(e.target.value)});
$('#bank-search').addEventListener('input',renderBank);$('#bank-category').addEventListener('change',e=>{activeCategory=e.target.value;renderBank()});
$('#student-search').addEventListener('input',renderStudents);
$('#add-question').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),s=data.subjects.find(x=>x.id===f.get('subject')),opts=[f.get('o1'),f.get('o2'),f.get('o3'),f.get('o4')];const chapter=f.get('chapter').trim();if(!s.chapters.includes(chapter))s.chapters.push(chapter);data.questions.push({id:uid('q'),subject:s.id,chapter,category:s.category,text:f.get('text'),options:opts,answer:Number(f.get('answer')),explanation:f.get('explanation')});save();e.target.reset();renderAdmin();alert('নমুনা প্রশ্ন যোগ হয়েছে। Student App-এর Question Bank-এ এখনই দেখা যাবে।')});
$('#add-exam').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);data.exams.push({id:uid('e'),name:f.get('name'),category:f.get('category'),duration:Number(f.get('duration')),count:Number(f.get('count')),type:'Model Test'});save();e.target.reset();renderAdmin();renderHome();alert('নমুনা পরীক্ষা Student App-এ যোগ হয়েছে।')});
$('#add-package').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);data.packages.push({id:uid('p'),name:f.get('name'),price:Number(f.get('price')),days:Number(f.get('days'))});save();e.target.reset();renderAdmin();renderHome();alert('নমুনা প্যাকেজ তৈরি হয়েছে।')});
$('#add-category').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),name=f.get('name').trim();if(name&&!data.categories.includes(name))data.categories.push(name);save();e.target.reset();renderAdmin();renderHome();alert('ক্যাটাগরি যোগ হয়েছে।')});
$('#add-subject').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),category=f.get('category'),name=f.get('name').trim(),chapters=f.get('chapters').split(',').map(x=>x.trim()).filter(Boolean);data.subjects.push({id:uid('s'),name,category,chapters});save();e.target.reset();renderAdmin();renderBank();alert('বিষয় ও অধ্যায় যোগ হয়েছে।')});
$('#assign-package-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),student=data.students.find(s=>s.id===f.get('student'));student.packageId=f.get('package');save();renderAdmin();renderProfile();alert('শিক্ষার্থীর প্যাকেজ আপডেট হয়েছে।')});
$('#reset-demo').addEventListener('click',()=>{if(confirm('সব demo পরিবর্তন মুছে নমুনা ডেটা আগের অবস্থায় ফেরাবেন?')){localStorage.removeItem(KEY);data=structuredClone(seed);save();renderAdmin();renderHome();renderBank();alert('Demo data reset হয়েছে।')}});
$('#add-student').addEventListener('click',()=>{const name=prompt('নমুনা শিক্ষার্থীর নাম?');if(!name)return;const email=prompt('নমুনা email?','new.student@example.test')||'new.student@example.test';data.students.push({id:uid('u'),name,email,packageId:''});save();renderAdmin()});
$('#student-login-link').addEventListener('click',()=>{role='student';showLogin()});$('#admin-login-link').addEventListener('click',()=>{role='admin';showLogin()});

renderHome();renderBank();renderExams();renderProgress();renderProfile();enter('student');
})();