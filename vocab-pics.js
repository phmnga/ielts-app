/* Hình gợi nhớ cho từ vựng: emoji Claude chọn cho từng từ có sẵn; từ bạn tự lưu thì nhờ AI chọn emoji.
   Nút "Ảnh thật" tìm ảnh minh họa trên Wikipedia / Wikimedia Commons (ảnh tự do bản quyền). */
(function(){
const A=window.APP;if(!A)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const EMO={
'hometown':'🏡','crowded':'👥👥','peaceful':'🕊️','traffic jam':'🚗🚙🚕','local':'📍','neighbourhood':'🏘️','modern':'🏙️','countryside':'🌾','famous for':'⭐','changed a lot':'🔄','convenient':'👌','pollution':'🏭💨',
'delicious':'😋','healthy':'🥗','spicy':'🌶️','home-cooked':'🍲','fast food':'🍔🍟','ingredient':'🧅🥕','recipe':'📖🍳','skip a meal':'🍽️❌','vegetarian':'🥦','dish':'🍛','snack':'🍪','balanced diet':'⚖️🥗',
'major in':'🎓','colleague':'🧑‍💼🤝','deadline':'⏰','salary':'💵','experience':'🧗','stressful':'😫','skill':'🛠️','career':'📈','responsible for':'📋','part-time':'🕐','promotion':'⬆️🏅','work-life balance':'💼⚖️🏖️',
'hobby':'🎨','relax':'😌','hang out':'🧑‍🤝‍🧑','go for a walk':'🚶','be into':'😍','free time':'🕹️','outdoor activity':'🏕️','social media':'📱👍','take up':'🆕','exciting':'🤩','boring':'🥱','spend time':'⏳',
'destination':'🎯','sightseeing':'📸','book':'🗓️✅','luggage':'🧳','abroad':'✈️🌍','culture':'🎎','tourist attraction':'🗽','explore':'🧭','journey':'🛤️','souvenir':'🎁','backpacking':'🎒','scenery':'🏞️',
'device':'📱','app':'📲','online':'🌐','addicted to':'🔁📱','communicate':'💬','information':'ℹ️','privacy':'🔒','screen time':'📱⏱️','download':'⬇️','latest':'🆕','rely on':'🤝',
'environment':'🌍','plastic':'🥤','recycle':'♻️','climate change':'🌡️🌍','waste':'🗑️','public transport':'🚌🚇','energy':'⚡','flood':'🌊🏠','reduce':'📉','harmful':'☠️','government':'🏛️','protect':'🛡️',
'to be honest':'🙋','for example':'👉','because':'❓➡️','however':'↔️','in my opinion':'💭','the main reason is':'🔑','on the other hand':'🤚🤚','I would say':'🗣️','it depends':'🤔','as a result':'➡️🎯','these days':'📅','when I was a child':'🧒',
'stay in shape':'💪','junk food':'🍩','work out':'🏋️','get enough sleep':'😴','stress':'😣','symptom':'🤒','recover':'🩹','prevent':'🚫🦠','medical check-up':'🩺','obesity':'⚖️','mental health':'🧠💚',
'curriculum':'📚','tuition fee':'🏫💵','graduate':'🎓','qualification':'📜','online course':'💻🎓','revise':'📝','strict':'👩‍🏫☝️','knowledge':'🧠📚','scholarship':'🏆🎓','practical':'🔧','lifelong learning':'📚♾️',
'get along with':'🤝😊','take after':'👨‍👦','bring up':'👪','close-knit':'🫂','generation':'👴👨👦','relative':'👨‍👩‍👧‍👦','generous':'🎁🤲','patient':'⏳😌','outgoing':'🥳','shy':'🙈','spend quality time':'👨‍👩‍👧💕',
'bargain':'🏷️👍','discount':'🏷️%','afford':'👛✅','brand':'™️','window shopping':'🛍️👀','delivery':'📦🚚','customer':'🧑‍🛒','refund':'💸↩️','impulse buy':'🛒⚡','budget':'💰📊','second-hand':'♻️👕','quality':'💎',
'headline':'📰','fake news':'📰❌','influence':'🧲','advertisement':'📢','journalist':'🎙️📝','reliable':'✅','go viral':'🔥📱','broadcast':'📡','follower':'👣','entertainment':'🎬',
'commute':'🚆💼','rush hour':'⏰🚗','pedestrian':'🚶‍♀️','fare':'🎫','infrastructure':'🌉','on time':'⏱️✅','vehicle':'🚗',
'skyscraper':'🏢','suburb':'🏘️','cost of living':'🏠💵','landmark':'🗼','facilities':'🏊🏥','urban':'🌆','rural':'🌄','historic':'🏯','lively':'🎉','green space':'🌳',
'team sport':'⚽👥','compete':'🏁','coach':'📣','fitness':'🤸','score a goal':'⚽🥅','spectator':'👀🏟️','injury':'🤕','outdoor':'🌤️','energetic':'⚡😃','give up':'🏳️','work as a team':'🙌',
'tradition':'🏮','festival':'🎆','exhibition':'🖼️','museum':'🏛️','performance':'🎭','custom':'🧧','heritage':'🏺','creative':'💡','admire':'😍👏','preserve':'🫙','inspire':'✨',
'save up':'🐷💰','earn a living':'💼💵','part-time job':'🕐💼','unemployment':'🚫💼','spend money on':'💸','run a business':'🏪',
'increase':'📈','decrease':'📉','rise sharply':'🚀','fall slightly':'↘️','remain stable':'➖','fluctuate':'〰️','reach a peak':'⛰️','the lowest point':'🕳️','gradually':'🐢','significantly':'❗','compared to':'⚖️','overall':'🔭',
'I strongly agree that':'👍👍','on the one hand':'🤚','therefore':'∴','moreover':'➕','advantage':'✅','disadvantage':'❌','in conclusion':'🏁'
};
Object.assign(EMO,window.EMO_MORE||{});
const DECK={'v-home':'🏡','v-food':'🍜','v-work':'💼','v-free':'🎨','v-travel':'✈️','v-tech':'📱','v-env':'🌍','v-link':'🔗','v-health':'💪','v-edu':'🎓','v-family':'👪','v-shop':'🛍️','v-media':'📰','v-transport':'🚌','v-city':'🏙️','v-sport':'⚽','v-culture':'🎭','v-money':'💰','v-trend':'📈','v-opinion':'💭'};
const KEY='nga-emo-v1';
let CACHE={};try{CACHE=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const norm=w=>String(w||'').trim().toLowerCase();
const known=w=>EMO[w]||EMO[norm(w)]||CACHE[norm(w)]||'';
const pending=new Set();
async function askEmo(w){
  const k=norm(w);if(!A.gem||pending.has(k)||CACHE[k]!==undefined)return;pending.add(k);
  try{const raw=await A.gem([{role:'user',parts:[{text:'Word: "'+w+'"'}]}],'Pick 1 to 3 emoji that best help a Vietnamese learner remember the meaning of the English word or phrase. Reply ONLY with JSON {"e":"<emoji>"}.');
    const m=String(raw).match(/"e"\s*:\s*"([^"]+)"/);CACHE[k]=m?m[1].slice(0,12):'';localStorage.setItem(KEY,JSON.stringify(CACHE));fill()}catch(e){}
  pending.delete(k);
}
function fill(){
  document.querySelectorAll('.vpic[data-emo]').forEach(el=>{
    const w=el.dataset.emo,e=known(w);
    if(e){if(el.textContent!==e)el.textContent=e;el.classList.remove('empty')}
    else{el.classList.add('empty');askEmo(w)}
  });
}
A.picHTML=w=>'<div class="vpicRow"><span class="vpic" data-emo="'+esc(w)+'">'+esc(known(w))+'</span><button type="button" class="ghost mini" data-photo="'+esc(w)+'">🖼 '+(A.S.lang==='en'?'Real photo':'Ảnh thật')+'</button></div><div class="vphoto" data-photobox="'+esc(w)+'"></div>';
Object.assign(DECK,window.DECK_EMO_MORE||{});
A.deckEmo=id=>DECK[id]||'📘';

/* Ảnh thật: Wikipedia trước, không có thì tìm trên Wikimedia Commons */
const PH={};
async function photos(w){
  if(PH[w])return PH[w];const out=[];
  try{const r=await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(w.replace(/ /g,'_')));if(r.ok){const j=await r.json();if(j.type==='standard'&&j.thumbnail)out.push({src:j.thumbnail.source,cr:'Wikipedia'})}}catch(e){}
  try{const u='https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch='+encodeURIComponent(w+' filetype:bitmap')+'&prop=imageinfo&iiprop=url&iiurlwidth=360';
    const j=await (await fetch(u)).json();Object.values((j.query||{}).pages||{}).sort((a,b)=>a.index-b.index).forEach(p=>{const ii=p.imageinfo&&p.imageinfo[0];if(ii&&ii.thumburl)out.push({src:ii.thumburl,cr:'Wikimedia Commons',page:ii.descriptionurl})})}catch(e){}
  PH[w]=out;return out;
}
const IDX={};
async function showPhoto(w,next){
  const box=document.querySelector('.vphoto[data-photobox="'+CSS.escape(w)+'"]');if(!box)return;
  const vi=A.S.lang!=='en';
  if(!PH[w])box.innerHTML='<p class="note">'+(vi?'Đang tìm ảnh…':'Searching…')+'</p>';
  const list=await photos(w);
  if(!list.length){box.innerHTML='<p class="note">'+(vi?'Không tìm thấy ảnh phù hợp cho từ này.':'No photo found for this word.')+'</p>';return}
  IDX[w]=next?((IDX[w]||0)+1)%list.length:(IDX[w]||0);const p=list[IDX[w]];
  box.innerHTML='<img alt="" src="'+esc(p.src)+'"><div class="vphotoBar"><span>'+(p.page?'<a href="'+esc(p.page)+'" target="_blank" rel="noopener">'+p.cr+'</a>':p.cr)+'</span>'+(list.length>1?'<button type="button" class="ghost mini" data-photonext="'+esc(w)+'">'+(vi?'Ảnh khác':'Another')+' ('+(IDX[w]+1)+'/'+list.length+')</button>':'')+'</div>';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-photo],[data-photonext]');if(!b)return;
  e.preventDefault();e.stopPropagation();
  if(b.dataset.photo)showPhoto(b.dataset.photo,false);else showPhoto(b.dataset.photonext,true);
},true);
/* Danh sách từ của một bộ: hình, từ, phiên âm, nghĩa, câu ví dụ */
function wordList(id){
  let el=document.getElementById('wlModal');if(!el){el=document.createElement('div');el.id='wlModal';el.className='tipmodal';document.body.appendChild(el)}
  if(!id){el.classList.remove('on');el.innerHTML='';document.body.style.overflow='';return}
  const d=(window.LESSONS&&LESSONS.vocab||[]).find(x=>x.id===id);if(!d)return;const en=A.S.lang==='en';
  el.innerHTML='<div class="tipbox"><div class="sp-head"><h2>'+A.deckEmo(id)+' '+esc(en?d.topic:d.vi)+'</h2><button type="button" class="ghost mini" data-wlx="1">'+(en?'Close':'Đóng')+'</button></div><div class="wlist2">'+
   d.words.map(w=>'<div class="wlrow"><span class="wlemo">'+esc(known(w[0]))+'</span><div><div class="wlw"><b>'+esc(w[0])+'</b> '+(A.ipaHTML?A.ipaHTML(w[0]):'')+'</div><div>'+esc(w[1])+'</div>'+(w[2]?'<div class="note">'+esc(w[2])+'</div>':'')+'</div></div>').join('')+'</div></div>';
  el.classList.add('on');el.scrollTop=0;document.body.style.overflow='hidden';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-wl],[data-wlx]');
  if(!b){if(e.target.id==='wlModal')wordList(null);return}
  if(b.dataset.wl)wordList(b.dataset.wl);else wordList(null);
});
new MutationObserver(()=>{if(document.querySelector('.vpic[data-emo]:empty'))fill()}).observe(document.body,{childList:true,subtree:true});
const prev=A.onRender;A.onRender=()=>{if(prev)prev();fill()};
})();
