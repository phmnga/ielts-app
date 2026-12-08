/* Thư viện riêng của Nga: danh sách tài liệu đã lọc theo giai đoạn, được mã hóa (AES-GCM).
   Chỉ mở được bằng mật mã. Tài liệu vẫn nằm trên Google Drive của Nga; app chỉ mở bản xem trước. */
(function(){
const A=window.APP;if(!A)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PK='nga-lib-pass';
let LIB=null,MSG='',OPEN=null,BUSY=false,FILTER='';
const vi=()=>A.S.lang!=='en';
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function unlock(pass,remember){
  BUSY=true;MSG='';draw();
  try{
    const f=await (await fetch('library.enc.json',{cache:'no-cache'})).json();
    const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(f.salt),iterations:f.it,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
    const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(f.iv)},key,b64(f.data));
    LIB=JSON.parse(new TextDecoder().decode(pt)).items;
    if(remember)try{localStorage.setItem(PK,pass)}catch(e){}
  }catch(e){MSG=vi()?'Sai mật mã, hoặc chưa tải được thư viện.':'Wrong password, or the library could not load.';try{localStorage.removeItem(PK)}catch(x){}}
  BUSY=false;draw();
}
/* link Drive → link xem trước nhúng được */
function embed(u){
  let m=u.match(/drive\.google\.com\/file\/d\/([^/?]+)/);
  if(m){const rk=(u.match(/resourcekey=([^&]+)/)||[])[1];return 'https://drive.google.com/file/d/'+m[1]+'/preview'+(rk?'?resourcekey='+rk:'')}
  m=u.match(/drive\.google\.com\/drive\/folders\/([^/?]+)/)||u.match(/drive\.google\.com\/open\?id=([^&]+)/);
  if(m)return 'https://drive.google.com/embeddedfolderview?id='+m[1]+'#list';
  return '';
}
const icon=it=>/youtube/.test(it.u)?'▶️':/drive\.google/.test(it.u)?(/folders|open\?id/.test(it.u)?'📁':'📄'):'🌐';
function viewer(){
  let el=$('libView');if(!el){el=document.createElement('div');el.id='libView';el.className='libview';document.body.appendChild(el)}
  if(!OPEN){el.classList.remove('on');el.innerHTML='';document.body.style.overflow='';return}
  const it=OPEN,src=embed(it.u);
  el.innerHTML='<div class="libbar"><b>'+icon(it)+' '+esc(it.t)+'</b><div style="display:flex;gap:8px"><a class="btn ghost mini" href="'+esc(it.u)+'" target="_blank" rel="noopener">'+(vi()?'Mở ở Drive':'Open in Drive')+'</a><button type="button" class="mini" data-libx="close">'+(vi()?'Đóng':'Close')+'</button></div></div><p class="note libhow">💡 '+esc(it.h)+'</p><iframe src="'+esc(src)+'" allow="autoplay" title="'+esc(it.t)+'"></iframe>';
  el.classList.add('on');document.body.style.overflow='hidden';
}
function draw(){
  const me=$('v-me');if(!me)return;
  let el=$('libBox');
  if(!el){const anchor=$('resBox')||$('syncBox');if(!anchor)return;el=document.createElement('section');el.id='libBox';anchor.parentNode.insertBefore(el,anchor)}
  const V=vi();
  let h='<h2>📚 '+(V?'Thư viện riêng của Nga':'Nga\'s private library')+'</h2><div class="panel">';
  if(!LIB){
    h+='<p class="note" style="margin-top:0">'+(V?'Tài liệu bạn tổng hợp, đã lọc theo 3 giai đoạn. Được khóa bằng mật mã, người khác mở app cũng không thấy.':'Your collected materials, filtered by stage. Locked with a password.')+'</p>'+
     '<form id="libForm" class="lkform"><input id="libPass" class="gapin" type="password" placeholder="'+(V?'Nhập mật mã':'Password')+'" autocomplete="current-password"><button type="submit"'+(BUSY?' disabled':'')+'>'+(BUSY?'…':(V?'Mở khóa':'Unlock'))+'</button></form>'+
     '<label class="note" style="display:flex;gap:6px;align-items:center;margin-top:8px"><input type="checkbox" id="libRem" checked> '+(V?'Nhớ trên máy này':'Remember on this device')+'</label>'+(MSG?'<p class="sp-status">'+esc(MSG)+'</p>':'');
  }else{
    const skills=[...new Set(LIB.map(i=>i.k))];
    h+='<div class="shRow" style="margin-top:0"><button type="button" class="chipb'+(FILTER?'':' on')+'" data-libf="">'+(V?'Tất cả':'All')+'</button>'+skills.map(k=>'<button type="button" class="chipb'+(FILTER===k?' on':'')+'" data-libf="'+esc(k)+'">'+esc(k)+'</button>').join('')+'</div>';
    const stages=[...new Set(LIB.map(i=>i.s))];
    stages.forEach(s=>{const list=LIB.map((it,i)=>({it,i})).filter(o=>o.it.s===s&&(!FILTER||o.it.k===FILTER));if(!list.length)return;
      const later=/Để sau/.test(s);
      h+=(later?'<details><summary class="libstage">'+esc(s)+' ('+list.length+')</summary>':'<h3 class="libstage">'+esc(s)+'</h3>')+'<div class="liblist">'+list.map(({it,i})=>{const emb=embed(it.u);
        return '<div class="libitem"><span class="libic">'+icon(it)+'</span><div class="libtx"><b>'+esc(it.t)+'</b><span class="note">'+esc(it.k)+' · '+esc(it.l)+'</span><span>'+esc(it.h)+'</span></div>'+(emb?'<button type="button" class="mini" data-libo="'+i+'">'+(V?'Xem':'View')+'</button>':'<a class="btn ghost mini" href="'+esc(it.u)+'" target="_blank" rel="noopener">'+(V?'Mở':'Open')+' ↗</a>')+'</div>'}).join('')+'</div>'+(later?'</details>':'')});
    h+='<div class="qnav"><span class="note">'+LIB.length+' '+(V?'tài liệu':'items')+'</span><button type="button" class="ghost mini" data-libx="lock">🔒 '+(V?'Khóa lại':'Lock')+'</button></div>';
  }
  el.innerHTML=h+'</div>';
}
document.addEventListener('submit',e=>{if(e.target.id!=='libForm')return;e.preventDefault();const p=($('libPass').value||'').trim();if(p)unlock(p,($('libRem')||{}).checked)});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-libo],[data-libx],[data-libf]');if(!b)return;
  if(b.dataset.libo!=null){OPEN=LIB[+b.dataset.libo];viewer();return}
  if(b.dataset.libf!=null){FILTER=b.dataset.libf;draw();return}
  if(b.dataset.libx==='close'){OPEN=null;viewer();return}
  if(b.dataset.libx==='lock'){LIB=null;try{localStorage.removeItem(PK)}catch(x){}draw()}
});
const prev=A.onRender;A.onRender=()=>{if(prev)prev();if(!$('libBox')||!document.activeElement||document.activeElement.id!=='libPass')draw()};
let saved='';try{saved=localStorage.getItem(PK)||''}catch(e){}
draw();if(saved)unlock(saved,true);
A.openLibrary=()=>{const t=document.querySelector('[data-v="me"]');if(t)t.click();setTimeout(()=>{const el=$('libBox');if(el)el.scrollIntoView({behavior:'smooth'})},50)};
})();
