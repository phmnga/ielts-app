/* Nghe dạng IELTS (Part 1 đến 4), từ dễ đến khó. Kịch bản do Claude tự viết, máy đọc bằng giọng của trình duyệt. */
(function(){
const A=window.APP;if(!A)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* q: ['gap', câu có ___, [đáp án chấp nhận]] | ['mc', câu hỏi, [A,B,C], chỉ số đúng] */
const LT=[
 {id:'li1',part:1,lv:1,title:'Joining a sports centre',vi:'Đăng ký phòng tập',type:'Form completion',
  intro:'You will hear a woman phoning a sports centre. Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.',
  lines:[['M','Good morning, Riverside Sports Centre. How can I help you?'],['W','Hi, I would like to become a member, please.'],['M','Of course. Can I have your surname?'],['W','Yes, it is Parker. P, A, R, K, E, R.'],['M','Thank you. And your first name?'],['W','Emma.'],['M','What is your phone number?'],['W','It is 0 7 9 4 5, 6 1 2, 3 3 8.'],['M','Great. Which type of membership would you like? We have gold, silver and student.'],['W','I am not a student any more, so silver, please.'],['M','Silver is 25 pounds a month. When would you like to start?'],['W','On Monday, the 14th of March.'],['M','And which activity are you most interested in?'],['W','Swimming. I want to go every morning before work.']],
  q:[['gap','Surname: ___',['parker']],['gap','First name: ___',['emma']],['gap','Phone: ___',['07945612338']],['gap','Membership type: ___',['silver']],['gap','Cost per month: £___',['25']],['gap','Start date: Monday ___ March',['14','14th']],['gap','Main activity: ___',['swimming']]]},
 {id:'li2',part:1,lv:1,title:'Booking a hotel room',vi:'Đặt phòng khách sạn',type:'Form completion',
  intro:'You will hear a man booking a hotel room. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.',
  lines:[['W','Hello, Lakeview Hotel, Sarah speaking.'],['M','Hello. I would like to book a room for next weekend.'],['W','Certainly. For how many nights?'],['M','Two nights, Friday and Saturday.'],['W','And how many people?'],['M','Just two adults. A double room, please.'],['W','We have a double room with a view of the lake for 90 pounds a night.'],['M','That sounds lovely. Is breakfast included?'],['W','Yes, breakfast is served from seven until ten.'],['M','Good. Can I park my car there?'],['W','Yes, parking is free for guests. Can I take your name?'],['M','David Brown. That is B, R, O, W, N.'],['W','And your email address?'],['M','It is dbrown 77 at mailbox dot com.']],
  q:[['gap','Number of nights: ___',['2','two']],['gap','Type of room: ___',['double']],['gap','Price per night: £___',['90']],['gap','Breakfast until ___ o\'clock',['10','ten']],['gap','Parking costs: ___',['free','nothing','0']],['gap','Surname: ___',['brown']]]},
 {id:'li3',part:1,lv:2,title:'Lost property',vi:'Tìm đồ thất lạc',type:'Note completion',
  intro:'A man calls a train station about something he lost. Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER. Be careful: speakers sometimes change their answer.',
  lines:[['W','Lost property office, how can I help?'],['M','I left my bag on a train yesterday.'],['W','I see. What kind of bag is it?'],['M','It is a backpack. A black one… oh no, sorry, it is dark blue.'],['W','A dark blue backpack. What was inside?'],['M','My laptop, a notebook and a pair of glasses.'],['W','Which train were you on?'],['M','The 5.15 to Oxford. No, wait, it was the 5.45.'],['W','And where did you sit?'],['M','In the second carriage, near the door.'],['W','OK. We will call you if we find it. You can collect it from Platform 3.']],
  q:[['gap','Item: ___ backpack',['dark blue']],['gap','Contents: laptop, notebook, ___',['glasses','a pair of glasses','pair of glasses']],['gap','Train time: ___',['5.45','545','5:45']],['gap','Seat: ___ carriage',['second','2nd']],['gap','Collect from Platform ___',['3','three']]]},
 {id:'li4',part:2,lv:2,title:'A guided tour of a park',vi:'Hướng dẫn tham quan công viên',type:'Multiple choice',
  intro:'You will hear a guide talking to visitors. Choose the correct letter, A, B or C. The words in the questions are often different from the words you hear.',
  lines:[['M','Welcome to Green Hill Park, everyone. My name is Tom and I will be your guide this afternoon.'],['M','The park opened in 1985, although many people think it is much older because of the old trees.'],['M','Our walk today takes about ninety minutes, so we will finish at around four o\'clock.'],['M','First, we will visit the lake. Please do not feed the ducks, as bread is bad for them. Instead, you can buy special food at the café.'],['M','After the lake, we will go up the hill. The path is quite steep, so take your time.'],['M','At the top, you can see the whole city. Most visitors say this is the best part of the tour.'],['M','Finally, if it starts to rain, we will go to the glass house, where we keep plants from hot countries.']],
  q:[['mc','When did the park open?',['Many centuries ago','In 1985','About ninety years ago'],1],['mc','How long is the walk?',['One hour','One and a half hours','Four hours'],1],['mc','Visitors should NOT',['give bread to the ducks','buy food at the café','walk near the lake'],0],['mc','What do most visitors like best?',['The lake','The view of the city','The glass house'],1],['mc','If it rains, the group will',['stop the tour','go to the café','go inside a glass building'],2]]},
 {id:'li5',part:3,lv:3,title:'Planning a class presentation',vi:'Hai sinh viên bàn bài thuyết trình',type:'Multiple choice',
  intro:'Two students, Anna and Ben, talk about their presentation. Choose the correct letter, A, B or C. Listen for the final decision, not the first idea.',
  lines:[['W','So, Ben, we need to choose a topic for our presentation on the environment.'],['M','How about plastic in the ocean? There is a lot of information about it.'],['W','True, but everyone in the class will choose that. What about food waste? It is less common.'],['M','Good point. Food waste it is.'],['W','Now, how should we collect information? We could do a survey.'],['M','A survey takes a long time. I think interviewing the manager of the student café would be quicker and more interesting.'],['W','Fine, let us do that. And for the slides, should we use lots of numbers?'],['M','Some numbers are OK, but our teacher said photos keep people interested.'],['W','Then mainly photos, with a few key figures. When shall we practise?'],['M','I am busy on Thursday. Is Friday morning OK?'],['W','Friday morning is perfect.']],
  q:[['mc','Why do they NOT choose plastic in the ocean?',['There is too little information','Many classmates will choose it','It is not about the environment'],1],['mc','How will they collect information?',['A survey of students','An interview','Reading online articles'],1],['mc','Their slides will mainly use',['photos','numbers','long texts'],0],['mc','When will they practise?',['Thursday','Friday morning','Friday afternoon'],1]]},
 {id:'li6',part:4,lv:3,title:'Lecture: The history of coffee',vi:'Bài giảng: lịch sử cà phê',type:'Note completion',
  intro:'You will hear part of a lecture. Complete the notes. Write ONE WORD ONLY for each answer. In Part 4 there is no break, so read all the notes first.',
  lines:[['W','Today I want to talk about the history of coffee, one of the most popular drinks in the world.'],['W','According to an old story, coffee was discovered in Ethiopia by a man who looked after goats. He noticed that his goats became very energetic after eating red berries from a certain plant.'],['W','From Africa, coffee spread to Yemen, where it was first grown as a crop in the fifteenth century.'],['W','People drank it in religious ceremonies to stay awake during long night prayers.'],['W','By the sixteen hundreds, coffee houses had opened in many European cities. These places were important for business, because merchants met there to share news.'],['W','Today, Brazil produces more coffee than any other country, and Vietnam is in second place.'],['W','However, climate change is a serious threat, because coffee plants need a stable temperature.']],
  q:[['gap','Story: discovered by a man who kept ___',['goats']],['gap','The animals ate red ___',['berries']],['gap','First grown as a crop in ___',['yemen']],['gap','Drunk to stay ___ during prayers',['awake']],['gap','Coffee houses were important for ___',['business']],['gap','Second biggest producer today: ___',['vietnam']],['gap','Main threat: climate ___',['change']]]}
].concat(window.LISTEN_MORE||[]).sort((a,b)=>a.part-b.part||a.lv-b.lv);
const PARTS={
 vi:{1:'Part 1: hội thoại đời thường (điền form). Dễ nhất.',2:'Part 2: một người nói về địa điểm, sự kiện.',3:'Part 3: 2–3 người bàn về việc học.',4:'Part 4: bài giảng học thuật. Khó nhất.'},
 en:{1:'Part 1: everyday conversation (form filling). Easiest.',2:'Part 2: one speaker about a place or event.',3:'Part 3: 2–3 people discussing study.',4:'Part 4: academic lecture. Hardest.'}};
const TX={vi:{head:'Nghe dạng IELTS',headD:'Bài nghe giống đề thi thật, đi từ Part 1 (dễ) đến Part 4 (khó). Làm theo thứ tự nhé.',lv:['','Dễ','Vừa','Khó'],start:'Làm bài',play:'▶ Nghe',pause:'■ Dừng',speed:'Tốc độ',once:'Thi thật chỉ nghe 1 lần. Lần đầu hãy cố nghe 1 lần rồi mới nộp.',submit:'Nộp bài',back:'Quay lại',score:'Điểm',ans:'Đáp án: ',script:'Lời bài nghe (đáp án được tô màu)',dict:'Chép chính tả các câu có đáp án',again:'Làm lại',best:'Tốt nhất',played:n=>'Đã nghe '+n+' lần',read:'Đọc câu hỏi trước khi nghe:'},
 en:{head:'IELTS-style listening',headD:'Exam-like listening from Part 1 (easy) to Part 4 (hard). Do them in order.',lv:['','Easy','Medium','Hard'],start:'Start',play:'▶ Play',pause:'■ Stop',speed:'Speed',once:'In the real test you hear it once. Try once before submitting.',submit:'Submit',back:'Back',score:'Score',ans:'Answer: ',script:'Transcript (answers highlighted)',dict:'Dictation of the answer sentences',again:'Try again',best:'Best',played:n=>'Played '+n+' times',read:'Read the questions before listening:'}};
const t=()=>TX[A.S.lang==='en'?'en':'vi'];
const LS=()=>{const l=A.S.lessons=A.S.lessons||{};l.li=l.li||{};return l.li};
let X=null;
const AIL=()=>{const l=A.S.lessons=A.S.lessons||{};l.aiLi=l.aiLi||[];return l.aiLi};
const ALL=()=>LT.concat(AIL());
let GEN={part:1,busy:false,msg:''};
const AITX={vi:{h:'🤖 AI tạo bài nghe mới',d:'Làm hết bài có sẵn? Chọn Part rồi bấm tạo, AI viết bài nghe mới giống đề thi.',go:'Tạo bài',busy:'AI đang viết bài nghe… (10–20 giây)',need:'Cần API key Gemini ở tab Nói để AI tạo bài.',fail:'Chưa tạo được, thử lại sau 1 phút.'},
 en:{h:'🤖 New AI listening',d:'Finished the lessons? Pick a Part and the AI writes a new exam-style listening.',go:'Create',busy:'AI is writing… (10–20 s)',need:'Add your Gemini key in the Speaking tab first.',fail:'Could not create it, try again in a minute.'}};
const at=()=>AITX[A.S.lang==='en'?'en':'vi'];
function aiBox(){const x=at();
  return '<div class="panel" style="margin-bottom:14px"><b>'+x.h+'</b><p class="note" style="margin:4px 0 8px">'+x.d+'</p><div class="shRow">'+[1,2,3,4].map(p=>'<button type="button" class="chipb'+(GEN.part===p?' on':'')+'" data-lix="aip'+p+'">Part '+p+'</button>').join('')+'<button type="button" data-lix="aigen"'+(GEN.busy?' disabled':'')+'>'+x.go+'</button></div>'+(GEN.busy?'<p class="sp-status">'+x.busy+'</p>':'')+(GEN.msg?'<p class="sp-status">'+esc(GEN.msg)+'</p>':'')+'</div>'}
async function aiGen(){
  const x=at(),P=GEN.part;GEN.msg='';
  if(!A.gem||!A.S.ai||!A.S.ai.key){GEN.msg=x.need;draw();return}
  GEN.busy=true;draw();
  const spec={1:'Part 1: a phone conversation between a man (M) and a woman (W) about an everyday booking or registration. 12 to 14 short lines. 6 or 7 form-completion questions of type "gap". Include one spelled name and one number. The speaker corrects one detail once (e.g. "sorry, I mean...").',
   2:'Part 2: one speaker (M or W) giving information to a group (a tour, an event, a facility). 7 to 9 lines. 5 multiple-choice questions of type "mc" with 3 options; use paraphrase so options do not copy the exact words.',
   3:'Part 3: two students (M and W) discussing a study task; they change their mind at least once. 10 to 12 lines. 4 or 5 questions of type "mc" with 3 options, testing the final decision.',
   4:'Part 4: a short lecture by one speaker on an academic topic. 7 to 9 lines. 6 or 7 note-completion questions of type "gap" with ONE WORD ONLY answers.'}[P];
  const sys='You write original IELTS Listening practice for a Vietnamese learner (about band 4.5 to 5.5). '+spec+' Use natural but clear English. Gap questions look like ["gap","Label: ___",["answer","other accepted form"]] and every answer must appear word for word in the lines (lowercase in the list). MC questions look like ["mc","question",["A text","B text","C text"],correctIndex0to2]. Respond ONLY with JSON: {"title": string, "vi": Vietnamese title, "type": "Form completion"|"Note completion"|"Multiple choice", "intro": one-sentence task instruction, "lines": [["M"|"W", text], ...], "q": [...]}. Do not copy any published test.';
  try{
    const raw=await A.gem([{role:'user',parts:[{text:'Create a new Part '+P+' now. Topic idea seed: '+Date.now()}]}],sys);
    const j=JSON.parse((String(raw).match(/\{[\s\S]*\}/)||[raw])[0]);
    const lines=(j.lines||[]).filter(l=>Array.isArray(l)&&l[1]).map(l=>[/^w/i.test(l[0])?'W':'M',String(l[1])]);
    const all=lines.map(l=>l[1]).join(' ').toLowerCase();
    const q=(j.q||[]).filter(z=>Array.isArray(z)&&(z[0]==='gap'?String(z[1]).includes('___')&&Array.isArray(z[2])&&z[2].some(a=>all.includes(String(a).toLowerCase())):z[0]==='mc'&&Array.isArray(z[2])&&z[2].length>=2&&Number.isInteger(z[3])&&z[3]>=0&&z[3]<z[2].length))
      .map(z=>z[0]==='gap'?['gap',String(z[1]),z[2].map(a=>String(a).toLowerCase())]:['mc',String(z[1]),z[2].map(String),z[3]]);
    if(lines.length<5||q.length<3)throw new Error('BAD');
    const L={id:'ai-li-'+Date.now(),part:P,lv:P===1?1:P===2?2:3,ai:1,title:String(j.title||'AI listening'),vi:'🤖 '+String(j.vi||j.title||'Bài nghe AI'),type:String(j.type||(P===2||P===3?'Multiple choice':'Note completion')),intro:String(j.intro||''),lines,q};
    AIL().push(L);if(AIL().length>30)AIL().splice(0,AIL().length-30);A.save();
    GEN.busy=false;X={id:L.id,a:{},sub:false,plays:0,rate:0.85,playing:false};draw();window.scrollTo(0,0);return;
  }catch(e){GEN.msg=x.fail}
  GEN.busy=false;draw();
}

const norm=s=>String(s).toLowerCase().replace(/[£$,]/g,'').replace(/\s+/g,' ').trim().replace(/^(a|an|the) /,'');
const digits=s=>norm(s).replace(/[\s.:-]/g,'');
function right(q,a){if(q[0]==='mc')return a===q[3];const v=norm(a||'');return q[2].some(x=>norm(x)===v||(/\d/.test(x)&&digits(x)===digits(v)))}

function voices(){const v=speechSynthesis.getVoices().filter(z=>/^en/i.test(z.lang));
  const pick=re=>v.find(z=>re.test(z.name));
  const f=pick(/female|samantha|serena|kate|libby|sonia|susan|karen|moira|tessa|google uk english female/i)||v.find(z=>/en-GB/i.test(z.lang))||v[0];
  const m=pick(/\bmale|daniel|arthur|oliver|ryan|alex|fred|google uk english male/i)||v.find(z=>z!==f&&/en-(GB|AU|US)/i.test(z.lang))||f;return {W:f,M:m}}
function play(){
  try{speechSynthesis.cancel()}catch(e){}
  const L=ALL().find(z=>z.id===X.id),V=voices();X.playing=true;X.plays++;draw();
  L.lines.forEach(([sp,tx],i)=>{const u=new SpeechSynthesisUtterance(tx);u.lang='en-GB';u.rate=X.rate;if(V[sp])u.voice=V[sp];u.pitch=sp==='M'?0.85:1.1;
    if(i===L.lines.length-1)u.onend=()=>{if(X){X.playing=false;draw(true)}};speechSynthesis.speak(u)});
}
function stop(){try{speechSynthesis.cancel()}catch(e){}if(X){X.playing=false}}
function listHTML(){
  const x=t(),P=PARTS[A.S.lang==='en'?'en':'vi'];
  return '<div class="sp-head"><h2>'+x.head+'</h2></div><p class="note" style="margin:0 0 12px">'+x.headD+'</p>'+aiBox()+'<div class="lgrid">'+ALL().map((L,i)=>{const s=LS()[L.id];
   return '<button type="button" class="lcard'+(s?' got':'')+'" data-li="'+L.id+'"><span class="lnum">Part '+L.part+' · '+x.lv[L.lv]+'</span><b>'+esc(A.S.lang==='en'?L.title:L.vi)+'</b><span>'+esc(L.type)+(s?' · '+x.best+' '+s.best+'/'+s.total:'')+'</span></button>'}).join('')+'</div>'+
   '<ul class="note" style="padding-left:18px;margin-top:10px">'+[1,2,3,4].map(k=>'<li>'+P[k]+'</li>').join('')+'</ul>';
}
function runHTML(){
  const x=t(),L=ALL().find(z=>z.id===X.id);let ok=0;
  const qs=L.q.map((q,k)=>{const a=X.a[k],r=X.sub&&right(q,a);if(r)ok++;
    if(q[0]==='mc')return '<div class="rq"><p><b>'+(k+1)+'.</b> '+esc(q[1])+'</p><div class="vopts">'+q[2].map((o,j)=>'<button type="button" class="tfb'+(a===j?' sel':'')+(X.sub&&j===q[3]?' right':'')+(X.sub&&a===j&&j!==q[3]?' bad':'')+'" data-lia="'+k+'|'+j+'"'+(X.sub?' disabled':'')+'>'+'ABC'[j]+'. '+esc(o)+'</button>').join('')+'</div></div>';
    const parts=q[1].split('___');
    return '<div class="rq"><p><b>'+(k+1)+'.</b> '+esc(parts[0])+'<input class="gapin li-gap'+(X.sub?(r?' right':' bad'):'')+'" data-lig="'+k+'" value="'+esc(a||'')+'" autocapitalize="off" autocomplete="off" spellcheck="false"'+(X.sub?' disabled':'')+'>'+esc(parts[1]||'')+'</p>'+(X.sub&&!r?'<p class="note">'+x.ans+esc(q[2][0])+'</p>':'')+'</div>';
  }).join('');
  if(X.sub&&!X.saved){X.saved=true;const p=LS()[L.id];LS()[L.id]={best:Math.max(ok,p?p.best:0),total:L.q.length,date:A.ymd(new Date())};A.save();if(A.autoDone)A.autoDone('listen')}
  const keys=L.q.filter(q=>q[0]==='gap').flatMap(q=>q[2]);
  const hl=s=>{let h=esc(s);keys.forEach(k=>{if(k.length<2&&!/\d/.test(k))return;const re=new RegExp('('+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','i');h=h.replace(re,'<mark>$1</mark>')});return h};
  return '<div class="sp-head"><h2>Part '+L.part+': '+esc(L.title)+'</h2><button type="button" class="ghost mini" data-lix="back">'+x.back+'</button></div>'+
   '<div class="panel"><p style="margin-top:0"><b>'+esc(L.intro)+'</b></p><div class="row" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">'+
   '<button type="button" data-lix="'+(X.playing?'stop':'play')+'">'+(X.playing?x.pause:x.play)+'</button><label class="speed">'+x.speed+' <select id="liRate"><option value="0.75">0.75</option><option value="0.85">0.85</option><option value="0.95">0.95</option></select></label><span class="note" style="margin:0">'+x.played(X.plays)+'</span></div>'+
   '<p class="note">'+x.once+'</p></div><div class="panel" style="margin-top:14px"><p class="note" style="margin-top:0">'+x.read+'</p>'+qs+
   (X.sub?'<div class="qcard res" style="margin-top:12px"><h3>'+x.score+'</h3><p><span class="num big">'+ok+'</span> / '+L.q.length+'</p></div>'+
     '<h3 style="margin-top:16px">'+x.script+'</h3><div class="lscript">'+L.lines.map(([sp,tx])=>'<p><b>'+sp+':</b> '+hl(tx)+'</p>').join('')+'</div>'+
     '<div class="qnav"><button type="button" class="ghost" data-lix="again">'+x.again+'</button><button type="button" data-lix="dict">'+x.dict+'</button></div>':
     '<div class="qnav"><span></span><button type="button" data-lix="submit">'+x.submit+'</button></div>')+'</div>';
}
function draw(keep){
  const box=$('liBox'),root=$('listenRoot');if(!box||!root)return;
  const tips=$('tips-listen');
  if(X){root.style.display='none';if(tips)tips.style.display='none';
    if(keep){const b=box.querySelector('[data-lix="stop"],[data-lix="play"]');if(b){const x=t();b.dataset.lix=X.playing?'stop':'play';b.textContent=X.playing?x.pause:x.play}const n=box.querySelector('.panel .note');return}
    box.innerHTML=runHTML();const sel=$('liRate');if(sel){sel.value=String(X.rate);sel.onchange=()=>{X.rate=+sel.value}}}
  else{root.style.display='';const busy=A.dictBusy&&A.dictBusy();if(tips)tips.style.display=busy?'none':'';box.style.display=busy?'none':'';box.innerHTML=busy?'':listHTML()}
}
function mount(){const root=$('listenRoot');if(!root||$('liBox'))return;const b=document.createElement('div');b.id='liBox';b.style.marginBottom='24px';root.parentNode.insertBefore(b,root)}
document.addEventListener('click',e=>{
  if(e.target.closest('nav.tabs [data-v]')&&X&&X.playing){stop();}
  const b=e.target.closest('[data-li],[data-lia],[data-lix]');if(!b||!b.closest('#liBox')||b.disabled)return;
  if(b.dataset.li){X={id:b.dataset.li,a:{},sub:false,plays:0,rate:0.85,playing:false};draw();window.scrollTo(0,0);return}
  if(b.dataset.lia){const [k,j]=b.dataset.lia.split('|').map(Number);X.a[k]=j;draw();return}
  const k=b.dataset.lix;
  if(k&&k.startsWith('aip')){GEN.part=+k.slice(3);draw();return}
  if(k==='aigen'){aiGen();return}
  if(k==='play')play();
  else if(k==='stop'){stop();draw(true)}
  else if(k==='back'){stop();X=null;draw()}
  else if(k==='submit'){stop();document.querySelectorAll('#liBox [data-lig]').forEach(i=>X.a[i.dataset.lig]=i.value);X.sub=true;draw()}
  else if(k==='again'){X={id:X.id,a:{},sub:false,plays:0,rate:X.rate,playing:false};draw()}
  else if(k==='dict'){const L=ALL().find(z=>z.id===X.id);const keys=L.q.filter(q=>q[0]==='gap').flatMap(q=>q[2]);
    let lines=L.lines.map(l=>l[1]).filter(s=>keys.some(k=>new RegExp(k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(s)));if(lines.length<3)lines=L.lines.map(l=>l[1]).slice(0,6);
    X=null;draw();if(A.dictReview)A.dictReview(lines.slice(0,8),L.title);window.scrollTo(0,0)}
});
document.addEventListener('input',e=>{if(X&&e.target.dataset&&e.target.dataset.lig!=null)X.a[e.target.dataset.lig]=e.target.value});
const prev=A.onRender;A.onRender=()=>{if(prev)prev();mount();if(!X)draw()};
A.liDraw=()=>{if(!X){mount();draw()}};
mount();draw();
})();
