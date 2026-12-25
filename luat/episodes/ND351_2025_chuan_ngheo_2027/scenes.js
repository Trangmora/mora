// Tập: Chuẩn hộ nghèo áp dụng từ 01/01/2027 (Nghị định 351/2025/NĐ-CP, ban hành 30/12/2025, hiệu lực 15/02/2026).
// Lên kênh 09:00 ngày 02/01/2027. Nghiêm túc, khoảng 2 phút 33 giây, không nhạc. Mở đầu bằng vxQA (khác vxCompare của ND89).
// Kiểu cảnh: vxQA, badge, thẻ ảnh + ô văn bản, dòng thời gian, sơ đồ ô + mũi tên, lưới 6 ô, vxSteps, vxTodo, vxDisclaimer.
const SRC='Nguồn: vanban.chinhphu.vn, Báo Điện tử Chính phủ, Bộ Nông nghiệp và Môi trường, VietnamPlus, VTV';
const SRC2='Nguồn: xaydungchinhsach.chinhphu.vn, Báo Điện tử Chính phủ, VietnamPlus, Nhân Dân';
// biểu tượng riêng
function icDrop(px,py,s,t0){const cx=px+s*.5,cy=py+s*.62,r=s*.27,a0=Math.PI+.55,a1=-.55,L=[cx+r*Math.cos(a0),cy+r*Math.sin(a0)],Rr=[cx+r*Math.cos(a1),cy+r*Math.sin(a1)],T=[px+s*.5,py+s*.06];
 sketch([seg(T[0],T[1],L[0],L[1],1).concat(circ(cx,cy,r,a0,a1,2)).concat(seg(Rr[0],Rr[1],T[0],T[1],3))],t0,.6,{col:BLUE})}
function icBag(px,py,s,t0){sketch([rrectS(px+s*.1,py+s*.3,s*.8,s*.56,s*.06,1),poly([[px+s*.36,py+s*.3],[px+s*.36,py+s*.16],[px+s*.64,py+s*.16],[px+s*.64,py+s*.3]],2),seg(px+s*.1,py+s*.52,px+s*.9,py+s*.52,3)],t0,.6,{})}
function icCross(px,py,s,t0){sketch([rrectS(px+s*.1,py+s*.1,s*.8,s*.8,s*.12,1),seg(px+s*.5,py+s*.26,px+s*.5,py+s*.74,2),seg(px+s*.26,py+s*.5,px+s*.74,py+s*.5,3)],t0,.6,{col:RED})}
function icBook(px,py,s,t0){sketch([poly([[px+s*.5,py+s*.24],[px+s*.08,py+s*.16],[px+s*.08,py+s*.8],[px+s*.5,py+s*.88],[px+s*.92,py+s*.8],[px+s*.92,py+s*.16],[px+s*.5,py+s*.24]],1),seg(px+s*.5,py+s*.24,px+s*.5,py+s*.88,2)],t0,.6,{})}
function sA(t){vxQA(.3,'Từ 2027, thu nhập bao nhiêu là hộ nghèo?',g('k_nto'),'Nông thôn: ≤ 2,2 triệu đồng/người/tháng','');
 txt('Đô thị: ≤ 2,8 triệu đồng/người/tháng',150,520,{size:30,a:P(g('k_dt'),.25)});
 stamp('ÁP DỤNG TỪ 01/01/2027',980,106,P(g('k_dt')+1.2,.35),{size:26,rot:-.03});
 source(SRC,P(1,.4))}
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Văn bản nào quy định',g('k_m1')],['Thế nào là hộ nghèo, hộ cận nghèo',g('k_m2')],['Áp dụng từ khi nào',g('k_m3')],['Bạn nên làm gì',g('k_m4')]];
 it.forEach(([s,ti],i)=>{const gr=i==3;box(240,170+i*100,800,80,ti-.2,gr?{col:GREEN}:{},a=>{badge(i+1,46,40,ti-.1,24,gr?GREEN:RED);txt(s,96,52,{size:32,col:gr?GREEN:INK})})});
 source(SRC,1)}
function sP(t){const t0=g('s1');title(null,'CĂN CỨ LÀ VĂN BẢN NÀO?',t0);
 photoCard('field',60,190,420,260,t0+.3,{rot:-.03});
 box(530,160,690,140,g('k_nd')-.1,{lw:6},a=>{txt('NGHỊ ĐỊNH CỦA CHÍNH PHỦ',345,46,{size:22,col:GREY,align:'center',ls:3});txt('Số 351/2025/NĐ-CP',345,108,{size:50,col:BLUE,align:'center'})});
 box(530,320,690,90,g('k_qd'),{},a=>{txt('Chuẩn nghèo đa chiều quốc gia',345,42,{size:28,align:'center'});txt('giai đoạn 2026–2030',345,74,{size:22,col:GREY,align:'center',a:P(g('k_gd'),.25)})});
 box(530,430,330,110,g('k_bh'),{},a=>{txt('BAN HÀNH',165,40,{size:18,col:GREY,align:'center',ls:3});txt('30/12/2025',165,88,{size:36,col:RED,align:'center'})});
 box(890,430,330,110,g('k_hl'),{},a=>{txt('CÓ HIỆU LỰC',165,40,{size:18,col:GREY,align:'center',ls:3});txt('15/02/2026',165,88,{size:36,col:RED,align:'center'})});
 stamp('ĐÃ BAN HÀNH',270,520,P(g('k_hl')+1.5,.35),{size:34,rot:-.05});
 source(SRC+'  ·  Ảnh minh họa',1)}
