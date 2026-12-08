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
 vi:{dict:'Chép chính tả',dictD:'Nghe câu tiếng Anh rồi gõ lại. Đây là dạng điền form, số, tên và ngày tháng trong IELTS Listening Part 1.',play:'Nghe',slow:'Nghe chậm',check:'Kiểm tra',next:'Câu tiếp',finish:'Xem kết quả',typeHere:'Gõ những gì bạn nghe được...',line:(i,n)=>'Câu '+i+' / '+n,correct:'Đáp án',result:'Kết quả',best:'Tốt nhất',back:'Quay lại danh sách',again:'Làm lại',markL:'Xong',markR:'Xong',markV:'Xong',
  ai:'AI tạo bài mới',aiMaking:'AI đang soạn bài...',aiNeed:'Cần kết nối AI ở tab Luyện nói trước.',aiFail:'AI chưa tạo được bài, bạn thử lại sau 1 phút nhé.',aiTag:'Bài AI',
  vocab:'Từ vựng',vocabD:'Học theo chủ đề Speaking. App sẽ nhắc ôn đúng lúc bạn sắp quên.',due:n=>'Ôn hôm nay: '+n+' từ',startRev:'Bắt đầu ôn',noDue:'Hôm nay đã ôn hết. Hãy học thêm một bộ mới!',learn:'Học bộ này',learning:'Đang học',learned:(a,b)=>a+'/'+b+' từ đã thuộc',mine:'Từ lúc luyện nói',test:'Kiểm tra',testAll:'Kiểm tra từ đã học',testNow:'Kiểm tra xem bạn đã nhớ thật chưa nhé:',myWords:'Từ bạn đã lưu',revGrp:'Ôn nhóm này',wrongCard:n=>'Câu cần luyện lại: '+n,wrongD:'Những câu bạn chép chưa đúng. Chép đúng hết thì câu đó được bỏ khỏi danh sách.',redo:n=>'Luyện lại '+n+' câu sai',reviewT:'Luyện lại câu sai',fixedAll:'Bạn đã chép đúng hết, giỏi lắm!',tapTip:'Chạm vào từ bất kỳ trong bài để xem nghĩa và lưu vào Từ vựng.',lookup:'Đang tra nghĩa...',meanPh:'Nghĩa tiếng Việt',save:'Lưu vào Từ vựng',saved:'Đã lưu vào Từ vựng',have:'Từ này đã có trong Từ vựng',close:'Đóng',needKeyW:'Chưa có AI nên chưa tra được nghĩa. Bạn có thể tự gõ nghĩa rồi lưu.',explain:'AI giải thích câu sai',explaining:'AI đang giải thích...',why:'Vì sao',evidence:'Câu trong bài',para:'Từ đồng nghĩa (câu hỏi → bài)',allRight:'Đúng hết, không có câu nào cần giải thích!',show:'Xem nghĩa',forgot:'Chưa nhớ',know:'Nhớ rồi',revDone:n=>'Xong! Bạn đã ôn '+n+' từ.',
  read:'Đọc hiểu',readD:'Bài đọc ngắn có câu hỏi True / False / Not Given và điền từ, như IELTS Reading.',submit:'Nộp bài',T:'True',F:'False',NG:'Not Given',score:(a,b)=>a+'/'+b+' câu đúng',ans:'Đáp án: ',tip:'Mẹo: True là bài nói giống câu hỏi, False là bài nói ngược lại, Not Given là bài không nhắc tới.',done:'Đã làm',words:'từ'},
 en:{dict:'Dictation',dictD:'Listen to an English sentence and type it. This is the form, number, name and date style of IELTS Listening Part 1.',play:'Play',slow:'Play slowly',check:'Check',next:'Next',finish:'See results',typeHere:'Type what you hear...',line:(i,n)=>'Sentence '+i+' of '+n,correct:'Answer',result:'Results',best:'Best',back:'Back to list',again:'Try again',markL:'Done',markR:'Done',markV:'Done',
  ai:'New lesson from AI',aiMaking:'AI is writing a lesson...',aiNeed:'Connect the AI in the Speaking tab first.',aiFail:'The AI could not make a lesson. Try again in a minute.',aiTag:'AI lesson',
  vocab:'Vocabulary',vocabD:'Learn by Speaking topic. The app reminds you just before you forget.',due:n=>'Due today: '+n+' words',startRev:'Start review',noDue:'All done for today. Learn a new set!',learn:'Learn this set',learning:'Learning',learned:(a,b)=>a+'/'+b+' words learned',mine:'From speaking',test:'Test',testAll:'Test learned words',testNow:'Check that you really remember them:',myWords:'Your saved words',revGrp:'Review this group',wrongCard:n=>'Sentences to practise again: '+n,wrongD:'Sentences you did not get fully right. Get one fully right and it leaves the list.',redo:n=>'Practise '+n+' wrong sentences again',reviewT:'Practise wrong sentences',fixedAll:'All correct, well done!',tapTip:'Tap any word in the text to see its meaning and save it.',lookup:'Looking up...',meanPh:'Meaning in Vietnamese',save:'Save to Vocabulary',saved:'Saved to Vocabulary',have:'Already in your Vocabulary',close:'Close',needKeyW:'No AI connected, so no meaning yet. Type the meaning yourself and save.',explain:'AI explains my mistakes',explaining:'AI is explaining...',why:'Why',evidence:'From the text',para:'Paraphrases (question → text)',allRight:'All correct, nothing to explain!',show:'Show meaning',forgot:'Not yet',know:'I know it',revDone:n=>'Done! You reviewed '+n+' words.',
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
  return {html:out.map(([k,w])=>'<span class="w-'+k+'">'+esc(w)+'</span>').join(' '),ok:L[0][0],total:n,extra:out.filter(o=>o[0]==='extra').length};
}
let DX=null;
const allDict=()=>D.dictation.concat(LS().aiD);
const WR=()=>{const l=LS();l.wrong=l.wrong||[];return l.wrong};
function startDict(id){const d=allDict().find(z=>z.id===id);if(!d)return;DX={id,lines:d.lines.slice(),title:A.S.lang==='en'?d.title:(d.vi||d.title),full:true,i:0,res:[],score:{ok:0,total:0},wrong:[]}}
function startReview(lines){DX={id:'__w',lines,title:t().reviewT,review:true,i:0,res:[],score:{ok:0,total:0},wrong:[]}}
function dictList(){
  const x=t(),l=LS();
  return '<div class="sp-head"><h2>'+x.dict+'</h2><button type="button" class="ghost mini" data-ls="aiD">'+x.ai+'</button></div><p class="note" style="margin:0 0 14px">'+x.dictD+'</p>'+(DX&&DX.msg?'<p class="sp-status">'+esc(DX.msg)+'</p>':'')+
  (WR().length?'<div class="gcard"><div><h3>'+x.wrongCard(WR().length)+'</h3><p>'+x.wrongD+'</p></div><button type="button" data-ls="dwrong">'+x.startRev+'</button></div>':'')+'<div class="lgrid">'+allDict().map((d,i)=>{const p=l.d[d.id];return '<button type="button" class="lcard'+(p?' got':'')+'" data-dict="'+esc(d.id)+'"><span class="lnum">'+(d.ai?x.aiTag:i+1)+'</span><b>'+esc(A.S.lang==='en'?d.title:(d.vi||d.title))+'</b><span>'+(p?x.best+': '+p.best+'%':d.lines.length+' câu')+'</span></button>'}).join('')+'</div>';
}
function dictRun(){
  const x=t(),n=DX.lines.length;
  if(DX.i>=n){
    const pct=Math.round(100*DX.score.ok/Math.max(1,DX.score.total));
    return '<div class="qcard res"><h3>'+x.result+': '+esc(DX.title)+'</h3><p><span class="num big">'+pct+'%</span></p>'+(DX.wrong.length?'':'<p>'+x.fixedAll+'</p>')+DX.lines.map((ln,k)=>'<div class="wrong">'+DX.res[k]+(DX.wrong.includes(k)?'<p class="note" style="margin-top:6px">'+x.correct+': '+esc(ln)+'</p>':'')+'</div>').join('')+
      (DX.wrong.length?'<div class="qnav"><span></span><button type="button" data-ls="dredo">'+x.redo(DX.wrong.length)+'</button></div>':'')+
      '<div class="qnav"><button type="button" class="ghost" data-ls="dlist">'+x.back+'</button><button type="button" data-ls="markL">'+x.markL+'</button></div></div>';
  }
  return '<p class="sub">'+x.line(DX.i+1,n)+' · '+esc(DX.title)+'</p><div class="qbar"><i style="width:'+(100*DX.i/n)+'%"></i></div><div class="qcard">'+
   '<div class="row" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px"><button type="button" data-ls="play">'+x.play+'</button><button type="button" class="ghost" data-ls="slow">'+x.slow+'</button></div>'+
   '<textarea id="dIn" rows="3" placeholder="'+x.typeHere+'" autocapitalize="off" autocomplete="off" spellcheck="false"'+(DX.checked?' disabled':'')+'>'+esc(DX.typed||'')+'</textarea>'+
   (DX.checked?'<div class="dres">'+DX.res[DX.i]+'<p class="note">'+x.correct+': '+esc(DX.lines[DX.i])+'</p></div>':'')+
   '</div><div class="qnav"><button type="button" class="ghost" data-ls="dlist">'+x.back+'</button>'+(DX.checked?'<button type="button" data-ls="dnext">'+(DX.i===n-1?x.finish:x.next)+'</button>':'<button type="button" data-ls="dcheck">'+x.check+'</button>')+'</div>';
}
function drawListen(){const r=$('listenRoot');if(!r)return;r.innerHTML=(DX&&DX.id)?dictRun():dictList();if(A.liDraw)A.liDraw()}
A.dictBusy=()=>!!(DX&&DX.id);
A.dictReview=(lines,title)=>{startReview(lines);DX.title=title||DX.title;drawListen()};

