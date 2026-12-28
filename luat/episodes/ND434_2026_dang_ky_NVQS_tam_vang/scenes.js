// Tập: Đăng ký nghĩa vụ quân sự: tạm vắng từ 3 tháng, làm trực tuyến, bớt giấy tờ (Nghị định 434/2026/NĐ-CP).
// Hiệu lực 04/12/2026. Lên kênh 09:00 ngày 06/01/2027. Nghiêm túc, không nhạc.
// Mở đầu vxBig (khác vxQA của tập NQ63 ngày 05/01/2027).
// Kiểu cảnh: vxBig, ô chọn mục, vxTimeline (2 lần), sơ đồ ô nối mũi tên, vxCompare, vxSteps, thẻ ảnh + sơ đồ, con dấu, sơ đồ ví dụ, vxTodo, vxDisclaimer.
const SRC='Nguồn: VietnamPlus, Báo Nhân Dân, VTV, Cổng Pháp luật quốc gia (phapluat.gov.vn)';
const SRC2='Nguồn: VietnamPlus, Báo Nhân Dân, Báo Quân đội Nhân dân, Báo Tin tức (TTXVN)';
function sA(t){vxBig(.3,'TẠM VẮNG TỪ','3 tháng','phải đăng ký tạm vắng nghĩa vụ quân sự');
 stamp('LÀM TRỰC TUYẾN',1040,140,P(g('k_tt')+.2,.35),{size:26,rot:-.05});
 box(250,530,780,64,g('k_ve')-.1,{lw:3},a=>{txt('Trở về: đăng ký lại trong 5 ngày làm việc (theo nghị định)',390,42,{size:24,align:'center'})});
 source(SRC,P(1,.4))}
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Văn bản','nào quy định','k_m1'],['Hồ sơ lần đầu','bớt giấy tờ gì','k_m2'],['Chuyển nơi ở,','tạm vắng','k_m3'],['Bạn nên','làm gì?','k_m4']];
 it.forEach(([a1,a2,k],i)=>{const gr=i==3,px=90+i*280,ti=g(k);box(px,230,260,230,ti-.15,gr?{col:GREEN,lw:5}:{},a=>{badge(i+1,130,52,ti,26,gr?GREEN:RED);txt(a1,130,130,{size:28,align:'center',col:gr?GREEN:INK});txt(a2,130,170,{size:24,align:'center',col:GREY})})});
 source(SRC,1)}
function sP(t){const t0=g('s1');title(null,'CĂN CỨ LÀ VĂN BẢN NÀO?',t0);
 box(140,152,1000,98,g('k_nd')-.1,{lw:6,col:BLUE},a=>{txt('Nghị định 434/2026/NĐ-CP của Chính phủ',500,44,{size:34,col:BLUE,align:'center'});txt('sửa đổi, bổ sung 6 nghị định trong lĩnh vực quân sự, quốc phòng',500,80,{size:23,align:'center',a:P(g('k_sua6'),.25)})});
 vxTimeline(g('k_hl')-.2,[[g('k_hl'),'04/12/2026','Nghị định 434/2026|có hiệu lực'],[g('k_13'),'Sửa NĐ 13/2016','quy định về đăng ký|nghĩa vụ quân sự']]);
 source(SRC,1)}
function sW(t){const t0=g('s2');title(null,'ĐĂNG KÝ NGHĨA VỤ QUÂN SỰ LÀ GÌ?',t0);
 box(70,220,300,170,g('k_cd')-.1,{lw:5},a=>{txt('CÔNG DÂN',150,52,{size:22,col:GREY,align:'center',ls:3});txt('khai báo',150,102,{size:30,align:'center'});txt('thông tin',150,140,{size:30,align:'center'})});
 arrow(385,305,455,305,g('k_bch')-.2,.18);
 box(470,220,340,170,g('k_bch'),{lw:6,col:BLUE},a=>{txt('BAN CHỈ HUY',170,62,{size:24,col:BLUE,align:'center',ls:2});txt('quân sự',170,104,{size:30,align:'center'});txt('cấp xã',170,142,{size:30,align:'center'})});
 arrow(825,305,895,305,g('k_gcn')-.2,.18);
 box(910,220,300,170,g('k_gcn'),{lw:6,col:GREEN},a=>{txt('ĐƯỢC CẤP',150,52,{size:22,col:GREY,align:'center',ls:3});txt('Giấy chứng nhận',150,102,{size:28,col:GREEN,align:'center'});txt('đăng ký NVQS',150,140,{size:28,col:GREEN,align:'center'})});
 box(290,440,700,90,g('k_ql'),{lw:3,col:GREY},a=>{txt('Để Nhà nước quản lý người',350,40,{size:26,align:'center'});txt('trong độ tuổi thực hiện nghĩa vụ quân sự',350,74,{size:22,col:GREY,align:'center'})});
 source(SRC,1)}
