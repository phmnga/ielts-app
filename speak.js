/* Luyện nói với AI — Gemini (gói miễn phí) + nhận giọng/đọc to của trình duyệt */
(function(){
const A=window.APP;if(!A)return;
const API='https://generativelanguage.googleapis.com/v1beta/';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const TX={
 vi:{title:'Luyện nói với AI',setup:'Kết nối AI miễn phí (làm 1 lần)',s1:'Mở Google AI Studio bằng tài khoản Gmail của bạn.',s2:'Bấm "Create API key", rồi bấm sao chép mã.',s3:'Dán mã vào ô dưới đây và bấm Lưu.',open:'Mở Google AI Studio',keyL:'Mã API Gemini',save:'Lưu và kiểm tra',keyNote:'Mã chỉ lưu trên máy này, không gửi đi đâu ngoài Google. Ở gói miễn phí, Google có thể dùng nội dung trò chuyện để cải thiện AI, nên đừng nói thông tin cá nhân nhạy cảm.',
  checking:'Đang kiểm tra mã...',ok:m=>'Đã kết nối. Đang dùng mô hình '+m+'.',bad:'Mã chưa đúng hoặc chưa dùng được. Bạn kiểm tra lại nhé.',offline:'Bản xem thử chưa gọi được AI. Phần này chạy khi app ở trên trang riêng của bạn (GitHub Pages).',
  mode:'Chọn kiểu luyện',other:'Đổi chủ đề',m_chat:'Trò chuyện nhẹ nhàng',m_p1:'Speaking Part 1',m_p2:'Speaking Part 2',m_p3:'Speaking Part 3',
  md_chat:'Nói chuyện như với bạn bè về chủ đề hôm nay. Dễ nhất.',md_p1:'Giám khảo hỏi các câu ngắn về bản thân bạn.',md_p2:'Nhận thẻ đề, chuẩn bị 1 phút, nói 1 đến 2 phút.',md_p3:'Thảo luận sâu hơn, cần nêu ý kiến và lý do.',
  start:'Bắt đầu',topic:'Chủ đề hôm nay: ',tap:'Bấm để nói',stop:'Bấm để dừng',listening:'Đang nghe...',type:'Hoặc gõ câu trả lời',send:'Gửi',noMic:'Trình duyệt này chưa nhận giọng nói được. Bạn dùng Chrome nhé, hoặc gõ câu trả lời.',
  thinking:'AI đang trả lời...',fix:'Sửa lỗi',better:'Câu hay hơn',words:'Từ mới',hear:'Nghe',end:'Kết thúc và chấm điểm',scoring:'Đang chấm điểm...',
  fc:'Trôi chảy và mạch lạc',lr:'Vốn từ',gra:'Ngữ pháp',pron:'Phát âm (ước lượng)',overall:'Band ước lượng',strong:'Điểm tốt',improve:'Cần cải thiện',pronNote:'AI chỉ đọc được chữ do máy nhận giọng ghi lại, nên điểm phát âm chỉ là ước lượng.',
  again:'Luyện lượt mới',markDone:'Xong',history:'Các buổi đã luyện',noHist:'Chưa có buổi nào. Hãy thử 5 phút đầu tiên!',limit:'Đã hết lượt miễn phí trong phút này. Chờ khoảng 1 phút rồi thử lại nhé.',err:'Có lỗi khi gọi AI: ',changeKey:'Đổi mã API',speed:'Tốc độ đọc',slow:'Chậm',normal:'Bình thường',prep:'Chuẩn bị',saved:n=>'Đã lưu '+n+' từ mới vào sổ từ vựng.',tooShort:'Bạn nói thêm vài câu nữa rồi hãy chấm điểm nhé.'},
 en:{title:'Speaking with AI',setup:'Connect the free AI (one time)',s1:'Open Google AI Studio with your Gmail account.',s2:'Click "Create API key", then copy the key.',s3:'Paste the key below and click Save.',open:'Open Google AI Studio',keyL:'Gemini API key',save:'Save and check',keyNote:'The key is stored on this device only and is sent nowhere except Google. On the free tier Google may use your chats to improve its AI, so do not share sensitive personal information.',
  checking:'Checking the key...',ok:m=>'Connected. Using model '+m+'.',bad:'The key is wrong or not usable yet. Please check it.',offline:'This preview cannot reach the AI. This part works once the app is on your own site (GitHub Pages).',
  mode:'Choose a practice mode',other:'Other topic',m_chat:'Easy chat',m_p1:'Speaking Part 1',m_p2:'Speaking Part 2',m_p3:'Speaking Part 3',
  md_chat:"Chat like a friend about today's topic. Easiest.",md_p1:'The examiner asks short questions about you.',md_p2:'Get a cue card, prepare 1 minute, speak 1 to 2 minutes.',md_p3:'Deeper discussion with opinions and reasons.',
  start:'Start',topic:"Today's topic: ",tap:'Tap to speak',stop:'Tap to stop',listening:'Listening...',type:'Or type your answer',send:'Send',noMic:'This browser cannot recognise speech. Please use Chrome, or type your answer.',
  thinking:'AI is replying...',fix:'Corrections',better:'Better version',words:'New words',hear:'Listen',end:'Finish and get scores',scoring:'Scoring...',
  fc:'Fluency and coherence',lr:'Vocabulary',gra:'Grammar',pron:'Pronunciation (estimate)',overall:'Estimated band',strong:'Strengths',improve:'To improve',pronNote:'The AI only reads the text captured by speech recognition, so pronunciation is an estimate.',
  again:'New session',markDone:'Done',history:'Past sessions',noHist:'No sessions yet. Try your first 5 minutes!',limit:'Free limit reached for this minute. Wait about 1 minute and try again.',err:'Error calling the AI: ',changeKey:'Change API key',speed:'Reading speed',slow:'Slow',normal:'Normal',prep:'Prepare',saved:n=>n+' new words saved to your vocabulary notebook.',tooShort:'Say a few more sentences before scoring.'}
};
const t=()=>TX[A.S.lang]||TX.vi;

let C={tp:'',card:'',mode:'chat',msgs:[],contents:[],busy:false,scores:null,rec:null,recOn:false,status:'',prep:0};
A.S.ai=A.S.ai||{key:'',model:''};A.S.speak=A.S.speak||[];A.S.words=A.S.words||[];

const curTopic=()=>C.tp||A.topic()[0];
function sys(mode){
  const fb=A.S.lang==='en'?'English':'Vietnamese';
  const topic=curTopic();
  const base='You are a kind, encouraging English speaking partner for a Vietnamese learner at about CEFR A2 to B1 (IELTS 3.0 to 4.0) who wants IELTS 6.5. Use simple, clear English (A2 to B1 words, short sentences). Ask exactly ONE question per turn. Never answer for the learner. ';
  const m={chat:'Have a friendly casual conversation about the topic "'+topic+'". Share a tiny bit about yourself, then ask a follow-up question.',
   p1:'Act as an IELTS Speaking Part 1 examiner. Ask short personal questions about "'+topic+'", then move to one other common Part 1 topic. Keep replies to one short sentence plus the question.',
   p2:'Act as an IELTS Speaking Part 2 examiner. On START, give the learner the cue card included in the START message, copied exactly in "reply" (keep its line breaks, bullets start with "- "), and tell them they have one minute to prepare. After the learner speaks, ask ONE short rounding-off question.',
   p3:'Act as an IELTS Speaking Part 3 examiner. Ask discussion questions linked to "'+topic+'" (society, comparisons, past vs future). Ask the learner to give reasons and examples.'}[mode];
  return base+m+' Always respond ONLY with JSON: {"reply": string (your next spoken turn in English), "corrections": [{"wrong": string, "right": string, "why": string}] (grammar or word mistakes in the learner\'s LAST message, max 3, empty if none or on START; "why" in '+fb+', very short), "better": string (a natural, slightly more advanced version of the learner\'s last answer, at about B1 to B2 level, max 3 sentences; empty on START), "new_words": [{"word": string, "meaning": string}] (0 to 3 useful words or phrases from "better" or "reply", meaning in '+fb+')}. Speech is captured by speech recognition, so ignore punctuation and capitalisation errors.';
}

async function gem(contents,system,json=true){
  const r=await fetch(API+'models/'+A.S.ai.model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':A.S.ai.key},
    body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents,generationConfig:Object.assign({temperature:0.7},json?{responseMimeType:'application/json'}:{})})});
  if(r.status===429)throw new Error('LIMIT');
  if(!r.ok){let m='';try{m=(await r.json()).error.message}catch(e){}throw new Error(r.status+' '+m)}
  const d=await r.json();
  const txt=(((d.candidates||[])[0]||{}).content||{}).parts?.map(p=>p.text||'').join('')||'';
  return txt;
}
const parseJ=s=>{try{return JSON.parse(s)}catch(e){const m=s.match(/\{[\s\S]*\}/);try{return m?JSON.parse(m[0]):null}catch(e2){return null}}};

