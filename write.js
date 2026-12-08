/* Tab Viết: đoạn ngắn, Task 1 (biểu đồ), Task 2 (bài luận). AI Gemini chấm theo 4 tiêu chí IELTS Writing.
   Đề và số liệu do Claude tự soạn (số liệu giả định), không chép từ sách có bản quyền. */
(function(){
const A=window.APP;if(!A)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DKEY='nga-ielts-wdraft';

const PARA=[
 'Describe your hometown. What do you like and dislike about it?',
 'Write about your daily routine on a weekday.',
 'Describe your best friend and explain why you like him or her.',
 'Write about a trip you enjoyed. Where did you go and what did you do?',
 'What do you usually do at the weekend? Why do you enjoy it?',
 'Describe your favourite food and how it is made.',
 'Write about a skill you want to learn and explain why.',
 'Describe your home. Which room do you like most?',
 'Do you prefer studying alone or with other people? Explain why.',
 'Write about how you use your phone every day.',
 'Describe a festival in your country and what people do.',
 'Write about a job you would like to have in the future.'
];
const T2=[
 'Some people think that young people should be required to do unpaid work in their local community. To what extent do you agree or disagree?',
 'Many people now work from home using technology. What are the advantages and disadvantages of this?',
 'Some people believe that university education should be free for everyone. Others think students should pay. Discuss both views and give your opinion.',
 'In many cities, traffic is becoming a serious problem. What are the causes of this problem and what solutions can you suggest?',
 'Children today spend too much time on screens. To what extent do you agree or disagree?',
 'Some people think that the government should spend more money on public transport than on building new roads. Do you agree or disagree?',
 'More and more people are moving from the countryside to big cities. Why is this happening? Is it a positive or negative development?',
 'Some people say that learning a foreign language is a waste of time because of translation apps. To what extent do you agree or disagree?',
 'Fast food is becoming more popular in many countries. What are the reasons for this and what effects does it have?',
 'Some people believe that schools should teach practical skills such as cooking and managing money. Others think schools should focus on academic subjects. Discuss both views and give your opinion.',
 'Tourism brings many benefits to a country, but it can also cause problems. Do the advantages outweigh the disadvantages?',
 'Some people think that older workers are more valuable to a company than younger workers. To what extent do you agree or disagree?'
];
const T1=[
 {id:'c1',type:'line',title:'Number of visitors to three museums in a city, 2015 to 2025',unit:'thousand visitors',labels:['2015','2017','2019','2021','2023','2025'],series:[{name:'History Museum',vals:[120,135,150,60,140,170]},{name:'Art Museum',vals:[80,85,95,40,110,130]},{name:'Science Museum',vals:[150,140,130,50,90,100]}]},
 {id:'c2',type:'bar',title:'How people travelled to work in a city, 2005 and 2025',unit:'% of workers',labels:['Car','Bus','Motorbike','Bicycle','Walking'],series:[{name:'2005',vals:[15,20,45,12,8]},{name:'2025',vals:[30,25,30,5,10]}]},
 {id:'c3',type:'line',title:'Average monthly rainfall in two cities',unit:'mm',labels:['Jan','Mar','May','Jul','Sep','Nov'],series:[{name:'City A',vals:[20,40,180,260,300,90]},{name:'City B',vals:[110,90,60,30,50,120]}]},
 {id:'c4',type:'bar',title:'Hours per week spent on different activities by teenagers, 2015 and 2025',unit:'hours per week',labels:['Social media','Sport','Reading','Homework','TV'],series:[{name:'2015',vals:[6,5,4,10,12]},{name:'2025',vals:[15,4,2,9,5]}]},
 {id:'c5',type:'table',title:'Household spending on four items in three countries, 2024',unit:'% of income',labels:['Food','Housing','Transport','Leisure'],series:[{name:'Country X',vals:[35,25,10,5]},{name:'Country Y',vals:[20,35,15,12]},{name:'Country Z',vals:[25,30,20,8]}]},
 {id:'c6',type:'bar',title:'Students choosing three subjects at one university, 2010 to 2025',unit:'number of students',labels:['2010','2015','2020','2025'],series:[{name:'Business',vals:[400,450,520,600]},{name:'Engineering',vals:[350,360,340,330]},{name:'Computer science',vals:[150,260,420,610]}]}
];

const TX={
 vi:{title:'Viết',intro:'Viết bài, AI chấm theo 4 tiêu chí IELTS và sửa từng câu.',para:'Đoạn ngắn',para_d:'80 đến 120 từ, chủ đề quen thuộc. Bắt đầu ở đây.',t1:'Task 1: tả biểu đồ',t1_d:'Ít nhất 150 từ, 20 phút.',t2:'Task 2: bài luận',t2_d:'Ít nhất 250 từ, 40 phút.',
  pick:'Chọn đề',aiNew:'AI tạo biểu đồ mới',making:'AI đang tạo đề...',back:'Quay lại',words:'từ',min:'tối thiểu',submit:'Nộp bài cho AI chấm',grading:'AI đang chấm bài...',
  timer:'Bấm giờ',stop:'Dừng',overall:'Band ước tính',tr1:'Task Achievement (đáp ứng đề)',tr2:'Task Response (trả lời đề)',cc:'Coherence & Cohesion (mạch lạc)',lr:'Lexical Resource (từ vựng)',gra:'Grammar (ngữ pháp)',
  summary:'Nhận xét chung',fix:'Sửa lỗi',better:'Bài viết lại (gợi ý)',tips:'Lần sau hãy',again:'Viết lại bài này',other:'Chọn đề khác',done:'Xong, đánh dấu khối Đọc và viết',
  needKey:'Cần nhập API key Gemini ở tab Nói trước nhé.',short:'Bài còn ngắn quá, viết thêm một chút nhé.',fail:'AI chưa chấm được, thử lại sau ít phút.',limit:'Đã hết lượt AI miễn phí tạm thời, đợi 1 phút rồi thử lại.',
  hist:'Bài đã viết',none:'Chưa có bài nào. Bắt đầu với một đoạn ngắn nhé!',note:'Điểm do AI ước tính để luyện tập, có thể lệch so với giám khảo thật.',tip1:'Gợi ý: câu mở đầu nói biểu đồ cho thấy gì, đoạn tổng quan nêu 2 xu hướng chính, 2 đoạn chi tiết có số liệu.',tip2:'Gợi ý: mở bài nêu ý kiến, 2 đoạn thân bài mỗi đoạn 1 ý chính có ví dụ, kết bài nhắc lại ý kiến.',tipp:'Gợi ý: câu chủ đề, 3 đến 4 câu giải thích hoặc ví dụ, câu kết.',
  data:'Số liệu',saved:'Đã lưu nháp'},
 en:{title:'Writing',intro:'Write, then AI scores you on the 4 IELTS criteria and corrects each sentence.',para:'Short paragraph',para_d:'80 to 120 words on a familiar topic. Start here.',t1:'Task 1: describe a chart',t1_d:'At least 150 words, 20 minutes.',t2:'Task 2: essay',t2_d:'At least 250 words, 40 minutes.',
  pick:'Choose a question',aiNew:'AI makes a new chart',making:'AI is making a question...',back:'Back',words:'words',min:'minimum',submit:'Submit for AI marking',grading:'AI is marking...',
  timer:'Timer',stop:'Stop',overall:'Estimated band',tr1:'Task Achievement',tr2:'Task Response',cc:'Coherence & Cohesion',lr:'Lexical Resource',gra:'Grammatical Range & Accuracy',
  summary:'Overall comment',fix:'Corrections',better:'Rewritten version (suggestion)',tips:'Next time',again:'Rewrite this one',other:'Choose another question',done:'Done, tick Reading and writing',
  needKey:'Please add your Gemini API key in the Speaking tab first.',short:'Your text is too short, write a bit more.',fail:'AI could not mark it, try again in a few minutes.',limit:'Free AI limit reached for now, wait a minute and try again.',
  hist:'Your writing',none:'Nothing yet. Start with a short paragraph!',note:'Scores are AI estimates for practice and may differ from a real examiner.',tip1:'Tip: say what the chart shows, give an overview of 2 main trends, then 2 detail paragraphs with numbers.',tip2:'Tip: give your opinion in the introduction, 2 body paragraphs with one main idea and an example each, then a conclusion.',tipp:'Tip: a topic sentence, 3 or 4 sentences of reasons or examples, a closing sentence.',
  data:'Data',saved:'Draft saved'}
};
const t=()=>TX[A.S.lang==='en'?'en':'vi'];
const MIN={para:80,t1:150,t2:250},TIME={para:15,t1:20,t2:40};
let W={kind:'',q:null,res:null,busy:false,msg:'',sec:0,tick:null};
const WS=()=>{if(!Array.isArray(A.S.write))A.S.write=[];return A.S.write};
const aiCharts=()=>{if(!Array.isArray(A.S.wcharts))A.S.wcharts=[];return A.S.wcharts};
const count=s=>(String(s).trim().match(/[A-Za-z0-9'’-]+/g)||[]).length;

/* ---------- vẽ biểu đồ SVG ---------- */
const COL=['#2468d6','#f08a24','#2bb673','#a35ad8'];
function chartSVG(c){
  if(c.type==='table'){
    return '<div class="wtable"><table><thead><tr><th></th>'+c.labels.map(l=>'<th>'+esc(l)+'</th>').join('')+'</tr></thead><tbody>'+c.series.map(s=>'<tr><th>'+esc(s.name)+'</th>'+s.vals.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table><p class="note">'+esc(c.unit)+'</p></div>';
  }
  const Wd=560,H=300,L=48,R=12,Tp=14,B=40,pw=Wd-L-R,ph=H-Tp-B;
  const all=c.series.flatMap(s=>s.vals);let max=Math.max(...all,1);
  const step=Math.pow(10,Math.floor(Math.log10(max)));max=Math.ceil(max/step)*step;if(max/step<4)max=Math.ceil(max/(step/2))*(step/2);
  const y=v=>Tp+ph-(v/max)*ph;let g='';
  for(let i=0;i<=4;i++){const v=max*i/4,yy=y(v);g+='<line x1="'+L+'" x2="'+(Wd-R)+'" y1="'+yy+'" y2="'+yy+'" stroke="currentColor" stroke-opacity=".15"/><text x="'+(L-6)+'" y="'+(yy+4)+'" text-anchor="end" font-size="11" fill="currentColor">'+(+v.toFixed(1))+'</text>'}
  const n=c.labels.length,bw=pw/n;
  c.labels.forEach((l,i)=>{g+='<text x="'+(L+bw*i+bw/2)+'" y="'+(H-B+16)+'" text-anchor="middle" font-size="11" fill="currentColor">'+esc(l)+'</text>'});
  if(c.type==='bar'){
    const k=c.series.length,w=Math.min(26,(bw*0.8)/k);
    c.series.forEach((s,j)=>s.vals.forEach((v,i)=>{const x=L+bw*i+bw/2-(w*k)/2+w*j;g+='<rect x="'+x+'" y="'+y(v)+'" width="'+(w-2)+'" height="'+(Tp+ph-y(v))+'" rx="3" fill="'+COL[j%4]+'"><title>'+esc(s.name+': '+v)+'</title></rect>'}));
  }else{
    c.series.forEach((s,j)=>{const pts=s.vals.map((v,i)=>(L+bw*i+bw/2)+','+y(v)).join(' ');g+='<polyline points="'+pts+'" fill="none" stroke="'+COL[j%4]+'" stroke-width="2.5"/>'+s.vals.map((v,i)=>'<circle cx="'+(L+bw*i+bw/2)+'" cy="'+y(v)+'" r="3.5" fill="'+COL[j%4]+'"><title>'+esc(s.name+': '+v)+'</title></circle>').join('')});
  }
  const leg='<div class="wleg">'+c.series.map((s,j)=>'<span><i style="background:'+COL[j%4]+'"></i>'+esc(s.name)+'</span>').join('')+'</div>';
  return '<figure class="wchart"><svg viewBox="0 0 '+Wd+' '+H+'" role="img" aria-label="'+esc(c.title)+'">'+g+'</svg>'+leg+'<figcaption class="note">'+esc(c.unit)+'</figcaption></figure>';
}
const chartText=c=>c.title+' (unit: '+c.unit+', chart type: '+c.type+'). Categories: '+c.labels.join(', ')+'. '+c.series.map(s=>s.name+': '+s.vals.join(', ')).join('; ')+'.';

/* ---------- màn hình ---------- */
function home(){
  const x=t();
  let h='<div class="sp-head"><h2>'+x.title+'</h2></div><p class="sub" style="margin-bottom:12px">'+x.intro+'</p><div class="modes">'+
   ['para','t1','t2'].map(k=>'<button type="button" class="mode'+(W.kind===k?' sel':'')+'" data-w="kind" data-k="'+k+'"><b>'+x[k]+'</b><span>'+x[k+'_d']+'</span></button>').join('')+'</div>';
  if(W.kind){
    h+='<h3 style="margin-top:18px">'+x.pick+'</h3>';
    if(W.kind==='t1'){
      const list=[...T1,...aiCharts()];
      h+='<div class="lgrid">'+list.map((c,i)=>'<button type="button" class="lcard'+(done(c.title)?' got':'')+'" data-w="q" data-i="'+i+'"><span class="lnum">'+(c.ai?'AI':esc(c.type))+'</span><b>'+esc(c.title)+'</b>'+(done(c.title)?'<span>'+esc(done(c.title))+'</span>':'')+'</button>').join('')+'</div>'+
       '<div class="qnav"><span></span><button type="button" class="ghost" data-w="aichart"'+(W.busy?' disabled':'')+'>'+(W.busy?x.making:x.aiNew)+'</button></div>';
    }else{
      const list=W.kind==='para'?PARA:T2;
      h+='<div class="wlist">'+list.map((p,i)=>'<button type="button" class="lcard wq'+(done(p)?' got':'')+'" data-w="q" data-i="'+i+'"><span class="lnum">'+(i+1)+'</span><b>'+esc(p)+'</b>'+(done(p)?'<span>'+esc(done(p))+'</span>':'')+'</button>').join('')+'</div>';
    }
  }
  if(W.msg)h+='<p class="sp-status">'+esc(W.msg)+'</p>';
  h+=histHTML();
  return h;
}
function done(title){const r=WS().filter(w=>w.prompt===title).pop();return r?('Band '+r.overall+' · '+r.date):''}
function histHTML(){
  const x=t(),list=WS().slice(-8).reverse();
  return '<h3 style="margin-top:20px">'+x.hist+'</h3>'+(list.length?'<div class="wlist">'+list.map(w=>'<div class="lcard"><span class="lnum">'+esc(x[w.kind]||w.kind)+' · '+esc(w.date)+'</span><b>Band '+esc(w.overall)+'</b><span>'+esc(String(w.prompt).slice(0,90))+(String(w.prompt).length>90?'...':'')+'</span></div>').join('')+'</div>':'<p class="note">'+x.none+'</p>');
}
function editor(){
  const x=t(),q=W.q,isC=W.kind==='t1',title=isC?q.title:q;
  const tip=x[W.kind==='t1'?'tip1':W.kind==='t2'?'tip2':'tipp'];
  const draft=(JSON.parse(localStorage.getItem(DKEY)||'{}'))[title]||'';
  let task='<div class="panel"><p class="lnum wtag">'+x[W.kind]+'</p>';
  if(isC)task+='<p><b>'+esc(q.title)+'</b></p><p>The '+(q.type==='table'?'table':'chart')+' below gives information about this topic. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.</p>'+chartSVG(q);
  else if(W.kind==='t2')task+='<p><b>'+esc(q)+'</b></p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.</p>';
  else task+='<p><b>'+esc(q)+'</b></p><p>Write 80 to 120 words.</p>';
  task+='<p class="note">'+tip+'</p></div>';
  const tm=W.tick?Math.floor(W.sec/60)+':'+String(W.sec%60).padStart(2,'0'):'';
  let h='<div class="sp-head"><h2>'+x.title+'</h2><button type="button" class="ghost mini" data-w="back">'+x.back+'</button></div><div class="rgrid">'+task+
   '<div class="panel"><textarea id="wText" rows="14" spellcheck="false" autocapitalize="sentences" placeholder="Start writing here...">'+esc(W.res?W.res.text:draft)+'</textarea>'+
   '<div class="qnav" style="align-items:center"><span class="note" id="wCount" style="margin:0">'+count(W.res?W.res.text:draft)+' '+x.words+' ('+x.min+' '+MIN[W.kind]+')</span>'+
   '<button type="button" class="ghost mini" data-w="timer">'+(W.tick?x.stop+' '+tm:x.timer+' '+TIME[W.kind]+':00')+'</button></div>'+
   (W.res?'':'<div class="qnav"><span></span><button type="button" data-w="submit"'+(W.busy?' disabled':'')+'>'+(W.busy?x.grading:x.submit)+'</button></div>')+
   (W.msg?'<p class="sp-status">'+esc(W.msg)+'</p>':'')+'</div></div>';
  if(W.res)h+=resultHTML();
  return h;
}
function resultHTML(){
  const x=t(),s=W.res.s;
  const row=(k,lab,v)=>'<div class="trow"><span>'+lab+'</span><b>'+esc(v)+'</b><div class="bar"><i style="width:'+(Number(v)/9*100)+'%"></i></div></div>';
  return '<div class="qcard res" style="margin-top:16px"><h3>'+x.overall+'</h3><p><span class="num big">'+esc(s.overall)+'</span></p>'+
   row('tr',W.kind==='t1'?x.tr1:x.tr2,s.tr)+row('cc',x.cc,s.cc)+row('lr',x.lr,s.lr)+row('gra',x.gra,s.gra)+'<p class="note">'+x.note+'</p>'+
   (s.summary?'<h3 style="margin-top:14px">'+x.summary+'</h3><p>'+esc(s.summary)+'</p>':'')+
   ((s.corrections||[]).length?'<div class="fb" style="text-align:left"><b>'+x.fix+'</b>'+s.corrections.map(c=>'<p><s>'+esc(c.wrong)+'</s> → <strong>'+esc(c.right)+'</strong><br><span>'+esc(c.why)+'</span></p>').join('')+'</div>':'')+
   (s.improved?'<h3 style="margin-top:14px">'+x.better+'</h3><div class="panel wbetter">'+esc(s.improved).split('\n').filter(Boolean).map(p=>'<p>'+p+'</p>').join('')+'</div>':'')+
   ((s.tips||[]).length?'<h3 style="margin-top:14px">'+x.tips+'</h3><ul>'+s.tips.map(z=>'<li>'+esc(z)+'</li>').join('')+'</ul>':'')+
   '<div class="qnav"><button type="button" class="ghost" data-w="again">'+x.again+'</button><button type="button" data-w="done">'+x.done+'</button></div></div>';
}
function draw(){
  const r=$('writeRoot');if(!r)return;
  r.innerHTML=W.q?editor():home();
  const ta=$('wText');
  if(ta&&!W.res)ta.oninput=()=>{const x=t();$('wCount').textContent=count(ta.value)+' '+x.words+' ('+x.min+' '+MIN[W.kind]+')';const d=JSON.parse(localStorage.getItem(DKEY)||'{}');d[W.kind==='t1'?W.q.title:W.q]=ta.value;localStorage.setItem(DKEY,JSON.stringify(d))};
}

/* ---------- AI ---------- */
function parse(raw){return JSON.parse((String(raw).match(/\{[\s\S]*\}/)||[raw])[0])}
const half=v=>{v=Number(v);if(!isFinite(v))return 0;return Math.max(0,Math.min(9,Math.round(v*2)/2))};
async function grade(){
  const x=t(),ta=$('wText'),text=ta?ta.value.trim():'';
  if(!A.gem||!A.S.ai||!A.S.ai.key){W.msg=x.needKey;draw();return}
  if(count(text)<Math.round(MIN[W.kind]*0.4)){W.msg=x.short;draw();return}
  W.busy=true;W.msg='';draw();
  const fb=A.S.lang==='en'?'English':'Vietnamese';
  const task=W.kind==='t1'?'IELTS Academic Writing Task 1. The task: summarise the chart. Data: '+chartText(W.q):W.kind==='t2'?'IELTS Writing Task 2 essay. Question: '+W.q:'a short practice paragraph (80 to 120 words), marked with IELTS Writing criteria. Question: '+W.q;
  const sys='You are a fair, experienced IELTS Writing examiner and a kind teacher for a Vietnamese learner at about IELTS 3.0 to 4.0 who wants 6.5. Mark strictly by the official public IELTS Writing band descriptors; do not inflate scores. Word count is '+count(text)+(MIN[W.kind]?' (minimum '+MIN[W.kind]+')':'')+'; under-length answers lose marks in Task Achievement/Response. Respond ONLY with JSON: {"tr": number, "cc": number, "lr": number, "gra": number, "overall": number (all 0 to 9 in steps of 0.5; overall is the average rounded to the nearest 0.5), "summary": string (2 to 3 short sentences in '+fb+', encouraging but honest), "corrections": [{"wrong": string (exact words from the text), "right": string, "why": string (very short, in '+fb+')}] (the 3 to 8 most important grammar or vocabulary mistakes), "improved": string (a rewritten version of the learner\'s text at about band 6.5 to 7, keeping their ideas, paragraphs separated by \\n), "tips": [string] (3 short, concrete actions for next time, in '+fb+')}.';
  try{
    const raw=await A.gem([{role:'user',parts:[{text:'Task: '+task+'\n\nLearner\'s answer:\n'+text}]}],sys);
    const j=parse(raw);['tr','cc','lr','gra'].forEach(k=>j[k]=half(j[k]));
    j.overall=half(j.overall||((j.tr+j.cc+j.lr+j.gra)/4));
    W.res={text,s:j};
    WS().push({date:A.ymd(new Date()),kind:W.kind,prompt:W.kind==='t1'?W.q.title:W.q,words:count(text),tr:j.tr,cc:j.cc,lr:j.lr,gra:j.gra,overall:j.overall});
    A.S.write=WS().slice(-60);
    const d=JSON.parse(localStorage.getItem(DKEY)||'{}');delete d[W.kind==='t1'?W.q.title:W.q];localStorage.setItem(DKEY,JSON.stringify(d));
    A.save();
  }catch(e){W.msg=e&&e.message==='LIMIT'?x.limit:x.fail}
  W.busy=false;draw();
}
async function aiChart(){
  const x=t();
  if(!A.gem||!A.S.ai||!A.S.ai.key){W.msg=x.needKey;draw();return}
  W.busy=true;W.msg='';draw();
  const prompt='Create a NEW IELTS Academic Writing Task 1 chart with realistic invented data for practice. Choose type "line" (a trend over 5 or 6 time points) or "bar" (4 or 5 categories). 2 or 3 series. Respond ONLY with JSON: {"type":"line"|"bar","title": string (what the chart shows, with place and years, no final full stop),"unit": string,"labels":[string],"series":[{"name":string,"vals":[number]}]}. Every vals array must have the same length as labels. Avoid these titles: '+[...T1,...aiCharts()].map(c=>c.title).join('; ');
  try{
    const j=parse(await A.gem([{role:'user',parts:[{text:prompt}]}],'You are an experienced IELTS teacher who writes clear, accurate practice material.'));
    if(!Array.isArray(j.labels)||!Array.isArray(j.series)||!j.series.length||j.series.some(s=>!Array.isArray(s.vals)||s.vals.length!==j.labels.length))throw 0;
    const c={id:'ac'+Date.now(),ai:true,type:j.type==='bar'?'bar':'line',title:String(j.title),unit:String(j.unit||''),labels:j.labels.map(String),series:j.series.slice(0,4).map(s=>({name:String(s.name),vals:s.vals.map(Number)}))};
    aiCharts().push(c);A.S.wcharts=aiCharts().slice(-10);A.save();
  }catch(e){W.msg=e&&e.message==='LIMIT'?x.limit:x.fail}
  W.busy=false;draw();
}

document.addEventListener('click',e=>{
  const b=e.target.closest('[data-w]');if(!b||b.disabled||!b.closest('#writeRoot'))return;
  const k=b.dataset.w;
  if(k==='kind'){W.kind=b.dataset.k;W.msg='';draw()}
  else if(k==='q'){const i=+b.dataset.i;W.q=W.kind==='t1'?[...T1,...aiCharts()][i]:(W.kind==='para'?PARA:T2)[i];W.res=null;W.msg='';draw();window.scrollTo(0,0)}
  else if(k==='back'){W.q=null;W.res=null;W.msg='';clearInterval(W.tick);W.tick=null;draw()}
  else if(k==='submit'){clearInterval(W.tick);W.tick=null;grade()}
  else if(k==='aichart')aiChart();
  else if(k==='again'){W.res=null;W.msg='';draw()}
  else if(k==='done'){A.setDone('read',true);W.q=null;W.res=null;draw()}
  else if(k==='timer'){
    if(W.tick){clearInterval(W.tick);W.tick=null;draw();return}
    W.sec=TIME[W.kind]*60;W.tick=setInterval(()=>{W.sec--;const btn=document.querySelector('[data-w="timer"]');if(btn)btn.textContent=t().stop+' '+Math.floor(W.sec/60)+':'+String(W.sec%60).padStart(2,'0');if(W.sec<=0){clearInterval(W.tick);W.tick=null;draw()}},1000);draw();
  }
});
const prev=A.onRender;
A.onRender=()=>{if(prev)prev();if(!W.busy&&!W.tick&&!(W.q&&!W.res))draw()};
draw();
})();
