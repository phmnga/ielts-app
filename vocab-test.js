/* Kiểm tra từ vựng sau khi học: nối từ, chọn nghĩa, điền từ vào câu, nói một câu có từ (AI chấm). */
(function(){
const A=window.APP;if(!A||!A.vocab)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>A.ymd(new Date());
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const TX={
 vi:{title:'Kiểm tra từ vựng',match:'Nối từ với nghĩa',matchD:'Chạm một từ, rồi chạm nghĩa của nó.',mcq:'Chọn nghĩa đúng',mcqW:'Chọn từ đúng với nghĩa',fill:'Điền từ vào chỗ trống',fillD:'Gõ từ còn thiếu (chữ cái đầu đã cho).',speak:'Nói một câu có từ này',speakD:'Bấm micro và nói một câu của bạn có dùng từ này, hoặc gõ câu vào ô.',
  check:'Kiểm tra',next:'Tiếp',right:'Đúng rồi!',wrong:'Chưa đúng. Đáp án: ',mic:'Nói',stop:'Dừng',grading:'AI đang chấm câu...',skip:'Bỏ qua',
  res:'Kết quả',again:'Làm lại bài kiểm tra',back:'Về Từ vựng',redo:'Các từ cần ôn lại (đã đưa vào danh sách ôn hôm nay):',allGood:'Bạn nhớ hết rồi, tuyệt!',need:'Cần ít nhất 4 từ đã học để kiểm tra.',noAI:'Chưa có AI nên chỉ kiểm tra câu có chứa từ. Thêm API key ở tab Nói để AI sửa câu.',better:'Câu tốt hơn: ',step:(i,n)=>'Câu '+i+' / '+n},
 en:{title:'Vocabulary test',match:'Match words and meanings',matchD:'Tap a word, then tap its meaning.',mcq:'Choose the right meaning',mcqW:'Choose the word for this meaning',fill:'Fill in the gap',fillD:'Type the missing word (first letter given).',speak:'Say a sentence with this word',speakD:'Tap the mic and say your own sentence using the word, or type it.',
  check:'Check',next:'Next',right:'Correct!',wrong:'Not quite. Answer: ',mic:'Speak',stop:'Stop',grading:'AI is checking...',skip:'Skip',
  res:'Results',again:'Take the test again',back:'Back to Vocabulary',redo:'Words to review again (added to today\'s review):',allGood:'You remember them all, great!',need:'You need at least 4 learned words.',noAI:'No AI connected, so only checking that the sentence uses the word. Add your key in the Speaking tab for corrections.',better:'Better: ',step:(i,n)=>'Question '+i+' of '+n}
};
const t=()=>TX[A.S.lang==='en'?'en':'vi'];
let Q=null;

function pool(src){
  const W=A.vocab.W().filter(w=>w&&w.word&&w.meaning);
  if(src==='all')return W.filter(w=>(w.box||0)>=1||w.deck||w.from);
  if(src==='last')return A.vocab.last();
  if(src.startsWith('deck:')){const id=src.slice(5);return W.filter(w=>w.deck===id)}
  if(src.startsWith('grp:')){const g=src.slice(4);return W.filter(w=>A.vocab.grpKey(w)===g)}
  return W;
}
const gapOf=w=>{if(!w.ex)return null;const re=new RegExp('\\b'+w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');return re.test(w.ex)?w.ex.replace(re,'_____'):null};
function start(src){
  let P=pool(src);const seen=new Set();P=P.filter(w=>{const k=w.word.toLowerCase();if(seen.has(k))return false;seen.add(k);return true});
  if(P.length<4){Q={err:t().need};A.vtBusy=true;draw();return}
  // ưu tiên từ đang yếu (box thấp)
  P=shuf(P).sort((a,b)=>(a.box||0)-(b.box||0)).slice(0,8);P=shuf(P);
  const all=A.vocab.W().filter(w=>w.meaning);
  const items=[];
  const mw=P.slice(0,Math.min(5,P.length));items.push({type:'match',words:mw,left:shuf(mw),right:shuf(mw),done:{},pick:null,bad:{}});
  P.forEach((w,i)=>{
    const g=gapOf(w);
    if(g&&i%2===0)items.push({type:'fill',w,gap:g});
    else{const other=shuf(all.filter(z=>z.word.toLowerCase()!==w.word.toLowerCase())).slice(0,3);
      const rev=i%3===2;items.push({type:rev?'mcqW':'mcq',w,opts:shuf([w,...other])})}
  });
  shuf(P).slice(0,2).forEach(w=>items.push({type:'speak',w}));
  Q={src,words:P,items,i:0,miss:{},ok:0,total:0,ans:null};A.vtBusy=true;draw();
}
function miss(w){Q.miss[w.word.toLowerCase()]=w}
function draw(){
  const r=$('vocabRoot');if(!r||!Q)return;const x=t();
  if(Q.err){r.innerHTML='<div class="sp-head"><h2>'+x.title+'</h2></div><p class="sp-status">'+esc(Q.err)+'</p><div class="qnav"><button type="button" class="ghost" data-vq="back">'+x.back+'</button></div>';return}
  const n=Q.items.length;
  if(Q.i>=n)return result();
  const it=Q.items[Q.i];
  let h='<div class="sp-head"><h2>'+x.title+'</h2><button type="button" class="ghost mini" data-vq="back">'+x.back+'</button></div><p class="sub">'+x.step(Q.i+1,n)+'</p><div class="qbar"><i style="width:'+(100*Q.i/n)+'%"></i></div><div class="qcard">';
  if(it.type==='match'){
    h+='<h3>'+x.match+'</h3><p class="note" style="margin-top:0">'+x.matchD+'</p><div class="vmatch"><div>'+it.left.map((w,k)=>'<button type="button" class="vm'+(it.done[w.word]?' ok':'')+(it.pick===k?' sel':'')+'" data-vm="L'+k+'"'+(it.done[w.word]?' disabled':'')+'>'+esc(w.word)+'</button>').join('')+'</div><div>'+
     it.right.map((w,k)=>'<button type="button" class="vm'+(it.done[w.word]?' ok':'')+(it.flash===k?' bad':'')+'" data-vm="R'+k+'"'+(it.done[w.word]?' disabled':'')+'>'+esc(w.meaning)+'</button>').join('')+'</div></div>';
    const fin=Object.keys(it.done).length===it.words.length;
    h+='</div><div class="qnav"><span></span>'+(fin?'<button type="button" data-vq="next">'+x.next+'</button>':'')+'</div>';
  }else if(it.type==='mcq'||it.type==='mcqW'){
    const q=it.type==='mcq'?'<p class="fword">'+esc(it.w.word)+'</p>'+(A.ipaHTML?'<div class="ipaRow">'+A.ipaHTML(it.w.word)+'</div>':''):'<p class="fmean" style="font-size:20px">'+esc(it.w.meaning)+'</p>';
    h+='<h3>'+(it.type==='mcq'?x.mcq:x.mcqW)+'</h3>'+q+'<div class="vopts">'+it.opts.map((o,k)=>{const ok=o.word===it.w.word;return '<button type="button" class="tfb'+(Q.ans!=null&&ok?' right':'')+(Q.ans===k&&!ok?' bad':'')+'" data-vo="'+k+'"'+(Q.ans!=null?' disabled':'')+'>'+esc(it.type==='mcq'?o.meaning:o.word)+'</button>'}).join('')+'</div>';
    if(Q.ans!=null)h+='<p class="note">'+(it.opts[Q.ans].word===it.w.word?'✓ '+x.right:'✗ '+x.wrong+esc(it.type==='mcq'?it.w.meaning:it.w.word))+(it.w.ex?'<br><i>'+esc(it.w.ex)+'</i>':'')+'</p>';
    h+='</div><div class="qnav"><span></span>'+(Q.ans!=null?'<button type="button" data-vq="next">'+x.next+'</button>':'')+'</div>';
  }else if(it.type==='fill'){
    h+='<h3>'+x.fill+'</h3><p class="note" style="margin-top:0">'+x.fillD+'</p><p class="fex" style="font-size:19px">'+esc(it.gap)+'</p><p class="note">('+esc(it.w.meaning)+')</p>'+
     '<input id="vqIn" class="gapin'+(Q.ans!=null?(Q.ans?' right':' bad'):'')+'" style="width:100%" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="'+esc(it.w.word.charAt(0))+'..." value="'+esc(it.typed||'')+'"'+(Q.ans!=null?' disabled':'')+'>';
    if(Q.ans!=null)h+='<p class="note">'+(Q.ans?'✓ '+x.right:'✗ '+x.wrong+esc(it.w.word))+'</p>';
    h+='</div><div class="qnav"><span></span>'+(Q.ans!=null?'<button type="button" data-vq="next">'+x.next+'</button>':'<button type="button" data-vq="fillcheck">'+x.check+'</button>')+'</div>';
  }else if(it.type==='speak'){
    h+='<h3>'+x.speak+'</h3><p class="fword">'+esc(it.w.word)+'</p>'+(A.ipaHTML?'<div class="ipaRow">'+A.ipaHTML(it.w.word)+'</div>':'')+'<p class="note" style="margin-top:0">'+esc(it.w.meaning)+'</p><p class="note">'+x.speakD+'</p>'+
     '<textarea id="vqSay" rows="2" placeholder="I ...">'+esc(it.said||'')+'</textarea>'+
     (Q.busy?'<p>'+x.grading+'</p>':'')+(it.fb?'<div class="fb" style="text-align:left">'+(it.fb.ok?'<b>✓ '+x.right+'</b>':'<b>✗</b>')+'<p>'+esc(it.fb.comment||'')+'</p>'+(it.fb.better?'<p>'+x.better+'<strong>'+esc(it.fb.better)+'</strong></p>':'')+'</div>':'');
    h+='</div><div class="qnav">'+(it.fb?'<span></span><button type="button" data-vq="next">'+x.next+'</button>':
      (SR?'<button type="button" class="ghost" data-vq="mic">'+(Q.rec?'■ '+x.stop:'🎤 '+x.mic)+'</button>':'<span></span>')+'<button type="button" data-vq="saycheck"'+(Q.busy?' disabled':'')+'>'+x.check+'</button>')+'</div>';
    if(!A.S.ai||!A.S.ai.key)h+='<p class="note">'+x.noAI+'</p>';
  }
  r.innerHTML=h;
  const inp=$('vqIn');if(inp&&Q.ans==null){inp.focus();inp.onkeydown=e=>{if(e.key==='Enter')act('fillcheck')}}
}
function result(){
  const x=t(),r=$('vocabRoot'),pct=Math.round(100*Q.ok/Math.max(1,Q.total)),ms=Object.values(Q.miss);
  if(!Q.saved){Q.saved=true;ms.forEach(w=>{w.box=0;w.due=today()});
    A.S.vtest=(Array.isArray(A.S.vtest)?A.S.vtest:[]).concat([{date:today(),n:Q.words.length,pct}]).slice(-30);A.save();
    if(A.autoDone)A.autoDone('vocab')}
  r.innerHTML='<div class="sp-head"><h2>'+x.res+'</h2></div><div class="qcard res"><p><span class="num big">'+pct+'%</span></p><p>'+Q.ok+' / '+Q.total+'</p>'+
   (ms.length?'<p style="text-align:left">'+x.redo+'</p><ul style="text-align:left">'+ms.map(w=>'<li><b>'+esc(w.word)+'</b>: '+esc(w.meaning)+'</li>').join('')+'</ul>':'<p>'+x.allGood+'</p>')+
   '<div class="qnav"><button type="button" class="ghost" data-vq="back">'+x.back+'</button><button type="button" data-vq="again">'+x.again+'</button></div></div>';
}
function stopRec(){if(Q&&Q.rec){const r=Q.rec;Q.rec=null;try{r.stop()}catch(e){}}}
function mic(){
  if(Q.rec){stopRec();draw();return}
  const it=Q.items[Q.i];const r=new SR();r.lang='en-US';r.interimResults=true;r.continuous=false;
  r.onresult=e=>{let s='';for(let i=0;i<e.results.length;i++)s+=e.results[i][0].transcript;it.said=s.trim();const b=$('vqSay');if(b)b.value=it.said};
  r.onend=()=>{if(Q&&Q.rec===r){Q.rec=null;draw()}};
  try{speechSynthesis.cancel()}catch(e){}
  Q.rec=r;try{r.start()}catch(e){Q.rec=null}draw();
}
async function sayCheck(){
  const it=Q.items[Q.i],x=t();stopRec();const txt=(($('vqSay')||{}).value||'').trim();it.said=txt;if(!txt)return;
  const has=new RegExp('\\b'+it.w.word.split(' ')[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(txt);
  Q.total++;
  if(!A.gem||!A.S.ai||!A.S.ai.key){it.fb={ok:has,comment:has?'':x.wrong+it.w.word};if(has)Q.ok++;else miss(it.w);draw();return}
  Q.busy=true;draw();
  const fb=A.S.lang==='en'?'English':'Vietnamese';
  try{
    const raw=await A.gem([{role:'user',parts:[{text:'Target word: "'+it.w.word+'" (meaning: '+it.w.meaning+')\nLearner sentence: "'+txt+'"'}]}],'You check whether a Vietnamese learner of English (CEFR A2 to B1) used the target word (or a correct form of it) correctly and naturally in their own sentence. Ignore punctuation and capitals (it may come from speech recognition). Respond ONLY with JSON: {"ok": boolean (true if the word is used with the right meaning and the sentence is understandable, small grammar slips allowed), "comment": string (1 short sentence in '+fb+': praise or what is wrong), "better": string (a corrected or more natural version of their sentence, keep their idea)}.');
    const j=JSON.parse((String(raw).match(/\{[\s\S]*\}/)||[raw])[0]);
    it.fb={ok:!!j.ok,comment:String(j.comment||''),better:String(j.better||'')};
  }catch(e){it.fb={ok:has,comment:has?'':x.wrong+it.w.word}}
  if(it.fb.ok)Q.ok++;else miss(it.w);
  Q.busy=false;draw();
}
function act(k,b){
  const it=Q&&Q.items?Q.items[Q.i]:null;
  if(k==='back'){stopRec();Q=null;A.vtBusy=false;A.vocab.draw();return}
  if(k==='again'){const s=Q.src;Q=null;start(s);return}
  if(k==='next'){Q.i++;Q.ans=null;draw();window.scrollTo(0,0);return}
  if(k==='fillcheck'){const v=(($('vqIn')||{}).value||'').trim();it.typed=v;const ok=v.toLowerCase().replace(/[^a-z' -]/g,'')===it.w.word.toLowerCase();Q.ans=ok;Q.total++;if(ok)Q.ok++;else miss(it.w);draw();return}
  if(k==='mic'){mic();return}
  if(k==='saycheck'){sayCheck();return}
}
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-vt]');
  if(s&&s.closest('#vocabRoot')){start(s.dataset.vt);window.scrollTo(0,0);return}
  if(!Q||!e.target.closest('#vocabRoot'))return;
  const b=e.target.closest('[data-vq],[data-vm],[data-vo]');if(!b||b.disabled)return;
  if(b.dataset.vq)return act(b.dataset.vq,b);
  const it=Q.items[Q.i];
  if(b.dataset.vo!=null){Q.ans=+b.dataset.vo;Q.total++;if(it.opts[Q.ans].word===it.w.word)Q.ok++;else miss(it.w);draw();return}
  if(b.dataset.vm){
    const side=b.dataset.vm[0],k=+b.dataset.vm.slice(1);it.flash=null;
    if(side==='L'){it.pick=k;draw();return}
    if(it.pick==null)return;
    const L=it.left[it.pick],R=it.right[k];
    if(L.word===R.word){it.done[L.word]=1;it.pick=null;if(!it.bad[L.word]){Q.ok++}Q.total++;}
    else{if(!it.bad[L.word]){it.bad[L.word]=1;miss(L)}it.flash=k}
    draw();
  }
});
})();