async function pickModel(key){
  const r=await fetch(API+'models?pageSize=200',{headers:{'x-goog-api-key':key}});
  if(!r.ok)throw new Error('BAD');
  const d=await r.json();
  const ok=(d.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>m.name.replace('models/',''));
  const score=n=>(/preview|exp|tts|image|audio|live|embed|thinking/.test(n)?100:0)+(/flash-lite/.test(n)?0:/flash/.test(n)?1:50)-(parseFloat((n.match(/gemini-(\d+(\.\d+)?)/)||[0,0])[1])/100);
  ok.sort((a,b)=>score(a)-score(b));
  if(!ok.length)throw new Error('BAD');
  return ok[0];
}

/* giọng nói */
function speak(text){
  try{
    if(!('speechSynthesis' in window)||!text)return;
    if(C.rec){const r=C.rec;C.rec=null;C.recOn=false;clearTimeout(C.silT);try{r.abort()}catch(e){}}
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=A.S.ai.rate||0.9;
    const v=speechSynthesis.getVoices().find(v=>/en-GB/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));
    if(v)u.voice=v;speechSynthesis.speak(u);
  }catch(e){}
}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function micStop(abort){const r=C.rec;if(!r)return;clearTimeout(C.silT);try{abort?r.abort():r.stop()}catch(e){}}
function micToggle(){
  if(C.recOn){micStop(false);return}
  if(!SR){C.status=t().noMic;draw();return}
  try{speechSynthesis.cancel()}catch(e){}
  const box0=$('spInput');if(box0)box0.value='';
  const r=new SR();r.lang='en-US';r.interimResults=true;r.continuous=true;
  let done=false;
  const arm=()=>{clearTimeout(C.silT);C.silT=setTimeout(()=>{if(C.rec===r)micStop(false)},5000)};
  r.onresult=e=>{
    if(C.rec!==r||done)return;
    /* Ghép lại toàn bộ từ đầu mỗi lần. iPhone đôi khi trả kết quả dồn (câu sau chứa cả câu trước), nên bỏ phần lặp. */
    let txt='';
    for(let i=0;i<e.results.length;i++){const p=e.results[i][0].transcript.trim();if(!p)continue;
      if(txt&&p.toLowerCase().startsWith(txt.toLowerCase()))txt=p;else if(!txt.toLowerCase().endsWith(p.toLowerCase()))txt=(txt+' '+p).trim()}
    const box=$('spInput');if(box)box.value=txt;arm()};
  r.onerror=e=>{if(C.rec!==r)return;C.status=(e.error==='not-allowed'||e.error==='service-not-allowed')?t().noMic:'';};
  r.onend=()=>{if(C.rec!==r||done)return;done=true;clearTimeout(C.silT);C.rec=null;C.recOn=false;const v=($('spInput')||{}).value;draw(true);if(v&&v.trim())send(v.trim())};
  C.rec=r;C.recOn=true;try{r.start();arm()}catch(e){C.rec=null;C.recOn=false;C.status=t().noMic}
  draw(true);
}

