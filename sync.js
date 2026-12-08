/* Đồng bộ dữ liệu giữa các máy: đăng nhập Google + Firestore (gói miễn phí Spark) */
(function(){
const A=window.APP;if(!A)return;
const FB_CONFIG={apiKey:"AIzaSyDYMna5JAhGkc_wxsM1NhoLxIfcsOCrJ2w",authDomain:"nga-ielts.firebaseapp.com",projectId:"nga-ielts",storageBucket:"nga-ielts.firebasestorage.app",messagingSenderId:"954368838176",appId:"1:954368838176:web:e38d7ae84c4a593a838a45"};
const V='13.2.0',CDN='https://cdn.jsdelivr.net/npm/firebase@'+V+'/';
const $=id=>document.getElementById(id);
const TX={vi:{title:'Đồng bộ giữa các máy',desc:'Đăng nhập Google để điện thoại và máy tính dùng chung một tiến độ học.',login:'Đăng nhập bằng Google',logout:'Đăng xuất',on:e=>'Đang đồng bộ với '+e,synced:t=>'Đã lưu lên mạng lúc '+t,err:'Chưa đồng bộ được: ',off:'Chưa có mạng, dữ liệu sẽ đồng bộ khi có mạng lại.'},
 en:{title:'Sync across devices',desc:'Sign in with Google so your phone and computer share the same progress.',login:'Sign in with Google',logout:'Sign out',on:e=>'Syncing with '+e,synced:t=>'Saved online at '+t,err:'Could not sync: ',off:'Offline. Your data will sync when you are back online.'}};
const t=()=>TX[A.S.lang]||TX.vi;
let lastSig='',user=null,status='',timer=null,unsub=null,db=null,auth=null,applying=false;

const KEYS=['days','remind','lang','bestStreak','grammar','speak','words','ai','note','lessons','write','wcharts','tips','gram','shadow'];
function pack(){const o={};KEYS.forEach(k=>{if(A.S[k]!==undefined)o[k]=A.S[k]});o.updated=Date.now();return JSON.parse(JSON.stringify(o))}
function merge(L,R){
  if(!R)return L;
  const newer=(R.updated||0)>(L.updated||0)?R:L;
  const out={};
  out.days={};
  new Set([...Object.keys(L.days||{}),...Object.keys(R.days||{})]).forEach(d=>{const a=(L.days||{})[d]||{},b=(R.days||{})[d]||{};const m={};new Set([...Object.keys(a),...Object.keys(b)]).forEach(k=>{m[k]=!!(a[k]||b[k])});out.days[d]=m});
  const uniq=(x,y,key)=>{const map=new Map();[...(x||[]),...(y||[])].forEach(i=>{const k=key(i);if(!map.has(k)||(i.box||0)>(map.get(k).box||0))map.set(k,i)});return [...map.values()]};
  out.speak=uniq(L.speak,R.speak,s=>s.date+'|'+s.mode+'|'+s.overall+'|'+s.turns);
  out.write=uniq(L.write,R.write,w=>w.date+'|'+w.prompt+'|'+w.overall+'|'+w.words).slice(-60);
  out.tips={};[L.tips,R.tips].forEach(o=>Object.entries(o||{}).forEach(([k,v])=>{out.tips[k]=Math.max(out.tips[k]||0,v||0)}));
  out.gram={};[L.gram,R.gram].forEach(o=>Object.entries(o||{}).forEach(([id,v])=>{const c=out.gram[id]=out.gram[id]||{};Object.entries(v||{}).forEach(([k,n])=>{c[k]=Math.max(c[k]||0,n||0)})}));
  out.shadow={n:Math.max((L.shadow||{}).n||0,(R.shadow||{}).n||0),v:Math.max((L.shadow||{}).v||0,(R.shadow||{}).v||0),d:{}};[L.shadow,R.shadow].forEach(o=>Object.entries((o||{}).d||{}).forEach(([k,v])=>{out.shadow.d[k]=Math.max(out.shadow.d[k]||0,v||0)}));
  out.wcharts=uniq(L.wcharts,R.wcharts,c=>c.id).slice(-10);
  out.words=uniq(L.words,R.words,w=>String(w.word).toLowerCase());
  const g=[L.grammar,R.grammar].filter(Boolean).sort((a,b)=>String(b.date).localeCompare(String(a.date)));out.grammar=g[0]||null;
  out.bestStreak=Math.max(L.bestStreak||0,R.bestStreak||0);
  ['remind','lang','note'].forEach(k=>{out[k]=newer[k]!==undefined?newer[k]:(L[k]!==undefined?L[k]:R[k])});
  out.ai=(L.ai&&L.ai.key)?(newer===R&&R.ai&&R.ai.key?R.ai:L.ai):(R.ai||L.ai||{key:'',model:''});
  const la=L.lessons||{},lb=R.lessons||{};out.lessons={d:{},r:{},aiD:uniq(la.aiD,lb.aiD,x=>x.id),aiR:uniq(la.aiR,lb.aiR,x=>x.id),wrong:((newer===R?lb.wrong:la.wrong)||la.wrong||lb.wrong||[])};out.lessons.aiLi=uniq(la.aiLi,lb.aiLi,x=>x.id).slice(-30);out.lessons.li={};[la.li,lb.li].forEach(o=>Object.entries(o||{}).forEach(([id,v])=>{const c=out.lessons.li[id];if(!c||((v&&v.best)||0)>((c&&c.best)||0))out.lessons.li[id]=v}));['d','r'].forEach(k=>{const A2=la[k]||{},B2=lb[k]||{};new Set([...Object.keys(A2),...Object.keys(B2)]).forEach(id=>{const a=A2[id],b=B2[id];out.lessons[k][id]=!a?b:!b?a:((a.best||a.score||0)>=(b.best||b.score||0)?a:b)})});
  out.updated=Math.max(L.updated||0,R.updated||0);
  return out;
}
function apply(o){applying=true;KEYS.forEach(k=>{if(o[k]!==undefined&&o[k]!==null)A.S[k]=o[k]});A.S.updated=o.updated;A.saveLocal();A.render();applying=false}

function load(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
async function init(){
  if(!FB_CONFIG){draw();return}
  try{
    await load(CDN+'firebase-app-compat.js');await load(CDN+'firebase-auth-compat.js');await load(CDN+'firebase-firestore-compat.js');
    firebase.initializeApp(FB_CONFIG);auth=firebase.auth();db=firebase.firestore();
    try{await db.enablePersistence({synchronizeTabs:true})}catch(e){}
    auth.getRedirectResult().catch(e=>{status=t().err+e.message;draw()});
    auth.onAuthStateChanged(async u=>{
      user=u;if(unsub){unsub();unsub=null}
      if(u){
        const ref=db.collection('users').doc(u.uid);
        try{const snap=await ref.get();const R=snap.exists?snap.data().state:null;const M=merge(Object.assign(pack(),{updated:A.S.updated||0}),R);apply(M);await ref.set({state:M});status=t().synced(new Date().toLocaleTimeString().slice(0,5))}
        catch(e){status=navigator.onLine?t().err+e.message:t().off}
        unsub=ref.onSnapshot(s=>{if(!s.exists||s.metadata.hasPendingWrites)return;const R=s.data().state;if((R.updated||0)>(A.S.updated||0))apply(merge(Object.assign(pack(),{updated:A.S.updated||0}),R))});
      }
      draw();
    });
  }catch(e){status=t().err+(e.message||'tải thư viện');draw()}
}
function push(){
  if(!user||!db||applying)return;
  const sig=JSON.stringify(Object.assign(pack(),{updated:0}));if(sig===lastSig)return;lastSig=sig;
  clearTimeout(timer);
  timer=setTimeout(async()=>{
    try{const o=pack();A.S.updated=o.updated;A.saveLocal();await db.collection('users').doc(user.uid).set({state:o});status=t().synced(new Date().toLocaleTimeString().slice(0,5))}
    catch(e){status=navigator.onLine?t().err+e.message:t().off}
    draw();
  },1500);
}
async function login(){
  const p=new firebase.auth.GoogleAuthProvider();
  try{await auth.signInWithPopup(p)}
  catch(e){if(/popup|operation-not-supported|cancelled/i.test(e.code||'')){try{await auth.signInWithRedirect(p)}catch(e2){status=t().err+e2.message;draw()}}else{status=t().err+e.message;draw()}}
}
function draw(){
  const el=$('syncBox');if(!el)return;
  if(!FB_CONFIG){el.hidden=true;return}
  el.hidden=false;const x=t();
  el.innerHTML='<h3>'+x.title+'</h3><p class="note" style="margin:6px 0 14px">'+(user?x.on(user.email||''):x.desc)+'</p>'+
   (user?'<button type="button" class="ghost" id="syncOut">'+x.logout+'</button>':'<button type="button" id="syncIn">'+x.login+'</button>')+
   (status?'<p class="note">'+status.replace(/[<>&]/g,'')+'</p>':'');
  const i=$('syncIn');if(i)i.onclick=login;
  const o=$('syncOut');if(o)o.onclick=()=>auth.signOut();
}
A.onSave=push;
const prev=A.onRender;A.onRender=()=>{prev&&prev();draw()};
init();
})();
