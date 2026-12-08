/* Nói đuổi (shadowing): 1) theo video ngắn: nhại từng đoạn, lặp, chậm lại, thu giọng để so;
   2) theo câu: app đọc câu, bạn nói lại, app chấm từng từ. Câu lấy từ các bộ từ vựng trong app. */
(function(){
const A=window.APP;if(!A)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const vi=()=>A.S.lang!=='en';
const TX={vi:{h:'Nói đuổi (shadowing)',d:'Nghe một đoạn ngắn rồi nói lại y hệt: cùng tốc độ, cùng ngữ điệu. Mỗi ngày 10 phút giúp nói trôi và phát âm tự nhiên hơn.',
 tV:'Theo video',tS:'Theo câu (có chấm)',pick:'Chọn video để luyện',back:'Chọn video khác',
 seg:'Độ dài mỗi đoạn',rep:'Nghe mỗi đoạn',times:n=>n+' lần',start:'▶ Bắt đầu nhại',pause:'⏸ Tạm dừng',again:'🔁 Đoạn này lần nữa',prevS:'⏮ Đoạn trước',nextS:'Đoạn sau ⏭',speed:'Tốc độ',
 yourTurn:'🎙 Đến lượt bạn: nói lại đoạn vừa nghe',listen:'👂 Nghe…',segN:(i)=>'Đoạn '+i,
 rec:'🎙 Thu giọng mình',recStop:'⏹ Dừng thu',myVoice:'Giọng của bạn (nghe lại để so với video):',noRec:'Máy này chưa thu âm được.',
 howV:'Cách luyện: bật phụ đề, nghe đoạn đầu, tới lượt mình thì nói to theo. Đoạn khó thì bấm "Đoạn này lần nữa" hoặc giảm tốc độ.',
 topic:'Chọn chủ đề',play:'🔊 Nghe',slow:'🐢 Chậm',say:'🎙 Nói theo',stop:'⏹ Xong',next:'Câu sau',prev:'Câu trước',score:p=>'Bạn nói đúng '+p+'% số từ',
 noMic:'Máy này chưa nhận giọng được. Trên iPhone hãy dùng Safari và cho phép micro.',heard:'App nghe được:',done:n=>'Hôm nay đã nhại '+n+' câu',tip:'Nghe 1–2 lần, rồi bấm Nói theo và nói to, rõ. Từ màu đỏ là từ app chưa nghe ra.'},
 en:{h:'Shadowing',d:'Listen to a short part and repeat it exactly, same speed and intonation. 10 minutes a day makes you more fluent.',
 tV:'With videos',tS:'Sentences (scored)',pick:'Pick a video',back:'Other videos',
 seg:'Part length',rep:'Hear each part',times:n=>n+'×',start:'▶ Start shadowing',pause:'⏸ Pause',again:'🔁 This part again',prevS:'⏮ Previous',nextS:'Next ⏭',speed:'Speed',
 yourTurn:'🎙 Your turn: repeat what you heard',listen:'👂 Listen…',segN:(i)=>'Part '+i,
 rec:'🎙 Record myself',recStop:'⏹ Stop',myVoice:'Your voice (play to compare):',noRec:'Recording is not available here.',
 howV:'Turn on captions, listen to a part, then repeat it aloud in the pause. Use "This part again" or a slower speed for hard parts.',
 topic:'Topic',play:'🔊 Listen',slow:'🐢 Slow',say:'🎙 Repeat',stop:'⏹ Done',next:'Next',prev:'Previous',score:p=>'You said '+p+'% of the words',
 noMic:'Speech recognition is not available. On iPhone use Safari and allow the mic.',heard:'The app heard:',done:n=>'Shadowed '+n+' sentences today',tip:'Listen once or twice, then tap Repeat and speak clearly. Red words were not recognised.'}};
const t=()=>TX[vi()?'vi':'en'];

/* Video ngắn để nhại (kênh dạy tiếng Anh trên YouTube; chỉ nhúng trình phát chính thức) */
const VIDS=[
 ['I_tRSrPru94','BBC Learning English','2:38','Giới thiệu bản thân (hội thoại dễ)','Introducing yourself (easy conversation)','A1'],
 ['UKzt10QiPqA','Cambridge Smart','3:00','Nói về bản thân','Introducing myself','A1'],
 ['E63EUI6_ZGg','Cambridge Smart','3:37','Nơi tôi sống','Where I live','A1'],
 ['JyJrDWymByA','Cambridge Smart','4:48','Một ngày của tôi','A day in my life','A1'],
 ['yYOda_VrxS4','Cambridge Smart','5:49','Bố mẹ tôi','My parents','A1'],
 ['jsvUXOnRQ7E','English Unleashed','8:50','Câu dùng hằng ngày','Sentences for daily use','A2'],
 ['MrrxN6GZJaU','English Unleashed','8:01','Hội thoại hằng ngày','Daily conversation','A2'],
 ['_xqL4vhdz1M','English Cozy Chat','10:23','Hội thoại dễ (A2)','Easy conversations (A2)','A2'],
 ['BAV_JnWXGqI','Speak Clearly Lab','12:33','IELTS Part 1: quê hương','IELTS Part 1: hometown','B1'],
 ['7G09ElS_2-A','BBC Learning English','2:47','Thành ngữ đời thường (BBC)','The English We Speak (BBC)','B1']
];
const ST=()=>{if(!A.S.shadow||typeof A.S.shadow!=='object')A.S.shadow={};return A.S.shadow};
let MODE='video',V=null,SX=null;
/* V: {id, seg, rep, speed, i (đoạn), phase:'idle|play|turn', n (lần đã nghe), rec, url} */

/* ---------- YouTube player ---------- */
let ytReady=null,player=null,timer=null;
function loadYT(){
  if(ytReady)return ytReady;
  ytReady=new Promise(res=>{if(window.YT&&YT.Player)return res();const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();res()};const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s)});
  return ytReady;
}
function clearT(){clearTimeout(timer);timer=null}
function destroy(){clearT();try{player&&player.destroy()}catch(e){}player=null;if(V){V.phase='idle'}}
async function mountPlayer(){
  await loadYT();if(!V)return;
  const box=$('shPlayer');if(!box||player)return;
  player=new YT.Player('shPlayer',{videoId:V.id,host:'https://www.youtube-nocookie.com',playerVars:{playsinline:1,rel:0,cc_load_policy:1,modestbranding:1},
    events:{onReady:()=>{try{player.setPlaybackRate(V.speed)}catch(e){}}}});
}
function segStart(){return V.i*V.seg}
function playSeg(){
  if(!player||!player.seekTo)return;clearT();
  V.phase='play';drawCtl();
  try{player.setPlaybackRate(V.speed);player.seekTo(segStart(),true);player.playVideo()}catch(e){}
  timer=setTimeout(()=>{try{player.pauseVideo()}catch(e){}V.n++;
    if(V.n<V.rep){timer=setTimeout(playSeg,700);V.phase='play';drawCtl();return}
    V.phase='turn';drawCtl();
    /* thời gian để bạn nhại = độ dài đoạn + 1.5 giây, rồi tự sang đoạn sau */
    timer=setTimeout(()=>{if(!V||V.phase!=='turn')return;V.i++;V.n=0;ST().v=(ST().v||0)+1;A.save();playSeg()},(V.seg/V.speed)*1000+1500);
  },(V.seg/V.speed)*1000);
}
function stopAll(){clearT();try{player&&player.pauseVideo()}catch(e){}if(V)V.phase='idle';drawCtl()}