function tl4(t0,items){const x0=90,x1=1190,y=330;sketch([seg(x0,y,x1,y,9)],t0,.7,{lw:6});const n=items.length;
 items.forEach(([t,d,s],i)=>{const cx=x0+150+(x1-x0-300)*(i/(n-1));const pa=P(t,.3);if(pa<=0)return;x.save();x.globalAlpha*=pa;x.fillStyle=i==3?GREEN:RED;x.beginPath();x.arc(cx,y,14,0,6.2832);x.fill();x.restore();
  txt(d,cx,y-36,{size:32,col:i==3?GREEN:RED,align:'center',a:pa});box(cx-120,y+40,240,110,t+.1,{lw:3,col:i==3?GREEN:RED},a=>{s.split('|').forEach((w,k)=>txt(w,120,48+k*32,{size:23,align:'center'}))})})}
function sT(t){const t0=g('s2');title(null,'CHUẨN MỚI ÁP DỤNG KHI NÀO?',t0);
 tl4(t0+.2,[[t0+.3,'30/12/2025','Ban hành|NĐ 351/2025'],[t0+1.3,'15/02/2026','Nghị định|có hiệu lực'],[g('k_het'),'31/12/2026','Hết dùng|chuẩn cũ'],[g('k_moi'),'01/01/2027','Áp dụng|chuẩn mới']]);
 stamp('ĐÃ ÁP DỤNG',640,560,P(g('k_xd'),.35),{size:34,rot:-.04,col:GREEN});
 source(SRC2,1)}
function sK(t){const t0=g('s3');title(null,'CHUẨN NGHÈO ĐA CHIỀU LÀ GÌ?',t0);
 box(70,190,420,130,g('k_tn')-.2,{},a=>{txt('THU NHẬP',210,58,{size:36,align:'center'});txt('bình quân đầu người',210,98,{size:24,col:GREY,align:'center'})});
 txt('+',280,385,{size:60,col:RED,align:'center',a:P(g('k_dv')-.2,.2)});
 box(70,410,420,130,g('k_dv'),{},a=>{txt('THIẾU HỤT',210,58,{size:36,align:'center'});txt('dịch vụ xã hội cơ bản',210,98,{size:24,col:GREY,align:'center'})});
 arrow(500,365,600,365,g('k_dv')+1.2,.25);
 box(610,250,600,230,g('k_dv')+1.5,{lw:6,col:BLUE},a=>{txt('CHUẨN NGHÈO',300,90,{size:46,col:BLUE,align:'center'});txt('ĐA CHIỀU',300,150,{size:46,col:BLUE,align:'center'});txt('không chỉ nhìn vào thu nhập',300,196,{size:22,col:GREY,align:'center'})});
 source(SRC,1)}
function sG(t){const t0=g('s4');title(null,'6 DỊCH VỤ XÃ HỘI CƠ BẢN',t0);
 const it=[['Việc làm','k_g1',icBag],['Y tế','k_g2',icCross],['Giáo dục','k_g3',icBook],['Nhà ở','k_g4',(px,py,s,t)=>icon('house',px,py,s,t)],['Nước sinh hoạt|và vệ sinh','k_g5',icDrop],['Thông tin','k_g6',(px,py,s,t)=>icon('phone',px,py,s,t)]];
 it.forEach(([s,k,f],i)=>{const c=i%3,r=(i/3)|0,px=90+c*290,py=160+r*215,ti=g(k);box(px,py,260,190,ti-.1,{},a=>{});
  if(NOW>=ti){f(px+90,py+18,80,ti);const ls=s.split('|');ls.forEach((w,j)=>txt(w,px+130,py+(ls.length>1?132:150)+j*30,{size:ls.length>1?24:30,align:'center',a:P(ti,.25)}))}});
 box(990,180,240,180,g('k_12'),{lw:6,col:BLUE},a=>{txt('ĐO BẰNG',120,46,{size:20,col:GREY,align:'center',ls:3});txt('12',120,120,{size:72,col:BLUE,align:'center'});txt('chỉ số',120,160,{size:26,align:'center'})});
 box(990,380,240,180,g('k_vd'),{},a=>{txt('VÍ DỤ',120,40,{size:18,col:GREY,align:'center',ls:3});['Bảo hiểm y tế','Chất lượng nhà ở','Nguồn nước'].forEach((w,j)=>txt(w,120,84+j*34,{size:22,align:'center',a:P(g('k_vd')+j*.6,.25)}))});
 source(SRC,1)}
