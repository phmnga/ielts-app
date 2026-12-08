/* Phiên âm IPA + phát âm thật (từ điển miễn phí dictionaryapi.dev) và công cụ Tra cứu từ bằng AI. */
(function(){
const A=window.APP;if(!A)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CK='nga-ipa-v1';
let C={};try{C=JSON.parse(localStorage.getItem(CK)||'{}')}catch(e){}
const saveC=()=>{try{localStorage.setItem(CK,JSON.stringify(C))}catch(e){}};
const pend={};
async function one(w){
  w=w.toLowerCase();if(C[w]!==undefined)return C[w];if(pend[w])return pend[w];
  pend[w]=(async()=>{
    try{const r=await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(w));
      if(r.status===404){C[w]={i:'',a:''};saveC();return C[w]}
      if(!r.ok)return {i:'',a:''};
      const j=await r.json();const ph=(j[0]&&j[0].phonetics)||[];
      const uk=ph.find(p=>p.audio&&/-uk\./.test(p.audio))||ph.find(p=>p.audio)||{};
      const txt=(j[0]&&j[0].phonetic)||(ph.find(p=>p.text)||{}).text||'';
      C[w]={i:txt.replace(/^\/|\/$/g,''),a:uk.audio||''};saveC();return C[w];
    }catch(e){return {i:'',a:''}}finally{delete pend[w]}
  })();
  return pend[w];
}
/* cụm từ: tra từng từ rồi ghép */
const LOC={};Object.entries(Object.assign({},window.IPA_DATA||{},window.IPA_MORE||{})).forEach(([k,v])=>{LOC[k.toLowerCase()]=v});
async function ipa(text){
  const k0=String(text||'').toLowerCase().trim();
  if(LOC[k0]){const a=k0.includes(' ')?{a:''}:await one(k0).catch(()=>({a:''}));return {i:LOC[k0],a:a.a||''}}
  const t=String(text||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z' -]/g,' ').trim();if(!t)return {i:'',a:''};
  const parts=t.split(/\s+/).filter(Boolean).slice(0,5);
  if(parts.length===1)return one(parts[0]);
  const rs=await Promise.all(parts.map(one));
  if(rs.some(r=>!r.i))return {i:'',a:''};
  return {i:rs.map(r=>r.i).join(' '),a:''};
}
A.ipa=ipa;
function fill(){
  document.querySelectorAll('[data-ipa]:not([data-ipa-done])').forEach(el=>{
    el.setAttribute('data-ipa-done','1');const w=el.getAttribute('data-ipa');
    ipa(w).then(r=>{if(r.i)el.textContent='/'+r.i+'/';if(r.a){const b=el.nextElementSibling;if(b&&b.matches('[data-aud]'))b.dataset.src=r.a}});
  });
}
let ft=null;new MutationObserver(()=>{clearTimeout(ft);ft=setTimeout(fill,60)}).observe(document.body,{childList:true,subtree:true});
/* nút phát âm: ưu tiên file ghi âm thật, không có thì dùng giọng máy */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-aud]');if(!b)return;e.preventDefault();e.stopPropagation();
  const w=b.dataset.aud;
  const tts=()=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w);u.lang='en-GB';u.rate=0.85;const v=speechSynthesis.getVoices().find(v=>/en-GB/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}};
  const go=src=>{if(!src)return tts();const a=new Audio(src);a.play().catch(tts)};
  if(b.dataset.src)go(b.dataset.src);else ipa(w).then(r=>go(r.a));
},true);
A.ipaHTML=w=>'<span class="ipa" data-ipa="'+esc(w)+'"></span><button type="button" class="ghost mini" data-aud="'+esc(w)+'" aria-label="Nghe">🔊</button>';

/* ---------- Tra cứu từ ---------- */
const TX={vi:{head:'Tra cứu từ',ph:'Gõ một từ tiếng Anh, ví dụ: increase',go:'Tra',busy:'AI đang tra...',need:'Cần API key Gemini ở tab Nói để tra bằng AI.',fail:'Chưa tra được, thử lại sau 1 phút.',mean:'Nghĩa',t1:'Dùng trong Writing Task 1',t2:'Dùng trong Writing Task 2',sp:'Dùng khi nói (Speaking)',col:'Cụm từ hay đi kèm',mis:'Lỗi hay gặp',fam:'Họ từ',save:'Lưu vào Từ vựng',saved:'Đã lưu',close:'Đóng'},
 en:{head:'Word lookup',ph:'Type an English word, e.g. increase',go:'Look up',busy:'Looking up...',need:'Add your Gemini key in the Speaking tab to use AI lookup.',fail:'Could not look it up, try again in a minute.',mean:'Meaning',t1:'In Writing Task 1',t2:'In Writing Task 2',sp:'In Speaking',col:'Common collocations',mis:'Common mistake',fam:'Word family',save:'Save to Vocabulary',saved:'Saved',close:'Close'}};