async function turn(userText){
  C.busy=true;C.status='';draw();
  C.contents.push({role:'user',parts:[{text:userText}]});
  try{
    const raw=await gem(C.contents,sys(C.mode));
    const j=parseJ(raw)||{reply:raw};
    C.contents.push({role:'model',parts:[{text:raw}]});
    const last=C.msgs.length?C.msgs[C.msgs.length-1]:null;
    if(last&&last.who==='me'){last.fb={c:j.corrections||[],b:j.better||'',w:j.new_words||[]};addWords(j.new_words||[])}
    C.msgs.push({who:'ai',text:j.reply||''});
    speak(j.reply);
  }catch(e){C.contents.pop();C.status=e.message==='LIMIT'?t().limit:(/Failed to fetch|NetworkError|Load failed/i.test(e.message)?t().offline:t().err+e.message)}
  C.busy=false;draw();
}
function send(text){if(C.busy||!text)return;if(C.rec){const r=C.rec;C.rec=null;C.recOn=false;try{r.abort()}catch(e){}}C.msgs.push({who:'me',text});const b=$('spInput');if(b)b.value='';turn(text)}
function start(){
  C.msgs=[];C.contents=[];C.scores=null;C.status='';
  const cc=window.CUE_CARDS||[];C.card=C.mode==='p2'&&cc.length?cc[Math.floor(Math.random()*cc.length)]:'';
  turn('START. Topic: '+curTopic()+'.'+(C.card?' Cue card:\n'+C.card:'')+' Begin now.');
}
function addWords(ws){
  let n=0;ws.forEach(w=>{if(w&&w.word&&!A.S.words.some(x=>x.word.toLowerCase()===w.word.toLowerCase())){A.S.words.push({word:w.word,meaning:w.meaning||'',from:'speak',date:A.ymd(new Date()),box:0});n++}});
  if(n)A.save();
}
async function score(){
  const mine=C.msgs.filter(m=>m.who==='me');
  if(mine.length<3||mine.map(m=>m.text).join(' ').split(/\s+/).length<25){C.status=t().tooShort;draw();return}
  C.busy=true;C.status=t().scoring;draw();
  const fb=A.S.lang==='en'?'English':'Vietnamese';
  const transcript=C.msgs.map(m=>(m.who==='me'?'Candidate: ':'Examiner: ')+m.text).join('\n');
  const prompt='Score this IELTS Speaking practice using the official public IELTS Speaking band descriptors (Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation). The candidate text comes from speech recognition, so judge pronunciation only roughly from how well words were recognised, and be conservative. Be honest: a learner at A2 level should get around 3.5 to 4.5. Respond ONLY with JSON: {"fc": number, "lr": number, "gra": number, "pron": number, "overall": number (each 0 to 9 in steps of 0.5; overall = average rounded to nearest 0.5), "strengths": [string, string], "improve": [string, string, string] (concrete, simple advice in '+fb+')}.\n\nTRANSCRIPT:\n'+transcript;
  try{
    const raw=await gem([{role:'user',parts:[{text:prompt}]}],'You are a strict but kind certified IELTS Speaking examiner.');
    const j=parseJ(raw);if(!j)throw new Error('JSON');
    C.scores=j;C.status='';if(A.autoDone)A.autoDone('speak');
    A.S.speak.push({date:A.ymd(new Date()),mode:C.mode,fc:j.fc,lr:j.lr,gra:j.gra,pron:j.pron,overall:j.overall,turns:mine.length});A.save();
  }catch(e){C.status=e.message==='LIMIT'?t().limit:t().err+e.message}
  C.busy=false;draw();
}