function sN(t){const t0=g('s5');title(null,'HỘ NGHÈO VÀ HỘ CẬN NGHÈO',t0);
 box(60,170,430,330,g('k_nt')-.1,{lw:6},a=>{txt('THU NHẬP BÌNH QUÂN',215,46,{size:20,col:GREY,align:'center',ls:2});txt('đồng/người/tháng',215,76,{size:20,col:GREY,align:'center'});
  txt('Nông thôn',215,130,{size:28,align:'center'});txt('≤ 2,2 triệu',215,184,{size:48,col:RED,align:'center',a:P(g('k_22'),.25)});
  txt('Đô thị',215,236,{size:28,align:'center',a:P(g('k_ndt'),.25)});txt('≤ 2,8 triệu',215,290,{size:48,col:RED,align:'center',a:P(g('k_ndt'),.25)})});
 arrow(500,270,600,215,g('k_3')-.3,.25);
 box(610,150,610,150,g('k_3'),{lw:6},a=>{txt('Thiếu hụt từ 3 chỉ số trở lên',305,56,{size:28,align:'center'});txt('HỘ NGHÈO',305,118,{size:46,col:RED,align:'center'})});
 arrow(500,400,600,445,g('k_d3')-.3,.25);
 box(610,370,610,150,g('k_d3'),{lw:6,col:BLUE},a=>{txt('Thiếu hụt dưới 3 chỉ số',305,56,{size:28,align:'center'});txt('HỘ CẬN NGHÈO',305,118,{size:46,col:BLUE,align:'center'})});
 txt('Cùng ngưỡng thu nhập, điều kiện sống cơ bản khá hơn hộ nghèo',640,565,{size:24,col:GREY,align:'center',a:P(g('k_ng'),.3)});
 source(SRC,1)}
function sD(t){const t0=g('s7');title(null,'ĐIỀU CẦN BIẾT THÊM',t0);
 photoCard('stilt',60,180,460,300,t0+.2,{rot:-.02});
 box(580,165,640,110,g('k_cao')-.1,{},a=>{txt('Ngưỡng thu nhập mới',320,48,{size:30,align:'center'});txt('cao hơn chuẩn giai đoạn trước',320,86,{size:24,col:GREY,align:'center'})});
 box(580,295,640,110,g('k_bc'),{col:GREY},a=>{txt('THEO BÁO CHÍ',320,36,{size:18,col:GREY,align:'center',ls:3});txt('Số hộ nghèo, cận nghèo có thể tăng',320,82,{size:28,align:'center',a:P(g('k_tang')-.6,.25)})});
 box(580,425,640,120,g('k_dp'),{lw:6,col:BLUE},a=>{txt('Địa phương có điều kiện được',320,48,{size:26,align:'center'});txt('quy định chuẩn cao hơn chuẩn quốc gia',320,90,{size:26,col:BLUE,align:'center'})});
 stamp('XEM CHUẨN CỦA TỈNH, THÀNH',290,556,P(g('k_xem'),.35),{size:24,rot:-.04});
 source(SRC+', Báo An Giang, Báo Gia Lai  ·  Ảnh minh họa',1)}
function sS(t){const t0=g('s9');title(null,'RÀ SOÁT VÀ CĂN CỨ CHÍNH SÁCH',t0);
 vxSteps(t0+.2,[[g('k_r1'),'Rà soát|theo chuẩn mới|(đợt năm 2026)'],[g('k_r2'),'Bắt đầu|từ tháng 9|năm 2026'],[g('k_r3'),'Danh sách hộ|nghèo, cận nghèo'],[g('k_r4'),'Căn cứ|chính sách|từ 01/01/2027']]);
 source(SRC2,1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Ước tính thu nhập bình quân đầu người','tổng thu nhập năm ÷ số người ÷ 12 tháng'],[g('k_e2'),'Xem chuẩn riêng của tỉnh, thành phố','nơi mình sống'],[g('k_e3'),'Thuộc diện mà chưa có tên trong danh sách?','liên hệ UBND cấp xã để được hướng dẫn'],[g('k_e4'),'Theo dõi danh sách công khai ở địa phương','để không lỡ chính sách hỗ trợ năm 2027']],'Gợi ý chung, cách ước tính là cách tính phổ thông, không thay phiếu rà soát.');
 underline(300,252,400,g('k_u1'));if(NOW>=g('s11'))underline(300,468,440,g('k_u3'));if(NOW>=g('s11'))underline(300,576,470,g('k_u4'))}
function sF(t){vxDisclaimer(g('out'),'Nghị định 351/2025/NĐ-CP · ban hành 30/12/2025 · hiệu lực 15/02/2026','Chuẩn nghèo đa chiều 2026–2030 · áp dụng xác định hộ nghèo từ 01/01/2027',g('k_src'),SRC+'  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Nghị định 351/2025/NĐ-CP  ·  ban hành 30/12/2025  ·  hiệu lực 15/02/2026  ·  áp dụng từ 01/01/2027',
 images:{field:'img/field.jpg',stilt:'img/stilt.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sT],[()=>g('s3')-.15,sK],[()=>g('s4')-.15,sG],[()=>g('s5')-.15,sN],[()=>g('s7')-.15,sD],[()=>g('s9')-.15,sS],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sF]]});