const t=()=>TX[A.S.lang==='en'?'en':'vi'];
let LK={q:'',busy:false,res:null,msg:''};
function lkHTML(){
  const x=t(),r=LK.res;
  let h='<div class="panel lkbox"><h3 style="margin-top:0">'+x.head+'</h3><form id="lkForm" class="lkform"><input id="lkIn" class="gapin" placeholder="'+x.ph+'" value="'+esc(LK.q)+'" autocapitalize="off" autocomplete="off" spellcheck="false"><button type="submit"'+(LK.busy?' disabled':'')+'>'+(LK.busy?x.busy:x.go)+'</button></form>';
  if(LK.msg)h+='<p class="sp-status">'+esc(LK.msg)+'</p>';
  if(r){
    const sec=(k,v)=>v?'<p><b>'+x[k]+':</b> '+esc(v)+'</p>':'';
    h+='<div class="lkres"><div class="twhead"><b class="fword" style="font-size:28px;margin:0">'+esc(r.word)+'</b>'+A.ipaHTML(r.word)+(r.pos?'<span class="lnum">'+esc(r.pos)+'</span>':'')+(r.level?'<span class="lnum">'+esc(r.level)+'</span>':'')+'</div>'+
     sec('mean',r.meaning)+sec('fam',r.family)+((r.collocations||[]).length?'<p><b>'+x.col+':</b> '+r.collocations.map(esc).join(', ')+'</p>':'')+
     sec('t1',r.task1)+sec('t2',r.task2)+sec('sp',r.speaking)+sec('mis',r.mistake)+
     '<div class="qnav"><button type="button" class="ghost" data-lk="close">'+x.close+'</button>'+(LK.saved?'<button type="button" disabled>'+x.saved+'</button>':'<button type="button" data-lk="save">'+x.save+'</button>')+'</div></div>';
  }
  return h+'</div>';
}
function mount(){
  const root=$('vocabRoot');if(!root)return;let b=$('lkWrap');
  if(!b){b=document.createElement('div');b.id='lkWrap';root.parentNode.insertBefore(b,root)}
  const busy=A.vtBusy||document.querySelector('#vocabRoot .flash');
  b.style.display=busy?'none':'';
  if(!b.contains(document.activeElement))b.innerHTML=lkHTML();
}
async function look(q){
  const x=t();LK={q,busy:true,res:null,msg:''};mount();
  if(!A.gem||!A.S.ai||!A.S.ai.key){LK.busy=false;LK.msg=x.need;mount();return}
  const fb=A.S.lang==='en'?'English':'Vietnamese';
  try{
    const raw=await A.gem([{role:'user',parts:[{text:'Word: "'+q+'"'}]}],'You are an IELTS vocabulary coach for a Vietnamese learner at CEFR A2 to B1 aiming for IELTS 6.5. Respond ONLY with JSON: {"word": string (dictionary form; fix spelling if needed), "pos": string, "level": string (CEFR like B1), "meaning": string (short meaning in '+fb+'), "family": string (word family, e.g. "increase (v/n), increasing (adj)"), "collocations": [string] (3 to 5 common collocations), "task1": string (one natural example sentence for Writing Task 1, or "" if not useful there), "task2": string (one example sentence for Writing Task 2, or ""), "speaking": string (one natural spoken example), "mistake": string (one common mistake Vietnamese learners make with this word and the fix, in '+fb+')}.');
    LK.res=JSON.parse((String(raw).match(/\{[\s\S]*\}/)||[raw])[0]);
  }catch(e){LK.msg=e&&e.message==='LIMIT'?x.fail:x.fail}
  LK.busy=false;mount();
}
document.addEventListener('submit',e=>{if(e.target.id!=='lkForm')return;e.preventDefault();const q=($('lkIn').value||'').trim();if(q){document.activeElement.blur();look(q)}});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-lk]');if(!b)return;
  if(b.dataset.lk==='close'){LK={q:'',busy:false,res:null,msg:''};mount()}
  else if(b.dataset.lk==='save'&&LK.res){const r=LK.res;const W=A.S.words||(A.S.words=[]);
    if(!W.some(w=>w.word.toLowerCase()===String(r.word).toLowerCase()))W.push({word:String(r.word),meaning:String(r.meaning||''),ex:String(r.task2||r.speaking||r.task1||''),from:'lookup',topic:A.S.lang==='en'?'Looked up':'Từ tra cứu',date:A.ymd(new Date()),box:0,due:A.ymd(new Date())});
    LK.saved=true;A.save();mount();if(A.vocab)A.vocab.draw()}
});
const prev=A.onRender;A.onRender=()=>{if(prev)prev();mount()};
document.addEventListener('click',e=>{if(e.target.closest('#vocabRoot'))setTimeout(mount,0)});
mount();
})();