/* ---------- Flashcard ---------- */
const GAP=[0,1,3,7,14,30];
let VX=null;
const W=()=>A.S.words||(A.S.words=[]);
const grpKey=w=>(w.from==='read'||w.from==='lookup')?(w.topic||'Reading'):'__speak';
const dueList=()=>W().filter(w=>!w.due||w.due<=today());
function deckLearn(id){const dk=D.vocab.find(v=>v.id===id);dk.words.forEach(([w,m,e])=>{if(!W().some(z=>z.word.toLowerCase()===w.toLowerCase()))W().push({word:w,meaning:m,ex:e,deck:id,box:0,due:today()})});A.save()}
function vocabHome(){
  const x=t(),due=dueList(),groups={};W().filter(w=>w.from).forEach(w=>{const g=grpKey(w);(groups[g]=groups[g]||[]).push(w)});
  return '<div class="sp-head"><h2>'+x.vocab+'</h2></div><p class="note" style="margin:0 0 14px">'+x.vocabD+'</p>'+
   '<div class="gcard"><div><h3>'+x.due(due.length)+'</h3><p>'+(due.length?'':x.noDue)+'</p></div>'+'<div class="row" style="display:flex;gap:8px;flex-wrap:wrap">'+(due.length?'<button type="button" data-ls="vstart">'+x.startRev+'</button>':'')+(W().length>=4?'<button type="button" class="ghost" data-vt="all">'+x.testAll+'</button>':'')+'</div></div>'+
   (Object.keys(groups).length?'<h3 style="margin-top:4px">'+x.myWords+'</h3><div class="lgrid">'+Object.keys(groups).map(g=>'<div class="lcard got"><span class="lnum">'+(groups[g][0].from==='read'?x.read:groups[g][0].from==='lookup'?'AI':x.mine)+'</span><b>'+esc(g==='__speak'?x.mine:g)+'</b><span>'+groups[g].length+' '+x.words+'</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="ghost mini" data-ls="vgrp" data-g="'+esc(g)+'">'+x.revGrp+'</button>'+(groups[g].length>=4?'<button type="button" class="ghost mini" data-vt="grp:'+esc(g)+'">'+x.test+'</button>':'')+'</div></div>').join('')+'</div>':'')+
(Object.keys(groups).length?'<h3 style="margin-top:20px">'+x.vocab+'</h3>':'')+'<div class="lgrid">'+D.vocab.map(dk=>{const ws=W().filter(w=>w.deck===dk.id),k=ws.filter(w=>(w.box||0)>=2).length;return '<div class="lcard'+(ws.length?' got':'')+'">'+(A.deckEmo?'<span class="demo">'+A.deckEmo(dk.id)+'</span>':'')+'<b>'+esc(A.S.lang==='en'?dk.topic:dk.vi)+'</b><span>'+(ws.length?x.learned(k,dk.words.length):dk.words.length+' '+x.words)+'</span><div class="bar"><i style="width:'+(100*k/dk.words.length)+'%"></i></div>'+(ws.length?'<button type="button" class="ghost mini" data-vt="deck:'+dk.id+'">'+x.test+'</button>':'<button type="button" class="mini" data-deck="'+dk.id+'">'+x.learn+'</button>')+'<button type="button" class="ghost mini" data-wl="'+dk.id+'">📋 '+(A.S.lang==='en'?'Word list':'Xem từ')+'</button></div>'}).join('')+
'</div>';
}
function vocabRun(){
  const x=t();
  if(VX.i>=VX.list.length)return '<div class="qcard res"><h3>'+x.revDone(VX.list.length)+'</h3><p>'+x.testNow+'</p><button type="button" data-vt="last">'+x.test+'</button><div class="qnav"><button type="button" class="ghost" data-ls="vhome">'+x.back+'</button><button type="button" data-ls="markV">'+x.markV+'</button></div></div>';
  const w=VX.list[VX.i];
  return '<p class="sub">'+(VX.i+1)+' / '+VX.list.length+'</p><div class="qbar"><i style="width:'+(100*VX.i/VX.list.length)+'%"></i></div>'+
   '<div class="qcard flash">'+(A.picHTML?A.picHTML(w.word):'')+'<p class="fword">'+esc(w.word)+'</p>'+(A.ipaHTML?'<div class="ipaRow">'+A.ipaHTML(w.word)+'</div>':'')+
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
      if(right)ok++;return '<div class="rq"><p><b>'+(k+1)+'.</b> '+esc(q[1])+'</p><div class="tfrow">'+btn('T')+btn('F')+btn('NG')+'</div>'+expHTML(k)+'</div>'}
    right=norm(a||'')===norm(q[2]);if(right)ok++;
    return '<div class="rq"><p><b>'+(k+1)+'.</b> '+esc(q[1])+'</p><input class="gapin'+(sub?(right?' right':' bad'):'')+'" data-gap="'+k+'" value="'+esc(a||'')+'" autocapitalize="off" autocomplete="off" spellcheck="false"'+(sub?' disabled':'')+'>'+(sub&&!right?'<p class="note">'+x.ans+esc(q[2])+'</p>':'')+expHTML(k)+'</div>';
  }).join('');
  if(sub&&!RX.saved){LS().r[r.id]={score:ok,total:r.q.length,date:today()};RX.saved=true;A.save()}
  return '<div class="sp-head"><h2>'+esc(r.title)+'</h2></div><div class="rgrid"><article class="panel rtext"><p class="note" style="margin-top:0">'+x.tapTip+'</p>'+r.text.map(p=>'<p>'+tapText(p)+'</p>').join('')+'</article><div class="panel"><p class="note" style="margin-top:0">'+x.tip+'</p>'+qs+
   (sub?'<div class="qcard res" style="margin-top:12px"><p><span class="num big">'+ok+'</span> / '+r.q.length+'</p>'+(ok<r.q.length&&!RX.exp?'<button type="button" data-ls="rexplain"'+(RX.busy?' disabled':'')+'>'+(RX.busy?x.explaining:x.explain)+'</button>':'')+(RX.emsg?'<p class="sp-status">'+esc(RX.emsg)+'</p>':'')+'</div><div class="qnav"><button type="button" class="ghost" data-ls="rlist">'+x.back+'</button><button type="button" data-ls="markR">'+x.markR+'</button></div>':
   '<div class="qnav"><button type="button" class="ghost" data-ls="rlist">'+x.back+'</button><button type="button" data-ls="rsubmit">'+x.submit+'</button></div>')+'</div></div>';
}
// helpers

