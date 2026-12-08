/* Khóa ngữ pháp theo bậc CEFR, mỗi bài có lý thuyết và 3 mức kiểm tra. */
(function(){
const A=window.APP,G=window.GRAMMAR;if(!A||!G)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TX={vi:{title:'Khóa ngữ pháp',sub:G.length+' bài từ A1 đến B2. Mỗi bài: đọc lý thuyết ngắn, rồi làm kiểm tra Dễ, Vừa, Khó. Đạt 3/4 trở lên là qua mức đó.',rec:'Nên học trước (theo bài test ngữ pháp của bạn)',noTest:'Làm bài test ngữ pháp 10 phút ở trang Hôm nay để app gợi ý bài cần học.',lv:{A1:'A1 · Mới bắt đầu',A2:'A2 · Sơ cấp',B1:'B1 · Trung cấp',B2:'B2 · Trên trung cấp'},
  back:'Quay lại',theory:'Lý thuyết',test:'Kiểm tra',e:'Dễ',m:'Vừa',h:'Khó',submit:'Chấm điểm',again:'Làm lại',next:'Mức tiếp theo',right:'Đúng',wrong:'Chưa đúng. Đáp án: ',pass:'Qua mức này!',fail:'Đọc lại lý thuyết rồi thử lại nhé.',typeHint:'Gõ đáp án',best:'Tốt nhất',home:'Về danh sách bài',done:n=>n+'/3 mức',ai:'🤖 Bài mới (AI)',aiGo:'Tạo 6 câu mới',aiMore:'Tạo bộ câu khác',aiBusy:'AI đang soạn câu hỏi…',aiNeed:'Cần API key Gemini ở tab Nói để AI tạo bài.',aiFail:'Chưa tạo được, thử lại sau 1 phút.',aiNote:'AI soạn câu hỏi mới cho bài này mỗi lần bấm, nên bạn luyện bao nhiêu cũng được. Điểm phần này không tính vào qua mức.'},
 en:{title:'Grammar course',sub:G.length+' lessons from A1 to B2. Read the short theory, then take the Easy, Medium and Hard checks. Score 3/4 or more to pass a level.',rec:'Recommended first (from your grammar test)',noTest:'Take the 10-minute grammar test on the Today page to get recommendations.',lv:{A1:'A1 · Beginner',A2:'A2 · Elementary',B1:'B1 · Intermediate',B2:'B2 · Upper intermediate'},
  back:'Back',theory:'Theory',test:'Check',e:'Easy',m:'Medium',h:'Hard',submit:'Check answers',again:'Try again',next:'Next level',right:'Correct',wrong:'Not quite. Answer: ',pass:'Level passed!',fail:'Read the theory again and retry.',typeHint:'Type your answer',best:'Best',home:'Back to lessons',done:n=>n+'/3 levels',ai:'🤖 New (AI)',aiGo:'Make 6 new questions',aiMore:'Make another set',aiBusy:'AI is writing questions…',aiNeed:'Add your Gemini key in the Speaking tab first.',aiFail:'Could not create questions, try again in a minute.',aiNote:'AI writes fresh questions for this lesson each time. These scores do not count towards passing.'}};
const t=()=>TX[A.S.lang==='en'?'en':'vi'];
const ST=()=>{if(!A.S.gram||typeof A.S.gram!=='object')A.S.gram={};return A.S.gram};
const KEY={e:'easy',m:'mid',h:'hard'};
let X=null;const AIQ={};
async function aiGen(){
  const x=t(),L=G.find(g=>g.id===X.id);X.k='ai';X.a={};X.sub=false;X.msg='';
  if(!A.gem||!A.S.ai||!A.S.ai.key){X.msg=x.aiNeed;draw();return}
  X.busy=true;draw();
  try{
    const sys='You write grammar exercises for a Vietnamese learner of English (CEFR '+L.lv+'). Topic: '+L.en+'. Key points (Vietnamese): '+L.th.join(' | ')+'. Write 6 NEW questions, different from typical textbook examples: 4 multiple choice and 2 typed answers. Explanations ("why") must be short and in Vietnamese. Respond ONLY with JSON: {"q":[["mc","sentence with ___",["option A","option B","option C"],correctIndex0to2,"why"], ... ,["type","instruction and sentence with ___",["accepted answer 1","accepted answer 2"],"why"]]}. Every typed answer must be short (1 to 4 words) and unambiguous.';
    const raw=await A.gem([{role:'user',parts:[{text:'Create the 6 questions now. Random seed: '+Date.now()}]}],sys);
    const j=JSON.parse((String(raw).match(/\{[\s\S]*\}/)||[raw])[0]);
    const q=(j.q||[]).filter(z=>Array.isArray(z)&&(z[0]==='mc'?Array.isArray(z[2])&&z[2].length>=2&&Number.isInteger(z[3])&&z[3]>=0&&z[3]<z[2].length:z[0]==='type'&&Array.isArray(z[2])&&z[2].length)).map(z=>z[0]==='mc'?['mc',String(z[1]),z[2].map(String),z[3],String(z[4]||'')]:['type',String(z[1]),z[2].map(String),String(z[3]||'')]);
    if(q.length<3)throw new Error('BAD');
    AIQ[L.id]=q;
  }catch(e){X.msg=x.aiFail}
  X.busy=false;X.a={};X.sub=false;X.saved=false;draw();
}
const passed=(id,k)=>{const s=ST()[id];if(!s||s[k]==null)return false;const L=G.find(g=>g.id===id);return s[k]>=Math.ceil(L[KEY[k]].length*0.75)};
const nPass=id=>['e','m','h'].filter(k=>passed(id,k)).length;
const norm=s=>String(s||'').toLowerCase().replace(/[’`]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ').trim();
function card(L){const n=nPass(L.id),x=t();return '<button type="button" class="lcard'+(n?' got':'')+'" data-gl="'+L.id+'"><span class="lnum">'+L.lv+' · '+x.done(n)+'</span><b>'+esc(A.S.lang==='en'?L.en:L.title)+'</b><div class="bar"><i style="width:'+(100*n/3)+'%"></i></div></button>'}
function home(){
  const x=t(),g=A.S.grammar;
  let h='<div class="sp-head"><h2>'+x.title+'</h2><button type="button" class="ghost mini" data-v="today">'+x.back+'</button></div><p class="note" style="margin:0 0 14px">'+x.sub+'</p>';
  if(g&&Array.isArray(g.weak)&&g.weak.length){const rec=G.filter(L=>g.weak.includes(L.gt)&&nPass(L.id)<3).slice(0,4);if(rec.length)h+='<h3>'+x.rec+'</h3><div class="lgrid">'+rec.map(card).join('')+'</div>'}
  else if(!g)h+='<p class="sp-status">'+x.noTest+'</p>';
  ['A1','A2','B1','B2'].forEach(lv=>{h+='<h3 style="margin-top:18px">'+x.lv[lv]+'</h3><div class="lgrid">'+G.filter(L=>L.lv===lv).map(card).join('')+'</div>'});
  return h;
}
function lesson(){
  const x=t(),L=G.find(g=>g.id===X.id);
  let h='<div class="sp-head"><h2>'+esc(A.S.lang==='en'?L.en:L.title)+'</h2><button type="button" class="ghost mini" data-gx="home">'+x.home+'</button></div><p class="sub">'+L.lv+'</p>';
  h+='<div class="panel"><h3 style="margin-top:0">'+x.theory+'</h3><ul class="tiplist">'+L.th.map(s=>'<li>'+s+'</li>').join('')+'</ul></div>';
  h+='<div class="gtabs">'+['e','m','h'].map(k=>{const s=ST()[L.id]&&ST()[L.id][k];return '<button type="button" class="mini'+(X.k===k?' gon':' ghost')+'" data-gk="'+k+'">'+(passed(L.id,k)?'✓ ':'')+x[k]+(s!=null?' ('+s+'/'+L[KEY[k]].length+')':'')+'</button>'}).join('')+'<button type="button" class="mini'+(X.k==='ai'?' gon':' ghost')+'" data-gk="ai">'+x.ai+'</button></div>';
  if(X.k==='ai'&&!(AIQ[L.id]&&AIQ[L.id].length&&!X.busy)){
    return h+'<div class="panel" style="margin-top:12px"><p class="note">'+x.aiNote+'</p>'+(X.msg?'<p class="sp-status">'+esc(X.msg)+'</p>':'')+(X.busy?'<p class="sp-status">'+x.aiBusy+'</p>':'<div class="qnav"><span></span><button type="button" data-gx="aigen">'+x.aiGo+'</button></div>')+'</div>';
  }
  const Q=X.k==='ai'?AIQ[L.id]:L[KEY[X.k]];let ok=0;
  h+='<div class="panel" style="margin-top:12px">'+Q.map((q,i)=>{const a=X.a[i];let r=false;
    if(q[0]==='mc'){r=a===q[3];if(X.sub&&r)ok++;
      return '<div class="rq"><p><b>'+(i+1)+'.</b> '+esc(q[1])+'</p><div class="tfrow">'+q[2].map((o,j)=>'<button type="button" class="tfb'+(a===j?' sel':'')+(X.sub&&j===q[3]?' right':'')+(X.sub&&a===j&&j!==q[3]?' bad':'')+'" data-ga="'+i+'|'+j+'"'+(X.sub?' disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'+(X.sub?'<p class="note">'+(r?'✓ '+x.right:'✗ '+x.wrong+esc(q[2][q[3]]))+'. '+esc(q[4])+'</p>':'')+'</div>'}
    r=q[2].some(v=>norm(v)===norm(a));if(X.sub&&r)ok++;
    return '<div class="rq"><p><b>'+(i+1)+'.</b> '+esc(q[1])+'</p><input class="gapin'+(X.sub?(r?' right':' bad'):'')+'" style="width:100%" data-gt="'+i+'" placeholder="'+x.typeHint+'" value="'+esc(a||'')+'" autocapitalize="off" autocomplete="off" spellcheck="false"'+(X.sub?' disabled':'')+'>'+(X.sub?'<p class="note">'+(r?'✓ '+x.right:'✗ '+x.wrong+esc(q[2][0]))+'. '+esc(q[3])+'</p>':'')+'</div>'}).join('');
  if(X.sub){
    if(!X.saved&&X.k!=='ai'){X.saved=true;const s=ST()[L.id]=ST()[L.id]||{};s[X.k]=Math.max(ok,s[X.k]||0);A.save()}
    const pass=ok>=Math.ceil(Q.length*0.75);
    h+='<div class="qcard res" style="margin-top:12px"><p><span class="num big">'+ok+'</span> / '+Q.length+'</p><p>'+(pass?x.pass:x.fail)+'</p></div><div class="qnav"><button type="button" class="ghost" data-gx="again">'+x.again+'</button>'+(X.k==='ai'?'<button type="button" data-gx="aigen">'+x.aiMore+'</button>':pass&&X.k!=='h'?'<button type="button" data-gk="'+(X.k==='e'?'m':'h')+'">'+x.next+'</button>':'<button type="button" data-gx="home">'+x.home+'</button>')+'</div>';
  }else h+='<div class="qnav"><span></span><button type="button" data-gx="submit">'+x.submit+'</button></div>';
  return h+'</div>';
}
function draw(){const r=$('gramRoot');if(!r)return;r.innerHTML=X?lesson():home()}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-gl],[data-gk],[data-ga],[data-gx]');if(!b||b.disabled||!b.closest('#gramRoot'))return;
  if(b.dataset.gl){X={id:b.dataset.gl,k:'e',a:{},sub:false};draw();window.scrollTo(0,0);return}
  if(b.dataset.gk){X={id:X.id,k:b.dataset.gk,a:{},sub:false};draw();const p=document.querySelector('#gramRoot .gtabs');if(p)p.scrollIntoView({block:'start',behavior:'smooth'});return}
  if(b.dataset.ga){const [i,j]=b.dataset.ga.split('|').map(Number);X.a[i]=j;draw();return}
  const k=b.dataset.gx;
  if(k==='aigen'){aiGen();return}
  if(k==='home'){X=null;draw();window.scrollTo(0,0)}
  else if(k==='again'){X={id:X.id,k:X.k,a:{},sub:false};draw()}
  else if(k==='submit'){document.querySelectorAll('#gramRoot [data-gt]').forEach(i=>X.a[i.dataset.gt]=i.value);X.sub=true;draw()}
});
document.addEventListener('input',e=>{if(X&&e.target.dataset&&e.target.dataset.gt!=null)X.a[e.target.dataset.gt]=e.target.value});
document.addEventListener('click',e=>{const v=e.target.closest('[data-v="grammar"]');if(v){if(!X)draw()}});
const prev=A.onRender;A.onRender=()=>{if(prev)prev();if(!X)draw()};
draw();
})();