function sC(t){const t0=g('s3');title(1,'ĐĂNG KÝ LẦN ĐẦU: BỚT GIẤY TỜ',t0);
 vxCompare(g('k_cc')-.2,['TRƯỚC ĐÂY','Phiếu tự khai','sức khỏe NVQS','+ bản chụp căn cước'],['TỪ 04/12/2026','Phiếu tự khai','sức khỏe NVQS','là đủ'],g('k_phieu'));
 sketch([seg(165,403,495,397,5)],g('k_cc')+.6,.3,{col:RED,lw:6});
 source(SRC,1)}
function sS(t){const t0=g('s4');title(2,'CHUYỂN NƠI Ở, NƠI LÀM VIỆC, HỌC TẬP',t0,{size:40});
 vxSteps(g('k_chuyen'),[[g('k_chuyen')+.2,'Làm thủ tục|chuyển đi'],[g('k_tt2'),'Trực tuyến|hoặc tại Ban Chỉ|huy QS cấp xã'],[g('k_bo'),'Bỏ giấy giới|thiệu di chuyển,|xác nhận cư trú'],[g('k_5n'),'Đăng ký|chuyển đến trong|5 ngày làm việc']]);
 stamp('ĐẾN NƠI MỚI',1050,200,P(g('k_den'),.35),{size:24,rot:-.05});
 txt('Thời hạn 5 ngày làm việc: theo nghị định · chuyển đến cũng làm trực tuyến được',640,540,{size:22,col:GREY,align:'center',a:P(g('k_cung'),.3)});
 source(SRC,1)}
function sT(t){const t0=g('s6');title(null,'VỀ TẠM VẮNG',t0);
 photoCard('pack',60,180,430,290,t0+.2,{rot:-.02});
 box(560,160,650,100,g('k_nguoi')-.1,{lw:4},a=>{txt('Người đã đăng ký nghĩa vụ quân sự',325,60,{size:28,align:'center'})});
 arrow(885,268,885,300,g('k_di')-.2,.15);
 box(560,305,650,120,g('k_di'),{lw:6},a=>{txt('Đi khỏi nơi cư trú, làm việc, học tập',325,48,{size:26,align:'center'});txt('từ 3 tháng trở lên',325,96,{size:36,col:RED,align:'center',a:P(g('k_3t'),.25)})});
 arrow(885,433,885,465,g('k_dktv')-.2,.15);
 box(560,470,650,110,g('k_dktv'),{lw:6,col:GREEN},a=>{txt('Đăng ký tạm vắng',325,46,{size:32,col:GREEN,align:'center'});txt('trực tuyến hoặc tại Ban Chỉ huy quân sự cấp xã',325,86,{size:22,align:'center'})});
 source(SRC2+'  ·  Ảnh minh họa',1)}
function sK(t){const t0=g('s7');title(null,'TẠM VẮNG: CÁC MỐC THỜI GIAN',t0);
 vxTimeline(t0+.2,[[t0+.4,'Khi đi','Đăng ký|tạm vắng'],[g('k_1n'),'1 ngày làm việc','Xã làm xong|thủ tục tạm vắng'],[g('k_tro'),'5 ngày làm việc','Kể từ khi trở về:|đăng ký lại']]);
 txt('Các thời hạn trên: theo Nghị định 434/2026/NĐ-CP',640,540,{size:22,col:GREY,align:'center',a:P(g('k_lai'),.3)});
 source(SRC2,1)}
