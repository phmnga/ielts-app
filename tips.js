/* Mẹo làm bài: Claude tự viết lại phương pháp chung (rút từ các tài liệu Nga gửi), không chép nguyên văn.
   Mỗi mẹo có phần giải thích ngắn và 3 câu hỏi nhanh để tự kiểm tra. */
(function(){
const A=window.APP;if(!A)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* skill: listen | read | write | speak. body: mảng đoạn (vi). q: [câu hỏi, [lựa chọn], chỉ số đúng, giải thích] */
const TIPS=[
 {id:'r-tfng',skill:'read',title:'True / False / Not Given',body:[
  'TRUE: bài nói cùng ý với câu hỏi, thường bằng từ đồng nghĩa (many → a lot of).',
  'FALSE: bài nói NGƯỢC lại câu hỏi. Hãy tìm từ trái nghĩa hoặc con số khác (increase ↔ fall, always ↔ sometimes).',
  'NOT GIVEN: bài không đủ thông tin để nói đúng hay sai. Đừng dùng hiểu biết riêng của bạn.',
  'Cách làm: gạch chân từ khoá trong câu hỏi (tên riêng, số, năm), tìm đoạn chứa nó, đọc kỹ 1–2 câu quanh đó. Câu hỏi đi theo thứ tự của bài.',
  'Cẩn thận với từ "chỉ, tất cả, luôn luôn" (only, all, always). Chỉ cần bài nói "some" là câu hỏi có "all" thành FALSE.'],
  q:[['Bài: "Some students prefer online classes." Câu: "All students prefer online classes."',['True','False','Not Given'],1,'"Some" khác "all", nên câu hỏi bị bài nói ngược lại, là FALSE.'],
     ['Bài: "The museum opened in 1990." Câu: "The museum is popular with tourists."',['True','False','Not Given'],2,'Bài chỉ nói năm mở cửa, không nói gì về khách du lịch.'],
     ['Bài: "Prices rose sharply last year." Câu: "Prices went up a lot last year."',['True','False','Not Given'],0,'"rose sharply" và "went up a lot" là từ đồng nghĩa.']]},
 {id:'r-gap',skill:'read',title:'Điền từ (gap fill)',body:[
  'Đọc đề xem giới hạn số từ: "NO MORE THAN TWO WORDS" thì viết 3 từ là sai.',
  'Đoán loại từ cần điền trước khi tìm: sau "a/the" là danh từ, sau "very" là tính từ, sau "to" thường là động từ.',
  'Từ cần điền phải lấy y nguyên trong bài, đúng chính tả, đúng số ít số nhiều.',
  'Tìm từ đồng nghĩa của các từ quanh chỗ trống để định vị câu trong bài.'],
  q:[['"The town is famous for its ____." Chỗ trống cần loại từ nào?',['Danh từ','Động từ','Trạng từ'],0,'Sau "its" (của nó) là danh từ.'],
     ['Đề cho "ONE WORD ONLY", bài viết "fresh vegetables". Bạn điền:',['fresh vegetables','vegetables','fresh vegetable'],1,'Chỉ được 1 từ, và phải giữ nguyên dạng số nhiều trong bài.'],
     ['Câu hỏi: "Workers felt less ____." Bài: "Staff said they were not as tired." Đáp án:',['staff','tired','workers'],1,'"not as tired" = "less tired".']]},
 {id:'r-skim',skill:'read',title:'Đọc lướt và tìm ý nhanh',body:[
  'Đọc lướt (skimming): đọc tiêu đề, câu đầu mỗi đoạn để biết bài nói gì. Mất khoảng 2 phút.',
  'Tìm nhanh (scanning): mắt chạy tìm tên riêng, con số, năm, chữ in hoa. Không đọc từng chữ.',
  'Làm câu dễ trước, câu khó thì đánh dấu rồi quay lại. Mỗi bài đọc chỉ nên dành 20 phút.',
  'Sau mỗi bài, lập bảng: từ trong câu hỏi → từ trong bài. Đây là cách tăng điểm Reading nhanh nhất.'],
  q:[['Muốn tìm năm 2015 trong bài, bạn nên:',['Đọc từng câu từ đầu','Tìm nhanh con số 2015','Đọc đoạn cuối trước'],1,'Số và tên riêng dễ thấy, cứ tìm nhanh (scan).'],
     ['Thi thật có 3 bài đọc trong 60 phút. Mỗi bài nên dành khoảng:',['10 phút','20 phút','30 phút'],1,'60 chia 3 là 20 phút.'],
     ['Gặp câu khó, bạn nên:',['Ngồi nghĩ đến khi ra','Đánh dấu, làm câu khác rồi quay lại','Bỏ trống luôn'],1,'Không mất điểm vì sai, đừng để trống, nhưng đừng kẹt lâu.']]},
 {id:'l-form',skill:'listen',title:'Listening Part 1: điền form',body:[
  'Đọc trước câu hỏi trong 30 giây được cho. Đoán xem cần số, tên, ngày hay địa chỉ.',
  'Tên thường được đánh vần từng chữ. Luyện bảng chữ cái: dễ nhầm A/E/I, G/J, B/V, M/N.',
  'Số điện thoại: "double 5" là 55, "oh" là 0. Giá tiền nhớ có đơn vị.',
  'Người nói hay sửa lại: "It\'s on the 15th… sorry, the 16th." Đáp án là thông tin sau cùng.',
  'Viết đúng chính tả. Sai chính tả là mất điểm.'],
  q:[['Bạn nghe "double seven, oh, three". Viết là:',['7703','77 03','7 7 0 3'],0,'double seven = 77, oh = 0.'],
     ['"The meeting is on Tuesday. Oh no, I mean Wednesday." Đáp án:',['Tuesday','Wednesday','Cả hai'],1,'Thông tin được sửa lại mới là đáp án.'],
     ['Chữ dễ nhầm khi đánh vần:',['A và E','A và Z','K và O'],0,'Âm "ây" (A) và "i" (E) rất dễ nhầm.']]},
 {id:'l-way',skill:'listen',title:'Cách nghe hiệu quả',body:[
  'Nghe xong một bài, mở transcript và tô những chỗ bạn nghe sai. Ghi lý do: không biết từ, nghe không ra âm nối, hay không kịp đọc câu hỏi.',
  'Những câu bạn "điền lụi" mà đúng cũng phải xem lại, vì lần sau có thể sai.',
  'Chép chính tả mỗi ngày 10–15 phút giúp tai quen với âm nối và âm cuối.',
  'Thứ tự luyện dạng bài từ dễ đến khó: điền form, ghi chú, bảng, câu ngắn, rồi mới trắc nghiệm, nối, bản đồ.'],
  q:[['Sau khi nghe xong, việc quan trọng nhất là:',['Làm ngay bài khác','Xem transcript và phân tích câu sai','Chấm điểm rồi thôi'],1,'Phân tích câu sai giúp bạn biết vì sao sai.'],
     ['Dạng nào nên luyện trước?',['Bản đồ (map)','Điền form','Nối (matching)'],1,'Điền form là dạng dễ nhất, ở Part 1.'],
     ['Câu đoán bừa mà đúng thì:',['Bỏ qua','Vẫn xem lại','Tính là đã hiểu'],1,'Đúng nhờ may mắn chưa phải là hiểu.']]},
 {id:'w-t1',skill:'write',title:'Task 1: bố cục 4 đoạn',body:[
  'Đoạn 1 (mở bài): viết lại đề bằng từ khác. "The chart shows…" → "The bar chart illustrates…".',
  'Đoạn 2 (tổng quan, overview): 2 điểm nổi bật nhất, KHÔNG có số liệu. Bắt đầu bằng "Overall, …". Thiếu overview thì khó qua 5.0.',
  'Đoạn 3 và 4 (chi tiết): chia nhóm hợp lý, mỗi đoạn có số liệu và so sánh.',
  'Không nêu ý kiến hay lý do. Chỉ mô tả cái có trên biểu đồ.',
  'Viết khoảng 160–180 từ trong 20 phút.'],
  q:[['Đoạn overview nên có:',['Nhiều số liệu','Hai xu hướng chính, không số','Ý kiến của bạn'],1,'Overview tóm ý chính, không đi vào chi tiết.'],
     ['Câu nào KHÔNG nên viết ở Task 1?',['Sales rose to 50 units.','This is because people are richer.','Overall, sales increased.'],1,'Task 1 không giải thích lý do.'],
     ['Task 1 cần tối thiểu:',['100 từ','150 từ','250 từ'],1,'Ít nhất 150 từ.']]},
 {id:'w-trend',skill:'write',title:'Tả xu hướng và số liệu',body:[
  'Động từ: increase / rise / grow (tăng), decrease / fall / drop (giảm), remain stable (giữ nguyên), fluctuate (dao động), peak at (đạt đỉnh).',
  'Mức độ: slightly (nhẹ), gradually (dần dần), significantly (đáng kể), sharply / dramatically (mạnh).',
  'Hai cách viết: "Sales increased sharply" (động từ + trạng từ) hoặc "There was a sharp increase in sales" (tính từ + danh từ).',
  'Giới từ: rise TO 50 (lên tới 50), rise BY 10 (tăng thêm 10), from 2010 to 2020.',
  'number + danh từ đếm được (the number of students), amount + không đếm được (the amount of water), proportion/percentage cho phần trăm.'],
  q:[['"Sales rose ___ 20 units" (tăng thêm 20):',['to','by','at'],1,'"by" là tăng thêm bao nhiêu.'],
     ['"The ___ of water used fell."',['number','amount','percentage of'],1,'Water không đếm được nên dùng amount.'],
     ['"There was a ___ increase in prices."',['sharply','sharp','sharpen'],1,'Trước danh từ dùng tính từ: a sharp increase.']]},
 {id:'w-t2',skill:'write',title:'Task 2: bài nêu ý kiến',body:[
  'Mở bài (2 câu): viết lại đề, nêu rõ bạn đồng ý hay không.',
  'Thân bài 1 và 2: mỗi đoạn 1 ý chính. Câu chủ đề → giải thích → ví dụ.',
  'Kết bài (1–2 câu): "In conclusion, …" nhắc lại ý kiến. Không thêm ý mới.',
  'Trả lời ĐÚNG câu hỏi của đề. Đề hỏi 2 câu thì trả lời đủ cả 2.',
  'Viết khoảng 260–280 từ trong 40 phút. Task 2 chiếm 2/3 điểm Writing.'],
  q:[['Mỗi đoạn thân bài nên có:',['Nhiều ý ngắn','Một ý chính có giải thích và ví dụ','Chỉ ví dụ'],1,'Một ý được phát triển kỹ tốt hơn nhiều ý sơ sài.'],
     ['Kết bài thì:',['Thêm ý mới','Nhắc lại ý kiến','Kể ví dụ mới'],1,'Không thêm ý mới ở kết bài.'],
     ['Task 2 chiếm bao nhiêu điểm Writing?',['1/3','1/2','2/3'],2,'Task 2 nặng gấp đôi Task 1.']]},
 {id:'g-pit',skill:'write',title:'Lỗi ngữ pháp hay gặp',body:[
  'Danh từ không đếm được không có "s": information, advice, equipment, research, homework.',
  'So sánh nhất phải có "the": the highest, the most popular.',
  'Chủ ngữ số ít thì động từ thêm s: "The number of students IS…", "Each person HAS…".',
  'Hiện tại hoàn thành với since/for: "I have lived here since 2010".',
  'Đừng quên "s" ở danh từ số nhiều: many countries, two years.'],
  q:[['Câu đúng:',['I need some advices.','I need some advice.','I need an advice.'],1,'advice không đếm được.'],
     ['Câu đúng:',['The number of cars are rising.','The number of cars is rising.','Number of cars rising.'],1,'Chủ ngữ là "the number" (số ít).'],
     ['Câu đúng:',['China had highest figure.','China had the highest figure.','China had higher figure.'],1,'So sánh nhất cần "the".']]},
 {id:'s-p1',skill:'speak',title:'Speaking Part 1: trả lời 2–3 câu',body:[
  'Công thức: trả lời thẳng + lý do + ví dụ hoặc chi tiết. Ví dụ: "Yes, I do. I love cooking because it helps me relax. Last weekend I made spring rolls for my family."',
  'Đừng trả lời 1 chữ ("Yes."), cũng đừng nói quá dài. 2–3 câu, khoảng 15–20 giây.',
  'Không cần ý hay, cần nói trôi chảy và đúng ngữ pháp. Có thể nói thật hoặc "bịa" cho dễ nói.',
  'Câu nối hữu ích: To be honest…, Actually…, I\'d say…, The main reason is…'],
  q:[['Trả lời nào tốt nhất cho "Do you like music?"',['Yes.','Yes, I do. I listen to pop music on the bus because it makes me happy.','Music is a very important part of culture in every society since ancient times…'],1,'Đủ ý, có lý do, độ dài vừa phải.'],
     ['Một câu trả lời Part 1 nên dài khoảng:',['3 giây','15–20 giây','2 phút'],1,'2–3 câu là đẹp.'],
     ['Không biết trả lời gì thì:',['Im lặng','Nói "I don\'t know" rồi thôi','Nghĩ ra một câu chuyện đơn giản để nói'],2,'Giám khảo chấm cách nói, không chấm sự thật.']]},
 {id:'s-p2',skill:'speak',title:'Speaking Part 2: nói 2 phút',body:[
  '1 phút chuẩn bị: ghi từ khoá cho từng gạch đầu dòng, không viết cả câu.',
  'Bố cục: giới thiệu (cái gì) → chi tiết (khi nào, ở đâu, với ai) → câu chuyện ngắn → cảm xúc và lý do (phần "explain").',
  'Dùng đúng thì: chuyện đã qua dùng quá khứ (went, saw, was).',
  'Nói đến khi giám khảo dừng bạn. Nếu hết ý, kể thêm chi tiết về cảm xúc hoặc so sánh.'],
  q:[['Trong 1 phút chuẩn bị nên:',['Viết cả bài','Ghi từ khoá','Ngồi im nghĩ'],1,'Ghi từ khoá để nhìn mà nói.'],
     ['Kể về một chuyến đi năm ngoái, dùng thì:',['Hiện tại đơn','Quá khứ đơn','Tương lai'],1,'Chuyện đã xảy ra dùng quá khứ đơn.'],
     ['Phần "and explain why…" là chỗ để:',['Kết thúc sớm','Nói cảm xúc và lý do','Hỏi lại giám khảo'],1,'Đây là phần dễ kéo dài và ghi điểm.']]}
];
const GUIDES=[
 {id:'g-listen',skill:'listen',title:'Cấu trúc bài thi Nghe',body:[
  '4 phần (Part), 40 câu, khoảng 30 phút nghe. Thi trên giấy có thêm 10 phút chép đáp án, thi máy có 2 phút kiểm tra. Mỗi bài chỉ nghe MỘT lần.',
  'Part 1: hai người nói chuyện đời thường (đặt phòng, đăng ký). Thường là điền form: tên, số, ngày. Dễ nhất, cố đúng 8–10 câu.',
  'Part 2: một người nói về một nơi hoặc sự kiện (hướng dẫn viên, thông báo). Hay có trắc nghiệm, bản đồ (map), nối.',
  'Part 3: 2–3 người (thường là sinh viên và thầy cô) bàn về bài tập. Hay có trắc nghiệm và nối. Nghe ý cuối cùng mà họ chốt.',
  'Part 4: bài giảng học thuật, một người nói, không có chỗ nghỉ giữa. Thường điền ghi chú, mỗi chỗ 1 từ.',
  'Trước mỗi phần có thời gian đọc câu hỏi: gạch chân từ khoá, đoán loại từ cần điền.',
  'Để đạt 6.5 cần đúng khoảng 30/40 câu. Ở mức hiện tại, hãy chắc Part 1 và Part 2 trước.']},
 {id:'g-read',skill:'read',title:'Cấu trúc bài thi Đọc (Academic)',body:[
  '3 bài đọc dài, 40 câu, 60 phút, KHÔNG có thời gian chép thêm. Bài sau khó hơn bài trước.',
  'Dạng câu hỏi hay gặp: True/False/Not Given, điền từ (gap fill), trắc nghiệm, nối tiêu đề với đoạn (matching headings), nối thông tin với đoạn, nối tên người.',
  'Phần lớn câu hỏi đi theo thứ tự trong bài, trừ dạng nối tiêu đề và nối thông tin.',
  'Chia giờ: bài 1 khoảng 17 phút, bài 2 khoảng 20 phút, bài 3 khoảng 23 phút.',
  'Để đạt 6.5 cần đúng khoảng 27/40 câu. Không bị trừ điểm khi sai, nên đừng để trống.',
  'Sau mỗi bài luyện: xem lại câu sai, tìm câu trong bài chứa đáp án và ghi cặp từ đồng nghĩa (tab Đọc có nút AI giải thích).']},
 {id:'g-write',skill:'write',title:'Cấu trúc bài thi Viết (Academic)',body:[
  '60 phút, 2 bài. Task 1 nên làm 20 phút, Task 2 nên làm 40 phút. Task 2 chiếm 2/3 điểm.',
  'Task 1: tả biểu đồ (đường, cột, tròn, bảng), quy trình hoặc bản đồ, ít nhất 150 từ. Bố cục: mở bài, tổng quan, 2 đoạn chi tiết.',
  'Task 2: bài luận ít nhất 250 từ. Các dạng: nêu ý kiến (agree/disagree), thảo luận 2 quan điểm (discuss both views), ưu và nhược điểm, nguyên nhân và giải pháp, câu hỏi kép.',
  'Chấm theo 4 tiêu chí bằng nhau: trả lời đúng đề, mạch lạc, từ vựng, ngữ pháp. Tab Viết của app chấm đúng 4 tiêu chí này.',
  'Lộ trình: tháng 12 viết đoạn ngắn để quen câu đúng → tháng 1 Task 1 → tháng 2 trở đi Task 2. Mỗi bài viết xong, đọc bài mẫu trong app rồi viết lại.']},
 {id:'g-speak',skill:'speak',title:'Cấu trúc bài thi Nói',body:[
  '11–14 phút, nói chuyện trực tiếp với giám khảo, có ghi âm.',
  'Part 1 (4–5 phút): câu hỏi ngắn về bạn: quê, việc làm, sở thích. Trả lời 2–3 câu.',
  'Part 2 (3–4 phút): nhận thẻ đề, có 1 phút chuẩn bị và ghi chú, rồi nói 1–2 phút liên tục.',
  'Part 3 (4–5 phút): thảo luận sâu hơn về chủ đề Part 2: so sánh, nêu ý kiến, dự đoán. Cần lý do và ví dụ.',
  'Chấm theo 4 tiêu chí: trôi chảy và mạch lạc, từ vựng, ngữ pháp, phát âm.',
  'Trong app: luyện Part 1 tới khi AI cho khoảng 5.0–5.5 mới chuyển sang Part 2. Chế độ Part 2 có đồng hồ 1 phút chuẩn bị như thi thật.']}
];
const TX={vi:{head:'Mẹo làm bài',open:'Học mẹo',quiz:'Thử nhanh',check:'Kiểm tra',close:'Đóng',right:'Đúng',wrong:'Chưa đúng',score:(a,b)=>'Bạn đúng '+a+'/'+b,again:'Làm lại',done:'đã học',guide:'Hướng dẫn'},
          en:{head:'Exam tips',open:'Learn',quiz:'Quick check',check:'Check',close:'Close',right:'Correct',wrong:'Not quite',score:(a,b)=>'You got '+a+'/'+b,again:'Try again',done:'learned',guide:'Guide'}};
const t=()=>TX[A.S.lang==='en'?'en':'vi'];
const ST=()=>{if(!A.S.tips||typeof A.S.tips!=='object')A.S.tips={};return A.S.tips};
let OPEN=null;

function slots(){
  ['listen','read','write','speak'].forEach(sk=>{
    const root=$({listen:'listenRoot',read:'readRoot',write:'writeRoot',speak:'speakRoot'}[sk]);if(!root)return;
    let el=$('tips-'+sk);if(!el){el=document.createElement('div');el.id='tips-'+sk;el.className='tipslot';root.parentNode.insertBefore(el,root.nextSibling)}
    const list=GUIDES.filter(x=>x.skill===sk).concat(TIPS.filter(x=>x.skill===sk)),x=t();
    el.innerHTML='<h3 style="margin-top:22px">'+x.head+' & '+x.guide.toLowerCase()+'</h3><div class="lgrid">'+list.map(tp=>{const s=ST()[tp.id];return '<button type="button" class="lcard'+(s?' got':'')+(tp.q?'':' guide')+'" data-tip="'+tp.id+'"><span class="lnum">'+(tp.q?(s?'✓ '+s+'/3':x.open):x.guide)+'</span><b>'+esc(tp.title)+'</b></button>'}).join('')+'</div>';
  });
}
function modal(){
  let el=$('tipModal');if(!el){el=document.createElement('div');el.id='tipModal';el.className='tipmodal';document.body.appendChild(el)}
  if(!OPEN){el.classList.remove('on');el.innerHTML='';document.body.style.overflow='';return}
  const tp=TIPS.concat(GUIDES).find(z=>z.id===OPEN.id),x=t();el.classList.add('on');document.body.style.overflow='hidden';
  let h='<div class="tipbox"><div class="sp-head"><h2>'+esc(tp.title)+'</h2><button type="button" class="ghost mini" data-tipx="close">'+x.close+'</button></div><ul class="tiplist">'+tp.body.map(b=>'<li>'+esc(b)+'</li>').join('')+'</ul>';
  if(!tp.q){ST()[tp.id]=1;el.innerHTML=h+'<div class="qnav"><span></span><button type="button" data-tipx="close">'+x.close+'</button></div></div>';return}
  h+='<h3>'+x.quiz+'</h3>';
  tp.q.forEach((q,i)=>{const a=OPEN.a[i];
    h+='<div class="rq"><p><b>'+(i+1)+'.</b> '+esc(q[0])+'</p><div class="tfrow">'+q[1].map((o,j)=>'<button type="button" class="tfb'+(a===j?' sel':'')+(OPEN.sub&&j===q[2]?' right':'')+(OPEN.sub&&a===j&&j!==q[2]?' bad':'')+'" data-tipa="'+i+'|'+j+'"'+(OPEN.sub?' disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'+
     (OPEN.sub?'<p class="note">'+(a===q[2]?'✓ '+x.right:'✗ '+x.wrong)+'. '+esc(q[3])+'</p>':'')+'</div>'});
  if(OPEN.sub){const ok=tp.q.filter((q,i)=>OPEN.a[i]===q[2]).length;h+='<div class="qcard res"><p><span class="num big">'+ok+'</span> / 3</p><p>'+x.score(ok,3)+'</p></div><div class="qnav"><button type="button" class="ghost" data-tipx="again">'+x.again+'</button><button type="button" data-tipx="close">'+x.close+'</button></div>'}
  else h+='<div class="qnav"><span></span><button type="button" data-tipx="check"'+(Object.keys(OPEN.a).length<tp.q.length?' disabled':'')+'>'+x.check+'</button></div>';
  el.innerHTML=h+'</div>';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-tip],[data-tipa],[data-tipx]');
  if(!b){if(OPEN&&e.target.id==='tipModal'){OPEN=null;modal()}return}
  if(b.dataset.tip){OPEN={id:b.dataset.tip,a:{},sub:false};modal();const m=$('tipModal');if(m)m.scrollTop=0;return}
  if(b.dataset.tipa){const [i,j]=b.dataset.tipa.split('|').map(Number);OPEN.a[i]=j;modal();return}
  const k=b.dataset.tipx;
  if(k==='close'){OPEN=null;modal();slots()}
  else if(k==='again'){OPEN={id:OPEN.id,a:{},sub:false};modal()}
  else if(k==='check'){OPEN.sub=true;const tp=TIPS.find(z=>z.id===OPEN.id);const ok=tp.q.filter((q,i)=>OPEN.a[i]===q[2]).length;ST()[tp.id]=Math.max(ok,ST()[tp.id]||0);A.save();modal()}
});
function res(){
  const box=$('syncBox');if(!box)return;let el=$('resBox');
  if(!el){el=document.createElement('section');el.id='resBox';box.parentNode.insertBefore(el,box)}
  const vi=A.S.lang!=='en';
  el.innerHTML='<h2>'+(vi?'Tài liệu ngoài theo giai đoạn':'Outside materials by stage')+'</h2><div class="panel"><p>'+(vi?'Claude đã lọc bảng IELTS MATERIALS: tài liệu nào hợp trình độ, dùng vào tháng nào. Bảng nằm trong thư mục ISEL › IELTS trên Google Drive của bạn.':'Claude filtered your IELTS MATERIALS list by level and month. The sheet is in ISEL › IELTS on your Google Drive.')+'</p><a class="btn ghost" style="margin-top:10px" target="_blank" rel="noopener" href="https://docs.google.com/spreadsheets/d/1J30ZvSAakvsZQdOYMXCLl7AdzssFPWdENQISG7z0mio/edit">'+(vi?'Mở bảng lộ trình tài liệu':'Open the materials plan')+'</a></div>';
}
const prev=A.onRender;A.onRender=()=>{if(prev)prev();slots();res()};
slots();res();
})();