/* ---------- Thu giọng (so sánh) ---------- */
let mr=null,chunks=[];
async function recToggle(){
  if(mr&&mr.state==='recording'){mr.stop();return}
  try{const st=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];mr=new MediaRecorder(st);
    mr.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    mr.onstop=()=>{st.getTracks().forEach(x=>x.stop());if(V){if(V.url)URL.revokeObjectURL(V.url);V.url=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||'audio/mp4'}))}drawCtl()};
    mr.start();drawCtl()}catch(e){if(V){V.err=t().noRec;drawCtl()}}
}

/* ---------- Câu có chấm ---------- */
function decks(){return (window.LESSONS&&LESSONS.vocab||[]).filter(d=>d.words.some(w=>w[2]))}
function sentences(id){const d=decks().find(x=>x.id===id)||decks()[0];return d?d.words.map(w=>w[2]).filter(Boolean):[]}
function tts(text,rate){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=rate;const vs=speechSynthesis.getVoices();const v=vs.find(v=>/en-GB/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
const words=s=>String(s).toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean);
function grade(target,said){
  const a=words(target),b=words(said),n=a.length,m=b.length;
  const L=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const ok=new Array(n).fill(false);let i=0,j=0;while(i<n&&j<m){if(a[i]===b[j]){ok[i]=true;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
  return {ok,pct:n?Math.round(100*ok.filter(Boolean).length/n):0};
}
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null;
function sayStart(){
  if(!SRC){SX.msg=t().noMic;draw();return}
  if(rec){try{rec.stop()}catch(e){}return}
  try{speechSynthesis.cancel()}catch(e){}
  const r=new SRC();r.lang='en-US';r.interimResults=false;r.continuous=false;rec=r;SX.heard='';SX.res=null;SX.msg='';
  r.onresult=e=>{let s='';for(let k=0;k<e.results.length;k++)s+=' '+e.results[k][0].transcript;SX.heard=s.trim()};
  r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed')SX.msg=t().noMic};
  r.onend=()=>{rec=null;const tg=SX.list[SX.i];if(SX.heard){SX.res=grade(tg,SX.heard);const d=A.ymd?A.ymd(new Date()):new Date().toISOString().slice(0,10);const s=ST();s.d=s.d||{};s.d[d]=(s.d[d]||0)+1;s.n=(s.n||0)+1;A.save();if(s.d[d]>=10&&A.autoDone)A.autoDone('speak')}draw()};
  try{r.start()}catch(e){rec=null}
  draw();
}

/* ---------- Giao diện ---------- */
function drawCtl(){
  const el=$('shCtl');if(!el||!V)return;const x=t();
  const recOn=mr&&mr.state==='recording';
  el.innerHTML=
   '<div class="shStatus '+(V.phase==='turn'?'turn':V.phase==='play'?'play':'')+'">'+(V.phase==='turn'?x.yourTurn:V.phase==='play'?x.listen+' '+x.segN(V.i+1):x.segN(V.i+1))+'</div>'+
   '<div class="shRow">'+(V.phase==='idle'?'<button type="button" data-sh="go">'+x.start+'</button>':'<button type="button" data-sh="pause">'+x.pause+'</button>')+
   '<button type="button" class="ghost" data-sh="again">'+x.again+'</button><button type="button" class="ghost" data-sh="prev">'+x.prevS+'</button><button type="button" class="ghost" data-sh="next">'+x.nextS+'</button></div>'+
   '<div class="shRow"><span class="shLab">'+x.seg+'</span>'+[3,5,8].map(s=>'<button type="button" class="chipb'+(V.seg===s?' on':'')+'" data-shseg="'+s+'">'+s+'s</button>').join('')+
   '<span class="shLab">'+x.rep+'</span>'+[1,2].map(n=>'<button type="button" class="chipb'+(V.rep===n?' on':'')+'" data-shrep="'+n+'">'+x.times(n)+'</button>').join('')+
   '<span class="shLab">'+x.speed+'</span>'+[0.75,1].map(n=>'<button type="button" class="chipb'+(V.speed===n?' on':'')+'" data-shspd="'+n+'">'+n+'×</button>').join('')+'</div>'+
   '<div class="shRow"><button type="button" class="ghost" data-sh="rec">'+(recOn?x.recStop:x.rec)+'</button>'+(V.err?'<span class="note">'+esc(V.err)+'</span>':'')+'</div>'+
   (V.url?'<p class="note" style="margin:6px 0 4px">'+x.myVoice+'</p><audio controls src="'+V.url+'"></audio>':'');
}
function draw(){
  const el=$('shadowBox');if(!el)return;const x=t();
  if(V&&el.dataset.mode==='v:'+V.id&&$('shPlayer')){drawCtl();return}
  let h='<h3 style="margin-top:22px">🦜 '+x.h+'</h3><p class="note">'+x.d+'</p><div class="gtabs"><button type="button" class="'+(MODE==='video'?'gon':'ghost')+'" data-shmode="video">'+x.tV+'</button><button type="button" class="'+(MODE==='sent'?'gon':'ghost')+'" data-shmode="sent">'+x.tS+'</button></div>';
  if(MODE==='video'){
    if(!V){el.dataset.mode='list';
      h+='<p class="note">'+x.pick+'</p><div class="vgrid">'+VIDS.map(v=>'<div class="vcard"><button type="button" class="vthumb" data-shv="'+v[0]+'"><img loading="lazy" alt="" onerror="this.remove()" src="https://i.ytimg.com/vi/'+v[0]+'/mqdefault.jpg"><span class="vplay">🦜</span><span class="vlen">'+v[2]+'</span></button><div class="vmeta"><b>'+esc(vi()?v[3]:v[4])+'</b><span>'+v[5]+' · '+esc(v[1])+'</span></div></div>').join('')+'</div>';
    }else{const v=VIDS.find(z=>z[0]===V.id);el.dataset.mode='v:'+V.id;
      h+='<div class="shWrap"><div class="sp-head"><b>'+esc(vi()?v[3]:v[4])+'</b><button type="button" class="ghost mini" data-sh="back">'+x.back+'</button></div><div class="vframe"><div id="shPlayer"></div></div><p class="note">'+x.howV+'</p><div id="shCtl"></div></div>';
    }
  }else{el.dataset.mode='sent';
    if(!SX){const d=decks()[0];SX={deck:d?d.id:'',i:0,list:sentences(d&&d.id)}}
    const s=SX.list[SX.i]||'',today=(ST().d||{})[A.ymd?A.ymd(new Date()):new Date().toISOString().slice(0,10)]||0;
    let said='';
    if(SX.res){const ws=String(s).split(/\s+/);let k=0;said='<p class="shSent">'+ws.map(w=>{const has=words(w).length;const c=has?(SX.res.ok[k++]?'okw':'badw'):'';return '<span class="'+c+'">'+esc(w)+'</span>'}).join(' ')+'</p><p><b>'+x.score(SX.res.pct)+'</b></p>'}
    h+='<div class="panel shPanel"><label class="shLab">'+x.topic+' <select data-shdeck>'+decks().map(d=>'<option value="'+d.id+'"'+(d.id===SX.deck?' selected':'')+'>'+esc(vi()?d.vi:d.topic)+'</option>').join('')+'</select></label>'+
     '<p class="sub">'+(SX.i+1)+' / '+SX.list.length+(today?' · '+x.done(today):'')+'</p>'+
     (SX.res?said:'<p class="shSent">'+esc(s)+'</p>')+
     (SX.heard?'<p class="note">'+x.heard+' “'+esc(SX.heard)+'”</p>':'')+(SX.msg?'<p class="sp-status">'+esc(SX.msg)+'</p>':'')+
     '<div class="shRow"><button type="button" class="ghost" data-shs="play">'+x.play+'</button><button type="button" class="ghost" data-shs="slow">'+x.slow+'</button><button type="button" data-shs="say">'+(rec?x.stop:x.say)+'</button></div>'+
     '<div class="qnav"><button type="button" class="ghost" data-shs="prev"'+(SX.i?'':' disabled')+'>'+x.prev+'</button><button type="button" data-shs="next">'+x.next+'</button></div><p class="note">'+x.tip+'</p></div>';
  }
  el.innerHTML=h;
  if(V){drawCtl();mountPlayer()}
}
function mount(){
  const root=$('speakRoot');if(!root)return;
  let el=$('shadowBox');
  if(!el){el=document.createElement('div');el.id='shadowBox';root.parentNode.insertBefore(el,root.nextSibling)}
  if(el.dataset.lang!==A.S.lang){el.dataset.lang=A.S.lang;el.dataset.mode=''}
  draw();
}
function leave(){if(V&&player){stopAll()}if(rec){try{rec.abort()}catch(e){}}try{speechSynthesis.cancel()}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()});
document.addEventListener('click',e=>{if(e.target.closest('[data-v]'))setTimeout(()=>{const v=$('v-speak');if(v&&!v.classList.contains('on'))leave()},0)},true);
document.addEventListener('change',e=>{const s=e.target.closest('[data-shdeck]');if(!s)return;SX={deck:s.value,i:0,list:sentences(s.value)};draw()});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-sh],[data-shv],[data-shmode],[data-shseg],[data-shrep],[data-shspd],[data-shs]');if(!b)return;
  const d=b.dataset;
  if(d.shmode){leave();if(d.shmode==='sent'){destroy();V=null}MODE=d.shmode;$('shadowBox').dataset.mode='';draw();return}
  if(d.shv){V={id:d.shv,seg:5,rep:1,speed:1,i:0,n:0,phase:'idle'};draw();return}
  if(d.shseg){const pos=V.i*V.seg;V.seg=+d.shseg;V.i=Math.floor(pos/V.seg);drawCtl();return}
  if(d.shrep){V.rep=+d.shrep;drawCtl();return}
  if(d.shspd){V.speed=+d.shspd;try{player.setPlaybackRate(V.speed)}catch(e){}drawCtl();return}
  if(d.sh){const k=d.sh;
    if(k==='back'){destroy();if(V&&V.url)URL.revokeObjectURL(V.url);V=null;$('shadowBox').dataset.mode='';draw();return}
    if(k==='go'){V.n=0;playSeg();return}
    if(k==='pause'){stopAll();return}
    if(k==='again'){V.n=0;playSeg();return}
    if(k==='prev'){V.i=Math.max(0,V.i-1);V.n=0;playSeg();return}
    if(k==='next'){V.i++;V.n=0;playSeg();return}
    if(k==='rec'){recToggle();return}
  }
  if(d.shs){const k=d.shs,s=SX.list[SX.i];
    if(k==='play')tts(s,0.9);else if(k==='slow')tts(s,0.6);else if(k==='say')sayStart();
    else if(k==='next'||k==='prev'){if(rec){try{rec.abort()}catch(e){}rec=null}SX.i=k==='next'?(SX.i+1)%SX.list.length:Math.max(0,SX.i-1);SX.res=null;SX.heard='';SX.msg='';draw();tts(SX.list[SX.i],0.9)}
  }
});
const prev=A.onRender;A.onRender=()=>{if(prev)prev();mount()};
mount();
A.shadowGrade=grade;
})();