function sB(t){const t0=g('s8');title(null,'NGOÀI RA: ĐĂNG KÝ BỔ SUNG',t0);
 box(80,220,460,170,g('k_bs')-.1,{lw:5},a=>{txt('THÔNG TIN CÁ NHÂN',230,56,{size:22,col:GREY,align:'center',ls:3});txt('thay đổi',230,114,{size:36,align:'center'})});
 arrow(555,305,655,305,g('k_bs2')-.2,.2);
 box(670,220,530,170,g('k_bs2'),{lw:6,col:BLUE},a=>{txt('BAN CHỈ HUY QUÂN SỰ CẤP XÃ',265,56,{size:22,col:BLUE,align:'center',ls:2});txt('đăng ký bổ sung,',265,104,{size:30,align:'center'});txt('cập nhật thông tin',265,142,{size:30,align:'center'})});
 stamp('TRONG 1 NGÀY LÀM VIỆC',640,470,P(g('k_bs3'),.35),{size:34,rot:-.04});
 txt('theo nghị định',640,530,{size:22,col:GREY,align:'center',a:P(g('k_bs3')+.4,.3)});
 source(SRC2,1)}
function sV(t){const t0=g('s9');title(null,'VÍ DỤ',t0);
 box(70,180,280,170,t0+.3,{lw:5},a=>{icon('house',105,18,70,t0+.4);txt('Quê',140,128,{size:30,align:'center'});txt('đã đăng ký NVQS',140,158,{size:20,col:GREY,align:'center'})});
 arrow(365,265,525,265,g('k_vd')-.2,.2);
 box(540,180,280,170,g('k_vd'),{lw:5},a=>{icon('shop',105,18,70,g('k_vd')+.1);txt('Tỉnh khác',140,128,{size:30,align:'center'});txt('đi làm 6 tháng',140,158,{size:20,col:GREY,align:'center'})});
 arrow(835,265,995,265,g('k_vd2')-.2,.2);
 box(1010,180,220,170,g('k_vd2'),{lw:5},a=>{icon('house',75,18,70,g('k_vd2')+.1);txt('Về quê',110,140,{size:30,align:'center'})});
 txt('Khi đi: đăng ký tạm vắng',445,385,{size:22,col:RED,align:'center',a:P(g('k_vd1'),.25)});
 txt('Khi về: đăng ký lại',915,385,{size:22,col:RED,align:'center',a:P(g('k_vd2')+.3,.25)});
 txt('trong 5 ngày làm việc',915,413,{size:22,col:RED,align:'center',a:P(g('k_vd2')+.3,.25)});
 box(190,450,900,90,g('k_vd3'),{lw:3,col:GREY},a=>{txt('Chuyển hẳn nơi ở: thủ tục chuyển đi → đăng ký chuyển đến',450,56,{size:26,align:'center'})});
 source(SRC2,1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Kiểm tra đã có Giấy chứng nhận','đăng ký nghĩa vụ quân sự chưa'],[g('k_e2'),'Đi xa từ 3 tháng: đăng ký tạm vắng,','về thì đăng ký lại trong 5 ngày làm việc'],[g('k_e3'),'Chuyển nơi ở, làm việc, học tập: chuyển đi,','đăng ký chuyển đến trong 5 ngày làm việc'],[g('k_e4'),'Chưa rõ cách làm trực tuyến?','hỏi Ban Chỉ huy quân sự cấp xã']],'Gợi ý chung, không thay cho tư vấn pháp lý.')}
function sZ(t){vxDisclaimer(g('out'),'Nghị định 434/2026/NĐ-CP của Chính phủ (sửa NĐ 13/2016 về đăng ký NVQS)','Hiệu lực 04/12/2026',g('k_src'),SRC+'  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Nghị định 434/2026/NĐ-CP  ·  Chính phủ ban hành năm 2026  ·  hiệu lực 04/12/2026',
 images:{pack:'img/pack.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sW],[()=>g('s3')-.15,sC],[()=>g('s4')-.15,sS],[()=>g('s6')-.15,sT],[()=>g('s7')-.15,sK],[()=>g('s8')-.15,sB],[()=>g('s9')-.15,sV],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sZ]]});