/* chạm từ để tra nghĩa */
const isSaved=w=>W().some(z=>z.word.toLowerCase()===w.toLowerCase());
function tapText(p){
  return String(p).split(/(?<=[.!?])\s+/).map(sen=>'<span class="ts">'+sen.split(/(\s+)/).map(tk=>{
    const m=tk.match(/^([^A-Za-z]*)([A-Za-z][A-Za-z'’-]*)(.*)$/);if(!m)return esc(tk);
    return esc(m[1])+'<span class="tw'+(isSaved(m[2])?' sv':'')+'" role="button" tabindex="0">'+esc(m[2])+'</span>'+esc(m[3]);
  }).join('')+'</span>').join(' ');
}
const LK={};let TW=null;
function deckMeaning(w){const lw=w.toLowerCase();for(const dk of D.vocab)for(const it of dk.words)if(it[0].toLowerCase()===lw)return it[1];const m=W().find(z=>z.word.toLowerCase()===lw);return m?m.meaning:''}
function sheet(){
  let el=$('twSheet');if(!el){el=document.createElement('div');el.id='twSheet';el.className='twsheet';document.body.appendChild(el)}
  if(!TW){el.classList.remove('on');el.innerHTML='';return}
  const x=t();el.classList.add('on');
  el.innerHTML='<div class="twbox"><div class="twhead"><b class="fword" style="font-size:26px;margin:0">'+esc(TW.base||TW.word)+'</b>'+(A.ipaHTML?A.ipaHTML(TW.base||TW.word):'')+(TW.pos?'<span class="lnum">'+esc(TW.pos)+'</span>':'')+'<button type="button" class="ghost mini" data-tws="say">'+x.play+'</button></div>'+
   '<p class="note" style="margin:6px 0 10px">'+esc(TW.sent)+'</p>'+(TW.busy?'<p>'+x.lookup+'</p>':'')+(TW.msg?'<p class="sp-status">'+esc(TW.msg)+'</p>':'')+
   '<input id="twMean" class="gapin" style="width:100%" placeholder="'+x.meanPh+'" value="'+esc(TW.meaning||'')+'">'+
   '<div class="qnav"><button type="button" class="ghost" data-tws="close">'+x.close+'</button>'+(TW.saved?'<button type="button" disabled>'+x.saved+'</button>':'<button type="button" data-tws="save">'+x.save+'</button>')+'</div></div>';
}
async function lookup(word,sent){
  const x=t();TW={word,sent,base:'',meaning:deckMeaning(word),busy:false,msg:'',saved:isSaved(word)};
  if(TW.saved)TW.msg=x.have;
  const key=word.toLowerCase()+'|'+sent;
  if(LK[key]){Object.assign(TW,LK[key]);sheet();return}
  if(TW.meaning){sheet();return}
  if(!A.gem||!A.S.ai||!A.S.ai.key){TW.msg=x.needKeyW;sheet();return}
  TW.busy=true;sheet();const me=TW;
  try{
    const raw=await A.gem([{role:'user',parts:[{text:'Word: "'+word+'"\nSentence: "'+sent+'"'}]}],'You help a Vietnamese learner of English (CEFR A2 to B1). Give the meaning of the word AS USED in the sentence. Respond ONLY with JSON: {"base": string (dictionary form, e.g. "children" -> "child", "went" -> "go"; keep phrasal verbs if the sentence uses one), "pos": string (noun, verb, adjective, adverb, phrase...), "meaning": string (short Vietnamese meaning, max 8 words)}.');
    const j=JSON.parse((String(raw).match(/\{[\s\S]*\}/)||[raw])[0]);
    LK[key]={base:String(j.base||word),pos:String(j.pos||''),meaning:String(j.meaning||'')};
    if(TW===me){Object.assign(TW,LK[key]);TW.busy=false;TW.saved=isSaved(TW.base);if(TW.saved)TW.msg=x.have}
  }catch(e){if(TW===me){TW.busy=false;TW.msg=x.needKeyW}}
  if(TW===me)sheet();
}
function saveWord(){
  const x=t(),r=allRead().find(z=>z.id===(RX&&RX.id));const mean=($('twMean')||{}).value||'';const w=(TW.base||TW.word).trim();
  if(isSaved(w)){TW.saved=true;TW.msg=x.have;sheet();return}
  W().push({word:w,meaning:mean.trim(),ex:TW.sent,from:'read',topic:r?r.title:'Reading',date:today(),box:0,due:today()});A.save();
  TW.saved=true;TW.msg='';sheet();const me=TW;setTimeout(()=>{if(TW===me){TW=null;sheet()}},1200);document.querySelectorAll('#readRoot .tw').forEach(s=>{if(s.textContent.toLowerCase()===TW.word.toLowerCase())s.classList.add('sv')});
}
document.addEventListener('click',e=>{
  if(TW&&e.target.closest('[data-v],[data-ls="markR"]')){TW=null;sheet()}
  const w=e.target.closest('#readRoot .tw');
  if(w){lookup(w.textContent,(w.closest('.ts')||w).textContent.trim());return}
  const b=e.target.closest('[data-tws]');if(!b||!TW)return;
  const k=b.dataset.tws;
  if(k==='close'){TW=null;sheet()}else if(k==='save')saveWord();else if(k==='say')say(TW.base||TW.word,0.85);
});
/* AI giải thích câu sai */
function expHTML(k){
  const e=RX&&RX.exp&&RX.exp[k];if(!e)return '';const x=t();
  return '<div class="fb rexp"><b>'+x.why+'</b><p>'+esc(e.why)+'</p>'+(e.quote?'<b>'+x.evidence+'</b><p><i>"'+esc(e.quote)+'"</i></p>':'')+
   ((e.para||[]).length?'<b>'+x.para+'</b><p>'+e.para.map(p=>esc(p.q)+' → <strong>'+esc(p.t)+'</strong>').join('<br>')+'</p>':'')+(e.tip?'<p><span>'+esc(e.tip)+'</span></p>':'')+'</div>';
}
async function explain(){
  const x=t(),r=allRead().find(z=>z.id===RX.id);
  if(!A.gem||!A.S.ai||!A.S.ai.key){RX.emsg=x.aiNeed;drawRead();return}
  const wrong=r.q.map((q,k)=>({q,k,a:RX.a[k]})).filter(o=>o.q[0]==='tf'?o.a!==o.q[2]:norm(o.a||'')!==norm(o.q[2]));
  if(!wrong.length){RX.emsg=x.allRight;drawRead();return}
  RX.busy=true;RX.emsg='';drawRead();
  const fb=A.S.lang==='en'?'English':'Vietnamese';
  const list=wrong.map(o=>'Question '+(o.k+1)+' ('+(o.q[0]==='tf'?'True/False/Not Given':'gap fill, one word')+'): '+o.q[1]+'\nLearner answered: '+(o.a?(o.q[0]==='tf'?({T:'True',F:'False',NG:'Not Given'}[o.a]):o.a):'(no answer)')+'\nCorrect answer: '+(o.q[0]==='tf'?({T:'True',F:'False',NG:'Not Given'}[o.q[2]]):o.q[2])).join('\n\n');
  try{
    const raw=await A.gem([{role:'user',parts:[{text:'TEXT:\n'+r.text.join('\n\n')+'\n\nMISTAKES:\n'+list}]}],'You are a patient IELTS Reading teacher for a Vietnamese learner at CEFR A2 to B1. For each mistake, explain clearly and simply why the correct answer is right and why the learner\'s answer is wrong (for Not Given, explain what the text does NOT say; for False, show the contradiction; for gap fill, explain the grammar/word form needed). Respond ONLY with JSON: {"items":[{"n": number (question number), "why": string (2 to 4 short sentences in '+fb+'), "quote": string (the exact sentence from the text that gives the answer, or "" for Not Given), "para": [{"q": string (words in the question), "t": string (matching words in the text)}] (0 to 3 paraphrase pairs, in English), "tip": string (one short strategy tip in '+fb+')}]}.');
    const j=JSON.parse((String(raw).match(/\{[\s\S]*\}/)||[raw])[0]);RX.exp={};
    (j.items||[]).forEach(it=>{const k=Number(it.n)-1;if(k>=0&&k<r.q.length)RX.exp[k]={why:String(it.why||''),quote:String(it.quote||''),para:Array.isArray(it.para)?it.para:[],tip:String(it.tip||'')}});
  }catch(e){RX.emsg=e&&e.message==='LIMIT'?x.aiFail:x.aiFail}
  RX.busy=false;drawRead();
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
  if(b.dataset.dict){startDict(b.dataset.dict);drawListen();return}
  if(b.dataset.deck){deckLearn(b.dataset.deck);drawVocab();return}
  if(b.dataset.read){RX={id:b.dataset.read,a:{},sub:false};drawRead();window.scrollTo(0,0);return}
  if(b.dataset.tf){const [k,v]=b.dataset.tf.split('|');RX.a[k]=v;drawRead();return}
  if(b.dataset.sayw){const w=VX.list[VX.i];say(b.dataset.sayw==='w'?w.word:w.ex,0.85);return}
  const k=b.dataset.ls;
  if(k==='play'||k==='slow'){say(DX.lines[DX.i],k==='slow'?0.6:0.85)}
  else if(k==='dcheck'){DX.typed=$('dIn').value;const line=DX.lines[DX.i],r=diff(line,DX.typed);DX.res[DX.i]=r.html;DX.score.ok+=r.ok;DX.score.total+=r.total;DX.checked=true;
    const perfect=r.ok===r.total&&!r.extra,w=WR(),at=w.findIndex(z=>z.text===line);
    if(!perfect){DX.wrong.push(DX.i);if(at<0)w.push({text:line,date:today()});LS().wrong=w.slice(-60)}else if(at>=0&&DX.review)w.splice(at,1);
    A.save();drawListen()}
  else if(k==='dnext'){DX.i++;DX.checked=false;DX.typed='';if(DX.i>=DX.lines.length){if(DX.full){const pct=Math.round(100*DX.score.ok/Math.max(1,DX.score.total));const p=LS().d[DX.id];LS().d[DX.id]={best:Math.max(pct,p?p.best:0),date:today()};A.save()}A.autoDone('listen')}drawListen();if(DX.i<DX.lines.length)setTimeout(()=>{const i=$('dIn');i&&i.focus()},50)}
  else if(k==='dlist'){DX=null;drawListen()}
  else if(k==='dwrong'){startReview(WR().map(z=>z.text).slice(-10));drawListen()}
  else if(k==='dredo'){startReview(DX.wrong.map(i=>DX.lines[i]));drawListen()}
  else if(k==='markL'){A.autoDone('listen');DX=null;drawListen()}
  else if(k==='vstart'){VX={list:dueList().slice(0,20),i:0,show:false};drawVocab()}
  else if(k==='vshow'){VX.show=true;drawVocab()}
  else if(k==='vyes'||k==='vno'){const w=VX.list[VX.i];w.box=k==='vyes'?Math.min((w.box||0)+1,5):0;w.due=addDays(k==='vyes'?GAP[w.box]:0);if(k==='vno')VX.list.push(w);VX.i++;VX.show=false;A.save();if(VX.i>=VX.list.length)A.autoDone('vocab');drawVocab()}
  else if(k==='vhome'){VX=null;drawVocab()}
  else if(k==='markV'){A.autoDone('vocab');VX=null;drawVocab()}
  else if(k==='rsubmit'){document.querySelectorAll('[data-gap]').forEach(i=>RX.a[i.dataset.gap]=i.value);RX.sub=true;drawRead();A.autoDone('read')}
  else if(k==='rexplain')explain();
  else if(k==='vgrp'){const g=b.dataset.g;const list=W().filter(w=>grpKey(w)===g);if(list.length){VX={list:list.slice(0,30),i:0,show:false};drawVocab()}}
  else if(k==='rlist'){RX=null;TW=null;sheet();drawRead()}
  else if(k==='markR'){A.autoDone('read');RX=null;drawRead()}
  else if(k==='aiD')aiMake('d');
  else if(k==='aiR')aiMake('r');
});
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.gap!=null&&RX)RX.a[e.target.dataset.gap]=e.target.value});
const prev=A.onRender;A.onRender=()=>{prev&&prev();if(!(DX&&DX.id))drawListen();if(!VX&&!A.vtBusy)drawVocab();if(!(RX&&RX.id))drawRead()};
A.vocab={W,grpKey,draw:()=>{VX=null;drawVocab()},last:()=>VX?VX.list.slice():[]};
document.addEventListener('click',e=>{const v=e.target.closest('[data-v]');if(v&&v.dataset.v==='vocab'&&!VX&&!A.vtBusy)drawVocab()});
drawAll();
})();
