/* Bài học trong app: chép chính tả, flashcard từ vựng, đọc hiểu + AI tạo bài mới */
(function(){
const A=window.APP,D=window.LESSONS;if(!A||!D)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>A.ymd(new Date());
const addDays=(n)=>{const d=new Date();d.setDate(d.getDate()+n);return A.ymd(d)};
A.S.lessons=A.S.lessons||{d:{},r:{},aiD:[],aiR:[]};
const LS=()=>{const l=A.S.lessons;l.d=l.d||{};l.r=l.r||{};l.aiD=l.aiD||[];l.aiR=l.aiR||[];return l};
const TX={
 vi:{dict:'Chép chính tả',dictD:'Nghe câu tiếng Anh rồi gõ lại. Đây là dạng điền form, số, tên và ngày tháng trong IELTS Listening Part 1.',play:'Nghe',slow:'Nghe chậm',check:'Kiểm tra',next:'Câu tiếp',finish:'Xem kết quả',typeHere:'Gõ những gì bạn nghe được...',line:(i,n)=>'Câu '+i+' / '+n,correct:'Đáp án',result:'Kết quả',best:'Tốt nhất',back:'Quay lại danh sách',again:'Làm lại',markL:'Đánh dấu xong khối Nghe',markR:'Đánh dấu xong khối Đọc và viết',markV:'Đánh dấu xong khối Từ vựng',
  ai:'AI tạo bài mới',aiMaking:'AI đang soạn bài...',aiNeed:'Cần kết nối AI ở tab Luyện nói trước.',aiFail:'AI chưa tạo được bài, bạn thử lại sau 1 phút nhé.',aiTag:'Bài AI',
  vocab:'Từ vựng',vocabD:'Học theo chủ đề Speaking. App sẽ nhắc ôn đúng lúc bạn sắp quên.',due:n=>'Ôn hôm nay: '+n+' từ',startRev:'Bắt đầu ôn',noDue:'Hôm nay đã ôn hết. Hãy học thêm một bộ mới!',learn:'Học bộ này',learning:'Đang học',learned:(a,b)=>a+'/'+b+' từ đã thuộc',mine:'Từ của bạn (từ lúc luyện nói)',show:'Xem nghĩa',forgot:'Chưa nhớ',know:'Nhớ rồi',revDone:n=>'Xong! Bạn đã ôn '+n+' từ.',
  read:'Đọc hiểu',readD:'Bài đọc ngắn có câu hỏi True / False / Not Given và điền từ, như IELTS Reading.',submit:'Nộp bài',T:'True',F:'False',NG:'Not Given',score:(a,b)=>a+'/'+b+' câu đúng',ans:'Đáp án: ',tip:'Mẹo: True là bài nói giống câu hỏi, False là bài nói ngược lại, Not Given là bài không nhắc tới.',done:'Đã làm',words:'từ'},
 en:{dict:'Dictation',dictD:'Listen to an English sentence and type it. This is the form, number, name and date style of IELTS Listening Part 1.',play:'Play',slow:'Play slowly',check:'Check',next:'Next',finish:'See results',typeHere:'Type what you hear...',line:(i,n)=>'Sentence '+i+' of '+n,correct:'Answer',result:'Results',best:'Best',back:'Back to list',again:'Try again',markL:'Mark Listening block done',markR:'Mark Reading and writing done',markV:'Mark Vocabulary block done',
  ai:'New lesson from AI',aiMaking:'AI is writing a lesson...',aiNeed:'Connect the AI in the Speaking tab first.',aiFail:'The AI could not make a lesson. Try again in a minute.',aiTag:'AI lesson',
  vocab:'Vocabulary',vocabD:'Learn by Speaking topic. The app reminds you just before you forget.',due:n=>'Due today: '+n+' words',startRev:'Start review',noDue:'All done for today. Learn a new set!',learn:'Learn this set',learning:'Learning',learned:(a,b)=>a+'/'+b+' words learned',mine:'Your words (from speaking)',show:'Show meaning',forgot:'Not yet',know:'I know it',revDone:n=>'Done! You reviewed '+n+' words.',
  read:'Reading',readD:'Short texts with True / False / Not Given and gap-fill questions, like IELTS Reading.',submit:'Submit',T:'True',F:'False',NG:'Not Given',score:(a,b)=>a+'/'+b+' correct',ans:'Answer: ',tip:'Tip: True means the text says the same, False means it says the opposite, Not Given means the text does not mention it.',done:'Done',words:'words'}
};
const t=()=>TX[A.S.lang]||TX.vi;
function say(text,rate){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=rate||0.9;const v=speechSynthesis.getVoices().find(v=>/en-GB/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}

/* ---------- Chép chính tả ---------- */
const NUM={zero:'0',oh:'0',one:'1',two:'2',three:'3',four:'4',five:'5',six:'6',seven:'7',eight:'8',nine:'9',ten:'10',eleven:'11',twelve:'12',thirteen:'13',fourteen:'14',fifteen:'15',sixteen:'16',seventeen:'17',eighteen:'18',nineteen:'19',twenty:'20',thirty:'30',forty:'40',fifty:'50',sixty:'60',seventy:'70',eighty:'80',ninety:'90',hundred:'100',first:'1st',second:'2nd',third:'3rd',fourteenth:'14th'};
const tok=s=>String(s).toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9%\s-]/g,' ').replace(/-/g,' ').split(/\s+/).filter(Boolean).map(w=>NUM[w]||w).flatMap(w=>/^\d{4,}$/.test(w)?w.split(''):[w]);
function diff(exp,got){
  const a=tok(exp),b=tok(got),n=a.length,m=b.length,L=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const out=[];let i=0,j=0;
  while(i<n||j<m){if(i<n&&j<m&&a[i]===b[j]){out.push(['ok',a[i]]);i++;j++}else if(j<m&&(i>=n||L[i][j+1]>=L[i+1][j])){out.push(['extra',b[j]]);j++}else{out.push(['miss',a[i]]);i++}}
  return {html:out.map(([k,w])=>'<span class="w-'+k+'">'+esc(w)+'</span>').join(' '),ok:L[0][0],total:n};
}
let DX=null;
const allDict=()=>D.dictation.concat(LS().aiD);
function dictList(){
  const x=t(),l=LS();
  return '<div class="sp-head"><h2>'+x.dict+'</h2><button type="button" class="ghost mini" data-ls="aiD">'+x.ai+'</button></div><p class="note" style="margin:0 0 14px">'+x.dictD+'</p>'+(DX&&DX.msg?'<p class="sp-status">'+esc(DX.msg)+'</p>':'')+
  '<div class="lgrid">'+allDict().map((d,i)=>{const p=l.d[d.id];return '<button type="button" class="lcard'+(p?' got':'')+'" data-dict="'+esc(d.id)+'"><span class="lnum">'+(d.ai?x.aiTag:i+1)+'</span><b>'+esc(A.S.lang==='en'?d.title:(d.vi||d.title))+'</b><span>'+(p?x.best+': '+p.best+'%':d.lines.length+' câu')+'</span></button>'}).join('')+'</div>';
}
function dictRun(){
  const x=t(),d=allDict().find(z=>z.id===DX.id),n=d.lines.length;
  if(DX.i>=n){
    const pct=Math.round(100*DX.score.ok/Math.max(1,DX.score.total));
    return '<div class="qcard res"><h3>'+x.result+': '+esc(d.vi||d.title)+'</h3><p><span class="num big">'+pct+'%</span></p>'+d.lines.map((ln,k)=>'<div class="wrong">'+DX.res[k]+'</div>').join('')+
      '<div class="qnav"><button type="button" class="ghost" data-ls="dlist">'+x.back+'</button><button type="button" data-ls="markL">'+x.markL+'</button></div></div>';
  }
  return '<p class="sub">'+x.line(DX.i+1,n)+' · '+esc(d.vi||d.title)+'</p><div class="qbar"><i style="width:'+(100*DX.i/n)+'%"></i></div><div class="qcard">'+
   '<div class="row" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px"><button type="button" data-ls="play">'+x.play+'</button><button type="button" class="ghost" data-ls="slow">'+x.slow+'</button></div>'+
   '<textarea id="dIn" rows="3" placeholder="'+x.typeHere+'" autocapitalize="off" autocomplete="off" spellcheck="false"'+(DX.checked?' disabled':'')+'>'+esc(DX.typed||'')+'</textarea>'+
   (DX.checked?'<div class="dres">'+DX.res[DX.i]+'<p class="note">'+x.correct+': '+esc(d.lines[DX.i])+'</p></div>':'')+
   '</div><div class="qnav"><button type="button" class="ghost" data-ls="dlist">'+x.back+'</button>'+(DX.checked?'<button type="button" data-ls="dnext">'+(DX.i===n-1?x.finish:x.next)+'</button>':'<button type="button" data-ls="dcheck">'+x.check+'</button>')+'</div>';
}
function drawListen(){const r=$('listenRoot');if(!r)return;r.innerHTML=(DX&&DX.id)?dictRun():dictList()}

/* ---------- Flashcard ---------- */
const GAP=[0,1,3,7,14,30];
let VX=null;
const W=()=>A.S.words||(A.S.words=[]);
const dueList=()=>W().filter(w=>!w.due||w.due<=today());
function deckLearn(id){const dk=D.vocab.find(v=>v.id===id);dk.words.forEach(([w,m,e])=>{if(!W().some(z=>z.word.toLowerCase()===w.toLowerCase()))W().push({word:w,meaning:m,ex:e,deck:id,box:0,due:today()})});A.save()}
function vocabHome(){
  const x=t(),due=dueList(),mine=W().filter(w=>w.from==='speak');
  return '<div class="sp-head"><h2>'+x.vocab+'</h2></div><p class="note" style="margin:0 0 14px">'+x.vocabD+'</p>'+
   '<div class="gcard"><div><h3>'+x.due(due.length)+'</h3><p>'+(due.length?'':x.noDue)+'</p></div>'+(due.length?'<button type="button" data-ls="vstart">'+x.startRev+'</button>':'')+'</div>'+
   '<div class="lgrid">'+D.vocab.map(dk=>{const ws=W().filter(w=>w.deck===dk.id),k=ws.filter(w=>(w.box||0)>=2).length;return '<div class="lcard'+(ws.length?' got':'')+'"><b>'+esc(A.S.lang==='en'?dk.topic:dk.vi)+'</b><span>'+(ws.length?x.learned(k,dk.words.length):dk.words.length+' '+x.words)+'</span><div class="bar"><i style="width:'+(100*k/dk.words.length)+'%"></i></div>'+(ws.length?'':'<button type="button" class="mini" data-deck="'+dk.id+'">'+x.learn+'</button>')+'</div>'}).join('')+
   (mine.length?'<div class="lcard got"><b>'+x.mine+'</b><span>'+mine.length+' '+x.words+'</span></div>':'')+'</div>';
}
function vocabRun(){
  const x=t();
  if(VX.i>=VX.list.length)return '<div class="qcard res"><h3>'+x.revDone(VX.list.length)+'</h3><div class="qnav"><button type="button" class="ghost" data-ls="vhome">'+x.back+'</button><button type="button" data-ls="markV">'+x.markV+'</button></div></div>';
  const w=VX.list[VX.i];
  return '<p class="sub">'+(VX.i+1)+' / '+VX.list.length+'</p><div class="qbar"><i style="width:'+(100*VX.i/VX.list.length)+'%"></i></div>'+
   '<div class="qcard flash"><p class="fword">'+esc(w.word)+'</p><button type="button" class="ghost mini" data-sayw="w">'+x.play+'</button>'+
   (VX.show?'<p class="fmean">'+esc(w.meaning)+'</p>'+(w.ex?'<p class="fex">'+esc(w.ex)+' <button type="button" class="mini" data-sayw="e">'+x.play+'</button></p>':''):'')+'</div>'+
   '<div class="qnav">'+(VX.show?'<button type="button" class="ghost" data-ls="vno">'+x.forgot+'</button><button type="button" data-ls="vyes">'+x.know+'</button>':'<button type="button" class="ghost" data-ls="vhome">'+x.back+'</button><button type="button" data-ls="vshow">'+x.show+'</button>')+'</div>';
}
function drawVocab(){const r=$('vocabRoot');if(!r)return;r.innerHTML=VX?vocabRun():vocabHome()}

/* ---------- Đọc hiểu ---------- */
let RX=null;
const allRead=()=>D.reading.concat(LS().aiR);
function readList(){
  const x=t(),l=LS();
  return '<div class="sp-head"><h2>'+x.read+'</h2><button type="button" class="ghost mini" data-ls="aiR">'+x.ai+'</button></div><p class="note" style="margin:0 0 14px">'+x.readD+'</p>'+(RX&&RX.msg?'<p class="sp-status">'+esc(RX.msg)+'</p>':'')+
   '<div class="lgrid">'+allRead().map((r,i)=>{const p=l.r[r.id];return '<button type="button" class="lcard'+(p?' got':'')+'" data-read="'+esc(r.id)+'"><span class="lnum">'+(r.ai?x.aiTag:i+1)+'</span><b>'+esc(r.title)+'</b><span>'+(p?x.done+': '+x.score(p.score,p.total):r.q.length+' câu hỏi')+'</span></button>'}).join('')+'</div>';
}
const norm=s=>String(s).toLowerCase().trim().replace(/[^a-z0-9 ]/g,'');
function readRun(){
  const x=t(),r=allRead().find(z=>z.id===RX.id),sub=RX.sub;
  let ok=0;
  const qs=r.q.map((q,k)=>{
    const a=RX.a[k];let right=false;
    if(q[0]==='tf'){right=a===q[2];const btn=v=>'<button type="button" class="tfb'+(a===v?' sel':'')+(sub&&q[2]===v?' right':'')+(sub&&a===v&&!right?' bad':'')+'" data-tf="'+k+'|'+v+'"'+(sub?' disabled':'')+'>'+x[v]+'</button>';
      if(right)ok++;return '<div class="rq"><p><b>'+(k+1)+'.</b> '+esc(q[1])+'</p><div class="tfrow">'+btn('T')+btn('F')+btn('NG')+'</div></div>'}
    right=norm(a||'')===norm(q[2]);if(right)ok++;
    return '<div class="rq"><p><b>'+(k+1)+'.</b> '+esc(q[1])+'</p><input class="gapin'+(sub?(right?' right':' bad'):'')+'" data-gap="'+k+'" value="'+esc(a||'')+'" autocapitalize="off" autocomplete="off" spellcheck="false"'+(sub?' disabled':'')+'>'+(sub&&!right?'<p class="note">'+x.ans+esc(q[2])+'</p>':'')+'</div>';
  }).join('');
  if(sub&&!RX.saved){LS().r[r.id]={score:ok,total:r.q.length,date:today()};RX.saved=true;A.save()}
  return '<div class="sp-head"><h2>'+esc(r.title)+'</h2></div><div class="rgrid"><article class="panel rtext">'+r.text.map(p=>'<p>'+esc(p)+'</p>').join('')+'</article><div class="panel"><p class="note" style="margin-top:0">'+x.tip+'</p>'+qs+
   (sub?'<div class="qcard res" style="margin-top:12px"><p><span class="num big">'+ok+'</span> / '+r.q.length+'</p></div><div class="qnav"><button type="button" class="ghost" data-ls="rlist">'+x.back+'</button><button type="button" data-ls="markR">'+x.markR+'</button></div>':
   '<div class="qnav"><button type="button" class="ghost" data-ls="rlist">'+x.back+'</button><button type="button" data-ls="rsubmit">'+x.submit+'</button></div>')+'</div></div>';
}
function drawRead(){const r=$('readRoot');if(!r)return;r.innerHTML=(RX&&RX.id)?readRun():readList()}

/* ---------- AI tạo bài ---------- */
async function aiMake(kind){
  const x=t(),st=kind==='d'?(DX=DX||{}):(RX=RX||{});
  if(!A.gem||!A.S.ai||!A.S.ai.key){st.msg=x.aiNeed;drawAll();return}
  st.msg=x.aiMaking;drawAll();
  const topic=A.topic()[0];
  const prompt=kind==='d'
   ?'Write a new IELTS Listening Part 1 style dictation for a Vietnamese learner at CEFR A2 to B1. Everyday situation related to "'+topic+'" or booking, registering, or asking for information. 4 or 5 short sentences (8 to 14 words each) including some numbers, a spelled name, a date or a time. Write numbers as digits. Respond ONLY with JSON: {"title": string (English), "vi": string (Vietnamese title), "lines": [string]}.'
   :'Write a new IELTS-style reading for a Vietnamese learner at CEFR A2 to B1, about a general-interest topic (you may relate it to "'+topic+'"). 3 paragraphs, 170 to 220 words in total, simple clear sentences. Then 4 True/False/Not Given questions and 2 gap-fill questions whose answer is ONE word copied from the text. Respond ONLY with JSON: {"title": string, "text": [string, string, string], "q": [["tf", statement, "T"|"F"|"NG"], ... , ["gap", "sentence with ______", "answer"]]}.';
  try{
    const raw=await A.gem([{role:'user',parts:[{text:prompt}]}],'You are an experienced IELTS teacher who writes clear, accurate practice material.');
    const j=JSON.parse((raw.match(/\{[\s\S]*\}/)||[raw])[0]);
    const id=(kind==='d'?'ad':'ar')+Date.now();
    if(kind==='d'){if(!Array.isArray(j.lines)||!j.lines.length)throw 0;LS().aiD.push({id,ai:true,title:String(j.title||'AI'),vi:String(j.vi||j.title||'AI'),lines:j.lines.map(String).slice(0,6)});LS().aiD=LS().aiD.slice(-10)}
    else{if(!Array.isArray(j.text)||!Array.isArray(j.q))throw 0;LS().aiR.push({id,ai:true,title:String(j.title||'AI'),text:j.text.map(String),q:j.q.filter(q=>Array.isArray(q)&&q.length===3).map(q=>q.map(String))});LS().aiR=LS().aiR.slice(-10)}
    st.msg='';A.save();
  }catch(e){st.msg=x.aiFail}
  drawAll();
}

function drawAll(){drawListen();drawVocab();drawRead()}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-ls],[data-dict],[data-deck],[data-read],[data-tf],[data-sayw]');if(!b||b.disabled)return;
  if(!b.closest('#listenRoot,#vocabRoot,#readRoot'))return;
  if(b.dataset.dict){DX={id:b.dataset.dict,i:0,res:[],score:{ok:0,total:0}};drawListen();return}
  if(b.dataset.deck){deckLearn(b.dataset.deck);drawVocab();return}
  if(b.dataset.read){RX={id:b.dataset.read,a:{},sub:false};drawRead();window.scrollTo(0,0);return}
  if(b.dataset.tf){const [k,v]=b.dataset.tf.split('|');RX.a[k]=v;drawRead();return}
  if(b.dataset.sayw){const w=VX.list[VX.i];say(b.dataset.sayw==='w'?w.word:w.ex,0.85);return}
  const k=b.dataset.ls,d=DX&&DX.id?allDict().find(z=>z.id===DX.id):null;
  if(k==='play'||k==='slow'){say(d.lines[DX.i],k==='slow'?0.6:0.85)}
  else if(k==='dcheck'){DX.typed=$('dIn').value;const r=diff(d.lines[DX.i],DX.typed);DX.res[DX.i]=r.html;DX.score.ok+=r.ok;DX.score.total+=r.total;DX.checked=true;drawListen()}
  else if(k==='dnext'){DX.i++;DX.checked=false;DX.typed='';if(DX.i>=d.lines.length){const pct=Math.round(100*DX.score.ok/Math.max(1,DX.score.total));const p=LS().d[d.id];LS().d[d.id]={best:Math.max(pct,p?p.best:0),date:today()};A.save()}drawListen();if(DX.i<d.lines.length)setTimeout(()=>{const i=$('dIn');i&&i.focus()},50)}
  else if(k==='dlist'){DX=null;drawListen()}
  else if(k==='markL'){A.setDone('listen',true);DX=null;drawListen()}
  else if(k==='vstart'){VX={list:dueList().slice(0,20),i:0,show:false};drawVocab()}
  else if(k==='vshow'){VX.show=true;drawVocab()}
  else if(k==='vyes'||k==='vno'){const w=VX.list[VX.i];w.box=k==='vyes'?Math.min((w.box||0)+1,5):0;w.due=addDays(k==='vyes'?GAP[w.box]:0);if(k==='vno')VX.list.push(w);VX.i++;VX.show=false;A.save();drawVocab()}
  else if(k==='vhome'){VX=null;drawVocab()}
  else if(k==='markV'){A.setDone('vocab',true);VX=null;drawVocab()}
  else if(k==='rsubmit'){document.querySelectorAll('[data-gap]').forEach(i=>RX.a[i.dataset.gap]=i.value);RX.sub=true;drawRead()}
  else if(k==='rlist'){RX=null;drawRead()}
  else if(k==='markR'){A.setDone('read',true);RX=null;drawRead()}
  else if(k==='aiD')aiMake('d');
  else if(k==='aiR')aiMake('r');
});
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.gap!=null&&RX)RX.a[e.target.dataset.gap]=e.target.value});
const prev=A.onRender;A.onRender=()=>{prev&&prev();const busy=(DX&&DX.id)||VX||(RX&&RX.id);if(!busy)drawAll()};
drawAll();
})();
