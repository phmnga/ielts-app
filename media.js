/* Hình minh họa (SVG tự vẽ) đầu mỗi phần + video hướng dẫn nhúng từ YouTube (chỉ tải khi bấm xem). */
(function(){
const A=window.APP;if(!A)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const vi=()=>A.S.lang!=='en';

/* ---------- Hình minh họa ---------- */
const ART={
speak:`<svg viewBox="0 0 160 120" aria-hidden="true"><circle cx="52" cy="70" r="26" fill="#ffd9b8"/><path d="M26 66c0-18 12-28 27-28s26 10 26 24c-8-6-20-8-34-4-6 2-13 5-19 8z" fill="#3a2a22"/><circle cx="44" cy="72" r="3" fill="#1b2a3d"/><circle cx="60" cy="72" r="3" fill="#1b2a3d"/><path d="M45 84q7 6 14 0" stroke="#c2552f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M20 120c4-18 18-26 32-26s28 8 32 26z" fill="#2468d6"/><rect x="86" y="10" width="64" height="36" rx="14" fill="#fff"/><path d="M96 44l-6 12 16-10z" fill="#fff"/><text x="118" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="#2468d6" font-family="Arial,sans-serif">Hello!</text><rect x="96" y="58" width="52" height="28" rx="12" fill="#ffcf66"/><path d="M140 84l6 10-14-8z" fill="#ffcf66"/><circle cx="110" cy="72" r="3.5" fill="#7a4d00"/><circle cx="122" cy="72" r="3.5" fill="#7a4d00"/><circle cx="134" cy="72" r="3.5" fill="#7a4d00"/></svg>`,
listen:`<svg viewBox="0 0 160 120" aria-hidden="true"><path d="M44 72a36 36 0 0172 0" stroke="#5d45c9" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="30" y="64" width="24" height="40" rx="10" fill="#5d45c9"/><rect x="106" y="64" width="24" height="40" rx="10" fill="#5d45c9"/><rect x="36" y="72" width="12" height="24" rx="6" fill="#bcaeff"/><rect x="112" y="72" width="12" height="24" rx="6" fill="#bcaeff"/><path d="M140 66q8 18 0 36M150 58q14 26 0 52" stroke="#ffcf66" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M20 66q-8 18 0 36M10 58q-14 26 0 52" stroke="#ffcf66" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="80" cy="18" r="10" fill="#fff"/><path d="M77 12v12l9-6z" fill="#5d45c9"/></svg>`,
read:`<svg viewBox="0 0 160 120" aria-hidden="true"><path d="M80 34c-16-10-38-12-58-8v72c20-4 42-2 58 8z" fill="#fff"/><path d="M80 34c16-10 38-12 58-8v72c-20-4-42-2-58 8z" fill="#fff4dc"/><path d="M80 34v72" stroke="#b9770b" stroke-width="3"/><g stroke="#c9d6e6" stroke-width="3" stroke-linecap="round"><path d="M32 42h36M32 52h36M32 62h30M32 72h36M32 82h24"/><path d="M92 42h36M92 52h30M92 62h36"/></g><circle cx="116" cy="78" r="16" fill="#fff" fill-opacity=".6" stroke="#b9770b" stroke-width="6"/><path d="M128 90l14 14" stroke="#b9770b" stroke-width="8" stroke-linecap="round"/><path d="M20 18l4 8 8 1-6 6 2 8-8-4-7 4 2-8-6-6 8-1z" fill="#ffcf66"/></svg>`,
write:`<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="22" y="12" width="78" height="98" rx="8" fill="#fff"/><g stroke="#c9d6e6" stroke-width="3" stroke-linecap="round"><path d="M34 30h54M34 40h54M34 50h40"/></g><rect x="36" y="78" width="10" height="20" rx="2" fill="#7fb0ff"/><rect x="52" y="66" width="10" height="32" rx="2" fill="#2468d6"/><rect x="68" y="72" width="10" height="26" rx="2" fill="#18966a"/><path d="M34 98h52" stroke="#5d6f84" stroke-width="2"/><g transform="rotate(35 120 60)"><rect x="112" y="10" width="16" height="78" rx="3" fill="#ffcf66"/><rect x="112" y="10" width="16" height="12" rx="3" fill="#f08b8b"/><path d="M112 88l8 16 8-16z" fill="#ffd9b8"/><path d="M117 98l3 6 3-6z" fill="#1b2a3d"/></g></svg>`,
vocab:`<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="40" y="22" width="80" height="56" rx="10" fill="#bfe8d6" transform="rotate(-10 80 50)"/><rect x="40" y="30" width="80" height="56" rx="10" fill="#e3f6ee" transform="rotate(6 80 58)"/><rect x="36" y="40" width="88" height="60" rx="12" fill="#fff"/><text x="80" y="78" text-anchor="middle" font-size="26" font-weight="700" fill="#18966a" font-family="Arial,sans-serif">Aa</text><text x="80" y="94" text-anchor="middle" font-size="10" fill="#5d6f84" font-family="Arial,sans-serif">/eɪ/</text><circle cx="134" cy="30" r="12" fill="#ffcf66"/><path d="M129 30l4 4 7-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
grammar:`<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="14" y="44" width="40" height="34" rx="8" fill="#2468d6"/><rect x="60" y="44" width="40" height="34" rx="8" fill="#18966a"/><rect x="106" y="44" width="40" height="34" rx="8" fill="#b9770b"/><g font-family="Arial,sans-serif" font-weight="700" font-size="18" fill="#fff" text-anchor="middle"><text x="34" y="67">S</text><text x="80" y="67">V</text><text x="126" y="67">O</text></g><g font-family="Arial,sans-serif" font-size="11" fill="#5d6f84" text-anchor="middle"><text x="34" y="96">I</text><text x="80" y="96">love</text><text x="126" y="96">English</text></g><path d="M74 16l4 8 8 1-6 6 2 8-8-4-7 4 2-8-6-6 8-1z" fill="#ffcf66"/></svg>`
};
const HERO={
 speak:{bg:'#e6effb',vi:['Luyện nói','Nói mỗi ngày, sai cũng không sao. AI sẽ sửa giúp bạn.'],en:['Speaking','Speak every day. Mistakes are fine, the AI will help.']},
 listen:{bg:'#eeeafd',vi:['Luyện nghe','Nghe từ dễ đến khó, xem lại câu sai, chép lại câu khó.'],en:['Listening','Easy to hard. Review mistakes and write down hard lines.']},
 read:{bg:'#fff3d6',vi:['Luyện đọc','Chạm vào từ mới để tra nghĩa và lưu lại.'],en:['Reading','Tap new words to look them up and save them.']},
 write:{bg:'#e6effb',vi:['Luyện viết','Viết, nhờ AI chấm, xem bài mẫu rồi viết lại.'],en:['Writing','Write, get AI feedback, read the model, rewrite.']},
 vocab:{bg:'#e3f6ee',vi:['Từ vựng','Ôn đúng lúc sắp quên, nghe phát âm, tự kiểm tra.'],en:['Vocabulary','Review just before you forget. Listen and test yourself.']},
 grammar:{bg:'#eeeafd',vi:['Ngữ pháp','Học từng bài nhỏ, qua mức khi đạt 75%.'],en:['Grammar','Small lessons. Pass each level at 75%.']}
};
const ROOT={speak:'speakRoot',listen:'listenRoot',read:'readRoot',write:'writeRoot',vocab:'vocabRoot',grammar:'gramRoot'};
function heroes(){
  Object.keys(ROOT).forEach(k=>{
    const root=$(ROOT[k]);if(!root)return;
    let el=$('hero-'+k);
    if(!el){el=document.createElement('div');el.id='hero-'+k;el.className='hero';root.parentNode.insertBefore(el,root)}
    const h=HERO[k],tx=h[vi()?'vi':'en'];
    if(el.dataset.lang===A.S.lang)return;el.dataset.lang=A.S.lang;
    el.style.setProperty('--hbg',h.bg);
    el.innerHTML='<div class="htxt"><b>'+esc(tx[0])+'</b><span>'+esc(tx[1])+'</span></div><div class="hart">'+ART[k]+'</div>';
  });
}

/* ---------- Video hướng dẫn ----------
   Chỉ nhúng bằng trình phát chính thức của YouTube (youtube-nocookie), không tải lại video. vn: video tiếng Việt. */
const VIDEOS={
 listen:[
  ['exh3VAKXZ88','Chau Khanh Linh','9:52',1,'7 mẹo nghe dùng được ngay','7 quick listening tips (in Vietnamese)'],
  ['lpF5_EZIKVE','IELTS Advantage','13:18',0,'Các mẹo nghe quan trọng nhất','Key listening tips'],
  ['AkW0IeF46cA','IELTS Liz','23:20',0,'Cách làm câu trắc nghiệm (Multiple choice)','Multiple choice questions'],
  ['_HomSxvEl24','E2 IELTS','10:41',0,'Từ chỉ đường cho dạng bản đồ (Map)','Phrases for map labelling']],
 read:[
  ['RtcXr0_201A','Distinct Motion Media','5:29',1,'Kỹ năng đọc lướt và tìm ý nhanh','Skimming and scanning (in Vietnamese)'],
  ['WYl9PX7Ua_Q','IELTS Liz','',0,'Cách làm True / False / Not Given','True / False / Not Given'],
  ['SXdMpskBDmA','Fastrack IELTS','9:01',0,'Cách làm dạng chọn tiêu đề (Matching headings)','Matching headings']],
 write:[
  ['BMmMJIJfrIk','TED-IELTS','',0,'Task 1: tả biểu đồ đường','Task 1: describing a line graph'],
  ['yvt8RzGNhBc','IELTS Advantage','5:54',0,'Hiểu Task 2 trong 5 phút','Understand Task 2 in 5 minutes'],
  ['YngqHl_BLOU','IELTS Liz','17:38',0,'Task 2: cách viết mở bài','Task 2: writing an introduction']],
 speak:[
  ['7CeNTtbhYLs','BBC Learning English','1:02',0,'Phát âm âm "th" trong 1 phút','Pronouncing "th" in a minute'],
  ['nlKNo1TGALA',"Rachel's English",'5:10',0,'Hai âm th /θ/ và /ð/','The two TH sounds'],
  ['wCyyVuDIsrg','English Learners Podcast','15:04',0,'Luyện nói đuổi (shadowing) cho người mới','Shadowing practice for beginners'],
  ['0Oarv5Tiei8','English Lessons with Dori','',0,'Mẹo trả lời Part 1','Part 1 tips'],
  ['N3x1cvJoy38','English Speaking Success','14:45',0,'3 bước trả lời Part 2','3 steps for Part 2'],
  ['fzegwutPz60','English Pro Tips','23:13',0,'Cách trả lời Part 3','Answering Part 3']]
};
const SEEN=()=>{if(!A.S.tips||typeof A.S.tips!=='object')A.S.tips={};return A.S.tips};
let PLAY=null;
function vids(){
  Object.keys(VIDEOS).forEach(sk=>{
    const anchor=$('tips-'+sk)||$(ROOT[sk]);if(!anchor)return;
    let el=$('vid-'+sk);
    if(!el){el=document.createElement('div');el.id='vid-'+sk;el.className='vidslot';anchor.parentNode.insertBefore(el,anchor.nextSibling)}
    const V=vi(),key=A.S.lang+'|'+PLAY+'|'+VIDEOS[sk].filter(v=>SEEN()['v:'+v[0]]).length;
    if(el.dataset.key===key)return;el.dataset.key=key;
    el.innerHTML='<h3 style="margin-top:22px">'+(V?'Video hướng dẫn':'Video lessons')+'</h3><p class="note">'+(V?'Video từ các kênh dạy IELTS trên YouTube. Bấm vào để xem ngay trong app. Bật phụ đề (CC) nếu nghe chưa kịp.':'Videos from IELTS teachers on YouTube. Tap to watch here. Turn on captions (CC) if needed.')+'</p><div class="vgrid">'+
     VIDEOS[sk].map(v=>{const [id,ch,len,vn,tv,te]=v,seen=SEEN()['v:'+id];
      const media=PLAY===id?'<div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0&cc_load_policy=1" title="'+esc(V?tv:te)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>'
       :'<button type="button" class="vthumb" data-vid="'+id+'" aria-label="'+(V?'Xem: ':'Play: ')+esc(V?tv:te)+'"><img loading="lazy" alt="" onerror="this.remove()" src="https://i.ytimg.com/vi/'+id+'/mqdefault.jpg"><span class="vplay">▶</span>'+(len?'<span class="vlen">'+len+'</span>':'')+'</button>';
      const stop=PLAY===id?'<button type="button" class="ghost mini vstop" data-vstop="1">✕ '+(V?'Tắt video':'Stop video')+'</button>':'';
      return '<div class="vcard'+(seen?' seen':'')+'">'+media+'<div class="vmeta"><b>'+esc(V?tv:te)+'</b><span>'+(vn?'🇻🇳 ':'🇬🇧 ')+esc(ch)+(seen?' · ✓ '+(V?'đã xem':'watched'):'')+'</span>'+stop+'</div></div>'}).join('')+'</div>';
  });
}
function stopVideo(){if(!PLAY)return;PLAY=null;vids()}
/* Chuyển tab hoặc rời app thì tắt video, tránh tiếng chạy ngầm */
function checkView(){if(!PLAY)return;const sk=Object.keys(VIDEOS).find(k=>VIDEOS[k].some(v=>v[0]===PLAY));const view=$('v-'+sk);if(!view||!view.classList.contains('on'))stopVideo()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVideo()});
document.addEventListener('click',e=>{if(e.target.closest('[data-v]'))setTimeout(checkView,0)},true);
document.addEventListener('click',e=>{
  if(e.target.closest('[data-vstop]')){stopVideo();return}
  const b=e.target.closest('[data-vid]');if(!b)return;
  PLAY=b.dataset.vid;SEEN()['v:'+PLAY]=1;A.save();vids();
});

const prev=A.onRender;A.onRender=()=>{if(prev)prev();heroes();checkView();vids()};
heroes();vids();
})();