/* giao diện */
function setupHTML(){
  const x=t();
  return '<div class="panel sp-setup"><h3>'+x.setup+'</h3><ol><li>'+x.s1+'</li><li>'+x.s2+'</li><li>'+x.s3+'</li></ol>'+
   '<a class="btn ghost" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">'+x.open+'</a>'+
   '<form id="spKeyForm" class="form" style="margin-top:14px"><div style="flex:1 1 240px"><label for="spKey">'+x.keyL+'</label><input id="spKey" type="password" autocomplete="off" spellcheck="false" placeholder="AIza..." style="width:100%"></div><button type="submit">'+x.save+'</button></form>'+
   '<p class="note">'+x.keyNote+'</p>'+(C.status?'<p class="sp-status">'+esc(C.status)+'</p>':'')+'</div>';
}
function scoreHTML(){
  const x=t(),s=C.scores;
  const row=(k,v)=>'<div class="trow"><span>'+x[k]+'</span><b>'+esc(v)+'</b><div class="bar"><i style="width:'+(Number(v)/9*100)+'%"></i></div></div>';
  return '<div class="qcard res" style="margin-top:16px"><h3>'+x.overall+'</h3><p><span class="num big">'+esc(s.overall)+'</span></p>'+row('fc',s.fc)+row('lr',s.lr)+row('gra',s.gra)+row('pron',s.pron)+
   '<p class="note">'+x.pronNote+'</p><h3 style="margin-top:14px">'+x.strong+'</h3><ul>'+(s.strengths||[]).map(z=>'<li>'+esc(z)+'</li>').join('')+'</ul><h3>'+x.improve+'</h3><ul>'+(s.improve||[]).map(z=>'<li>'+esc(z)+'</li>').join('')+'</ul>'+
   '<div class="qnav"><button type="button" class="ghost" data-sp="again">'+x.again+'</button><button type="button" data-sp="done">'+x.markDone+'</button></div></div>';
}
function msgHTML(m,i){
  const x=t();
  if(m.who==='ai'){
    const lines=esc(m.text).split('\n').join('<br>');
    return '<div class="bub ai"><p>'+lines+'</p><button type="button" class="mini" data-say="'+i+'">'+x.hear+'</button></div>';
  }
  let fb='';
  if(m.fb&&(m.fb.c.length||m.fb.b||m.fb.w.length)){
    fb='<div class="fb">'+(m.fb.c.length?'<b>'+x.fix+'</b>'+m.fb.c.map(c=>'<p><s>'+esc(c.wrong)+'</s> → <strong>'+esc(c.right)+'</strong><br><span>'+esc(c.why)+'</span></p>').join(''):'')+
     (m.fb.b?'<b>'+x.better+'</b><p>'+esc(m.fb.b)+' <button type="button" class="mini" data-sayb="'+i+'">'+x.hear+'</button></p>':'')+
     (m.fb.w.length?'<b>'+x.words+'</b><p>'+m.fb.w.map(w=>'<strong>'+esc(w.word)+'</strong>: '+esc(w.meaning)).join('<br>')+'</p>':'')+'</div>';
  }
  return '<div class="bub me"><p>'+esc(m.text)+'</p></div>'+fb;
}
function histHTML(){
  const x=t(),h=A.S.speak.slice(-8).reverse();
  return '<div class="panel" style="margin-top:16px"><h3>'+x.history+'</h3>'+(h.length?h.map(s=>'<div class="trow"><span>'+esc(s.date.split('-').reverse().join('/'))+' · '+x['m_'+s.mode]+'</span><b>'+esc(s.overall)+'</b><div class="bar"><i style="width:'+(Number(s.overall)/9*100)+'%"></i></div></div>').join(''):'<p class="note">'+x.noHist+'</p>')+'</div>';
}
function draw(keepInput){
  const root=$('speakRoot');if(!root)return;
  const x=t();const keep=keepInput&&$('spInput')?$('spInput').value:'';
  let h='<div class="sp-head"><h2>'+x.title+'</h2>'+(A.S.ai.key?'<button type="button" class="ghost mini" data-sp="key">'+x.changeKey+'</button>':'')+'</div>';
  if(!A.S.ai.key||C.editKey){root.innerHTML=h+setupHTML();bindKey();return}
  if(!C.msgs.length){
    h+='<p class="sub" style="margin-bottom:12px">'+x.topic+esc(curTopic())+' <button type="button" class="ghost mini" data-sp="newtopic">'+x.other+'</button></p><div class="modes">'+['chat','p1','p2','p3'].map(k=>'<button type="button" class="mode'+(C.mode===k?' sel':'')+'" data-mode="'+k+'"><b>'+x['m_'+k]+'</b><span>'+x['md_'+k]+'</span></button>').join('')+'</div>'+
     '<div class="qnav"><label class="speed">'+x.speed+' <select id="spRate"><option value="0.8">'+x.slow+'</option><option value="0.9">'+x.normal+'</option><option value="1">1.0</option></select></label><button type="button" data-sp="start"'+(C.busy?' disabled':'')+'>'+x.start+'</button></div>'+
     (C.status?'<p class="sp-status">'+esc(C.status)+'</p>':'')+histHTML();
    root.innerHTML=h;const sel=$('spRate');if(sel){sel.value=String(A.S.ai.rate||0.9);sel.onchange=()=>{A.S.ai.rate=+sel.value;A.save()}}
    return;
  }
  h+='<div class="chat'+(C.scores?' done':'')+'" id="spChat">'+C.msgs.map(msgHTML).join('')+(C.busy?'<div class="bub ai typing"><p>'+(C.scores===null&&C.status===x.scoring?x.scoring:x.thinking)+'</p></div>':'')+'</div>';
  if(C.scores)h+=scoreHTML();
  else h+='<div class="dock">'+(C.status?'<p class="sp-status">'+esc(C.status)+'</p>':'')+
    (C.mode==='p2'&&C.msgs.length===1&&!C.busy?'<button type="button" class="ghost" data-sp="prep">'+(C.prep>0?x.prep+' '+C.prep+'s':x.prep+' 1:00')+'</button>':'')+
    '<button type="button" class="mic'+(C.recOn?' on':'')+'" data-sp="mic"'+(C.busy?' disabled':'')+' aria-label="'+(C.recOn?x.stop:x.tap)+'"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg></button><span class="miclab">'+(C.recOn?x.listening:x.tap)+'</span>'+
    '<form id="spForm" class="sp-form"><input id="spInput" placeholder="'+x.type+'" autocomplete="off"><button type="submit"'+(C.busy?' disabled':'')+'>'+x.send+'</button></form>'+
    '<button type="button" class="ghost" data-sp="score"'+(C.busy?' disabled':'')+'>'+x.end+'</button></div>';
  root.innerHTML=h;
  if(keep&&$('spInput'))$('spInput').value=keep;
  const f=$('spForm');if(f)f.onsubmit=e=>{e.preventDefault();send($('spInput').value.trim())};
  const ch=$('spChat');if(ch)ch.lastElementChild&&ch.lastElementChild.scrollIntoView({block:'nearest'});
}
function bindKey(){
  const f=$('spKeyForm');if(!f)return;
  f.onsubmit=async e=>{e.preventDefault();const k=$('spKey').value.trim();if(!k)return;
    C.status=t().checking;draw();
    try{const m=await pickModel(k);A.S.ai.key=k;A.S.ai.model=m;C.editKey=false;C.status=t().ok(m);A.save()}
    catch(err){C.status=/Failed to fetch|NetworkError|Load failed/i.test(err.message)?t().offline:t().bad}
    draw();};
}
let prepT=null;
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-sp],[data-mode],[data-say],[data-sayb]');if(!b||b.disabled||!b.closest('#speakRoot'))return;
  if(b.dataset.mode){C.mode=b.dataset.mode;draw();return}
  if(b.dataset.say){speak(C.msgs[+b.dataset.say].text);return}
  if(b.dataset.sayb){speak(C.msgs[+b.dataset.sayb].fb.b);return}
  const k=b.dataset.sp;
  if(k==='start')start();
  else if(k==='newtopic'){const L=window.TOPICS_DATA||[];if(L.length){let n;do{n=L[Math.floor(Math.random()*L.length)][0]}while(L.length>1&&n===curTopic());C.tp=n}draw()}
  else if(k==='mic')micToggle();
  else if(k==='score')score();
  else if(k==='again'){C.msgs=[];C.scores=null;C.status='';draw()}
  else if(k==='done'){A.autoDone('speak');C.msgs=[];C.scores=null;draw()}
  else if(k==='key'){C.editKey=!C.editKey;C.status='';draw()}
  else if(k==='prep'){C.prep=60;clearInterval(prepT);prepT=setInterval(()=>{C.prep--;if(C.prep<=0){clearInterval(prepT);C.prep=0;micToggle()}draw(true)},1000);draw(true)}
});
A.gem=gem;A.speakText=speak;
A.onRender=()=>{if(!C.recOn&&!C.busy)draw(true)};
draw();
})();
