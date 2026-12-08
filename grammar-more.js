/* Thêm 6 bài ngữ pháp (Claude tự soạn, 12/2026). Cùng định dạng với grammar-data.js. */
(function(){
const G=window.GRAMMAR;if(!G)return;
const more=[
 {id:'g17',lv:'A2',gt:'pastc',title:'Quá khứ tiếp diễn và quá khứ đơn',en:'Past continuous and past simple',th:[
  'Quá khứ tiếp diễn: was/were + V-ing. Diễn tả việc ĐANG xảy ra tại một lúc trong quá khứ: At 8 p.m. yesterday I was watching TV.',
  'Hay đi với quá khứ đơn: việc dài (tiếp diễn) bị việc ngắn (quá khứ đơn) cắt ngang: I was cooking when the phone rang.',
  'when + việc ngắn, while + việc dài: While I was walking home, it started to rain.',
  'Trong Speaking Part 2 (kể chuyện), dùng quá khứ tiếp diễn để tả bối cảnh: It was raining and everyone was waiting for the bus.'],
  easy:[['mc','At 9 o\'clock last night, I ___ dinner.',['have','was having','am having'],1,'Đang làm gì tại 1 thời điểm quá khứ: was + V-ing.'],['mc','They ___ football when it started to rain.',['were playing','was playing','played'],0,'They → were.'],['mc','I ___ my keys yesterday.',['was losing','lost','lose'],1,'Hành động ngắn, xong rồi: quá khứ đơn.'],['mc','___ I was sleeping, someone knocked on the door.',['While','When','During'],0,'while + việc dài.']],
  mid:[['mc','She ___ a shower when the lights went out.',['took','was taking','takes'],1,'Việc dài bị cắt ngang → tiếp diễn.'],['mc','When I arrived, they ___ for me.',['waited','were waiting','are waiting'],1,'Bối cảnh lúc tôi đến.'],['mc','What ___ you doing at 10 p.m. yesterday?',['did','were','was'],1,'you → were.'],['mc','He fell while he ___ down the stairs.',['ran','was running','runs'],1,'while + quá khứ tiếp diễn.']],
  hard:[['type','Chia động từ: I (read) ___ a book when my friend called.',['was reading'],'Việc dài bị cắt ngang.'],['type','Chia động từ: While we were walking, we (see) ___ an accident.',['saw'],'Việc ngắn: quá khứ đơn.'],['type','Chia động từ: It (snow) ___ when we woke up.',['was snowing'],'Bối cảnh: tiếp diễn.']]},
 {id:'g18',lv:'B1',gt:'usedto',title:'Used to: thói quen trong quá khứ',en:'Used to for past habits',th:[
  'used to + V nguyên mẫu: thói quen hoặc trạng thái trước đây, bây giờ không còn: I used to live in Hue.',
  'Phủ định: didn\'t use to + V. Câu hỏi: Did you use to + V?',
  'Đừng nhầm với be used to + V-ing (đã quen với): I am used to getting up early.',
  'Rất hữu ích cho Speaking khi so sánh quá khứ và hiện tại: When I was a child, I used to play outside, but now children use phones.'],
  easy:[['mc','I used to ___ in the countryside.',['live','living','lived'],0,'used to + V nguyên mẫu.'],['mc','She ___ like vegetables, but now she loves them.',['didn\'t use to','didn\'t used to','not used to'],0,'Phủ định: didn\'t use to.'],['mc','___ you use to play games?',['Do','Did','Were'],1,'Câu hỏi: Did you use to...?'],['mc','My town used to ___ very quiet.',['be','is','being'],0,'used to + be.']],
  mid:[['mc','I am used to ___ in English now.',['speak','speaking','spoke'],1,'be used to + V-ing: đã quen.'],['mc','When I was young, I ___ by bike to school.',['used to go','use to go','was used to go'],0,'Thói quen quá khứ.'],['mc','There ___ a cinema here, but it closed.',['used to be','was used to be','used to being'],0,'Trạng thái quá khứ.'],['mc','He finds it hard. He isn\'t used to ___ so early.',['get up','getting up','got up'],1,'be used to + V-ing.']],
  hard:[['type','Viết lại: I played the piano as a child, but I don\'t now. → I ___ the piano.',['used to play'],'used to + V.'],['type','Điền: Did you ___ to wear a uniform at school?',['use'],'Câu hỏi dùng "use", không có d.'],['type','Điền: After a year in London, she is used to ___ on the left. (drive)',['driving'],'be used to + V-ing.']]},
 {id:'g19',lv:'B1',gt:'report',title:'Câu tường thuật',en:'Reported speech',th:[
  'Thuật lại lời người khác: lùi thì 1 bậc. "I am tired" → She said (that) she was tired.',
  'Hiện tại đơn → quá khứ đơn; hiện tại tiếp diễn → quá khứ tiếp diễn; will → would; can → could; quá khứ đơn → quá khứ hoàn thành.',
  'Đổi đại từ và từ chỉ thời gian: I → he/she, today → that day, tomorrow → the next day.',
  'say không cần tân ngữ (She said that...), tell cần tân ngữ (She told me that...).',
  'Câu hỏi: "Where do you live?" → He asked me where I lived (không đảo ngữ).'],
  easy:[['mc','"I am hungry." → He said that he ___ hungry.',['is','was','were'],1,'am → was.'],['mc','She ___ me that she was busy.',['said','told','says'],1,'tell + người.'],['mc','"I will call you." → He said he ___ call me.',['will','would','can'],1,'will → would.'],['mc','"I can swim." → She said she ___ swim.',['can','could','could to'],1,'can → could.']],
  mid:[['mc','"We are studying." → They said they ___.',['are studying','were studying','studied'],1,'Hiện tại tiếp diễn → quá khứ tiếp diễn.'],['mc','"Where do you work?" → He asked me where I ___.',['work','worked','did work'],1,'Lùi thì, không đảo.'],['mc','"I saw the film." → She said she ___ the film.',['had seen','has seen','sees'],0,'Quá khứ đơn → quá khứ hoàn thành.'],['mc','"I\'ll come tomorrow." → He said he would come ___.',['tomorrow','the next day','yesterday'],1,'tomorrow → the next day.']],
  hard:[['type','Tường thuật: "I like tea." → She said that she ___ tea.',['liked'],'like → liked.'],['type','Tường thuật: "Are you ready?" → He asked me if I ___ ready.',['was'],'are → was, câu hỏi yes/no dùng if.'],['type','Điền say/tell (quá khứ): My teacher ___ us to practise every day.',['told'],'tell + người + to V.']]},
 {id:'g20',lv:'B1',gt:'compare',title:'So sánh số liệu cho Task 1',en:'Comparing numbers in Task 1',th:[
  'Gấp nhiều lần: twice as many/much as, three times as many as. Ví dụ: Men spent twice as much money as women.',
  'Bằng nhau: the same as, as many as. Ít hơn: fewer (đếm được), less (không đếm được).',
  'Phân số và phần trăm: a quarter (25%), a third (≈33%), half (50%), the majority of (hơn 50%), a small minority of.',
  'Ước lượng: approximately, around, just over, just under, nearly.',
  'Mẫu câu hay: The figure for A was higher than that for B. (that thay cho "the figure").'],
  easy:[['mc','50% = ___ of the students.',['half','a half of','the half'],0,'half of the students.'],['mc','There were ___ visitors in 2020 than in 2019.',['fewer','less','little'],0,'visitors đếm được → fewer.'],['mc','25% = ___',['a third','a quarter','a half'],1,'1/4 = a quarter.'],['mc','B sold 200 cars, A sold 100. B sold ___ many cars as A.',['twice as','two times','double as'],0,'twice as many as.']],
  mid:[['mc','Just ___ 50% means 49%.',['over','under','about'],1,'just under = hơi thấp hơn.'],['mc','The figure for Japan was higher than ___ for Korea.',['this','that','it'],1,'that = the figure.'],['mc','Over 60% of people use buses. → ___ of people use buses.',['The majority','A minority','A quarter'],0,'Hơn 50% → the majority.'],['mc','Women drank ___ coffee than men.',['fewer','less','lesser'],1,'coffee không đếm được → less.']],
  hard:[['type','Điền: About 33% = roughly a ___ of people.',['third'],'1/3 = a third.'],['type','Điền: Spending in 2020 was three times as ___ as in 2010. (much/many)',['much'],'spending không đếm được → much.'],['type','Điền: The price of rice was the ___ as the price of wheat.',['same'],'the same as.']]},
 {id:'g21',lv:'B2',gt:'cond3',title:'Câu điều kiện loại 3 và hỗn hợp',en:'Third and mixed conditionals',th:[
  'Loại 3: điều không có thật trong quá khứ. If + had + V3, would have + V3: If I had studied, I would have passed.',
  'Dùng để nói về sự tiếc nuối: If I had known, I would have helped you.',
  'Hỗn hợp: điều kiện quá khứ, kết quả hiện tại: If I had learnt English earlier, I would be more confident now.',
  'Trong Speaking Part 2 và 3, một câu loại 3 dùng đúng giúp tăng điểm ngữ pháp.'],
  easy:[['mc','If I had left earlier, I ___ the bus.',['would catch','would have caught','will catch'],1,'Loại 3: would have + V3.'],['mc','If she ___ harder, she would have passed.',['studied','had studied','has studied'],1,'If + had + V3.'],['mc','We ___ lost if we had taken a map.',['wouldn\'t have got','won\'t get','didn\'t get'],0,'would not have + V3.'],['mc','If you had told me, I ___ you.',['would have helped','would help','helped'],0,'Loại 3.']],
  mid:[['mc','If I had saved money, I ___ rich now.',['would have been','would be','will be'],1,'Hỗn hợp: kết quả hiện tại → would + V.'],['mc','If it ___ rained, we would have gone to the beach.',['hadn\'t','didn\'t','wouldn\'t'],0,'If + hadn\'t + V3.'],['mc','He would have won if he ___ the ball.',['hadn\'t dropped','didn\'t drop','wouldn\'t drop'],0,'Loại 3.'],['mc','If I had gone to bed earlier, I ___ so tired now.',['wouldn\'t be','wouldn\'t have been','won\'t be'],0,'Hỗn hợp: bây giờ.']],
  hard:[['type','Chia động từ: If I (know) ___ about the party, I would have come.',['had known'],'had + V3.'],['type','Chia động từ: If we had booked early, we (get) ___ cheaper tickets.',['would have got','would have gotten'],'would have + V3.'],['type','Chia động từ (hỗn hợp): If she had taken the job, she (live) ___ in Hanoi now.',['would live','would be living'],'Kết quả hiện tại.']]},
 {id:'g22',lv:'B2',gt:'hedge',title:'Nói thận trọng (hedging) trong Writing',en:'Hedging and cautious language',th:[
  'Viết học thuật tránh khẳng định tuyệt đối. Thay "Technology makes people lonely" bằng "Technology may make some people feel lonely".',
  'Động từ khuyết thiếu: may, might, could. Động từ: tend to, seem to, appear to.',
  'Trạng từ: often, generally, usually, in many cases. Lượng từ: some, many, most (thay vì all, everyone).',
  'Mẫu câu: It could be argued that..., There is a possibility that..., This is likely to...',
  'Không lạm dụng: mỗi đoạn 1–2 lần là đủ để bài viết tự nhiên.'],
  easy:[['mc','Chọn câu thận trọng hơn:',['All teenagers are addicted to phones.','Many teenagers tend to spend too long on their phones.','Teenagers are always on phones.'],1,'many + tend to.'],['mc','Working from home ___ reduce stress for some people.',['may','must','will always'],0,'may = có thể.'],['mc','Young people ___ to prefer online shopping.',['tend','are tend','tending'],0,'tend to + V.'],['mc','___ people agree that education is important.',['All','Most','Every'],1,'Most thận trọng hơn All.']],
  mid:[['mc','It could be ___ that fast food is a cause of obesity.',['argue','argued','arguing'],1,'It could be argued that...'],['mc','This policy is ___ to reduce traffic.',['likely','like','likes'],0,'be likely to.'],['mc','Câu nào hợp IELTS Writing nhất?',['Everyone hates exams.','Exams are useless.','Exams can cause stress for many students.'],2,'can + many.'],['mc','Prices ___ to have risen recently.',['seem','seems to','seeming'],0,'Prices (số nhiều) seem to.']],
  hard:[['type','Viết lại thận trọng: Phones cause sleep problems. → Phones ___ cause sleep problems. (động từ khuyết thiếu)',['may','might','can','could'],'may/might/can/could.'],['type','Điền: Older people ___ to read newspapers more than young people. (tend)',['tend'],'tend to + V.'],['type','Điền: It is ___ that more people will work from home in the future. (likely)',['likely'],'It is likely that...']]}
];
const have=new Set(G.map(g=>g.id));more.forEach(g=>{if(!have.has(g.id))G.push(g)});
})();
