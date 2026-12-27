// Tập: Xóa nợ lệ phí môn bài và tiền chậm nộp cho người nộp thuế ở trạng thái 03, 06 (Nghị quyết 63/2026/QH16).
// Thông qua 21/11/2026, hiệu lực 21/11/2026 đến hết 30/6/2028. Lên kênh 09:00 ngày 05/01/2027. Nghiêm túc, không nhạc.
// Mở đầu vxQA (khác vxBig của tập BHXHTN2027 ngày 04/01/2027).
// Kiểu cảnh: vxQA, ô chọn mục, vxTimeline, thẻ ảnh + sơ đồ ô, sơ đồ ô rẽ nhánh, vxBig, sơ đồ cộng, vxSteps, ô điều kiện, danh sách loại trừ, vxTodo, vxDisclaimer.
const SRC='Nguồn: Báo Điện tử Chính phủ, Chinhphu.vn, VOV, Nhân Dân';
const SRC2='Nguồn: Chinhphu.vn (Hỏi – đáp NQ 63), Báo Đại biểu Nhân dân, Báo Điện tử Chính phủ';
function sA(t){vxQA(.3,'Nghỉ kinh doanh lâu rồi, vẫn còn nợ lệ phí môn bài?',g('k_xoa'),'Có thể được xóa nợ, không cần làm hồ sơ','Hơn 2,5 triệu người nộp thuế · NQ 63/2026/QH16');
 stamp('ĐANG ÁP DỤNG',1030,108,P(g('k_hs')+.4,.35),{size:28,rot:-.05});
 source(SRC,P(1,.4))}
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Văn bản','nào quy định','k_m1'],['Ai','thuộc diện','k_m2'],['Khoản nào','được xóa','k_m3'],['Khoản nào','có điều kiện','k_m4'],['Bạn nên','làm gì?','k_m5']];
 it.forEach(([a1,a2,k],i)=>{const gr=i==4,px=70+i*232,ti=g(k);box(px,230,212,230,ti-.15,gr?{col:GREEN,lw:5}:{},a=>{badge(i+1,106,52,ti,26,gr?GREEN:RED);txt(a1,106,130,{size:30,align:'center',col:gr?GREEN:INK});txt(a2,106,170,{size:24,align:'center',col:GREY})})});
 source(SRC,1)}
function sP(t){const t0=g('s1');title(null,'CĂN CỨ LÀ VĂN BẢN NÀO?',t0);
 box(140,152,1000,98,g('k_nq')-.1,{lw:6,col:BLUE},a=>{txt('Nghị quyết số 63/2026/QH16 của Quốc hội',500,44,{size:34,col:BLUE,align:'center'});txt('chính sách đặc thù xử lý nợ lệ phí môn bài và tiền chậm nộp',500,80,{size:24,align:'center',a:P(g('k_ve'),.25)})});
 vxTimeline(g('k_tq')-.2,[[g('k_tq'),'21/11/2026','Quốc hội thông qua|có hiệu lực ngay'],[g('k_het'),'30/6/2028','Hết hiệu lực|(hết ngày)']]);
 stamp('ĐÃ THÔNG QUA',640,430,P(g('k_hl'),.35),{size:30,rot:-.06});
 source(SRC,1)}
function sW(t){const t0=g('s2');title(null,'HAI KHOẢN ĐANG BỊ GHI NỢ',t0);
 photoCard('shop',60,175,470,315,t0+.2,{rot:-.025});
 box(580,165,300,170,g('k_mb')-.1,{lw:5},a=>{txt('LỆ PHÍ MÔN BÀI',150,46,{size:22,col:RED,align:'center',ls:2});txt('nộp hằng năm',150,96,{size:28,align:'center'});txt('khi đang kinh doanh',150,134,{size:22,col:GREY,align:'center'})});
 box(920,165,300,170,g('k_cn')-.1,{lw:5},a=>{txt('TIỀN CHẬM NỘP',150,46,{size:22,col:RED,align:'center',ls:2});txt('tính thêm',150,96,{size:28,align:'center'});txt('khi nộp thuế trễ hạn',150,134,{size:22,col:GREY,align:'center'})});
 arrow(900,345,900,385,g('k_nghi')-.2,.15);
 box(580,395,640,140,g('k_nghi'),{lw:6},a=>{txt('Nghỉ kinh doanh, chưa đóng mã số thuế',320,58,{size:28,align:'center'});txt('→ vẫn bị ghi nợ',320,106,{size:32,col:RED,align:'center',a:P(g('k_no'),.25)})});
 source(SRC+'  ·  Ảnh minh họa',1)}
function sS(t){const t0=g('s3');title(null,'AI THUỘC DIỆN?',t0);
 box(390,160,500,120,g('k_23')-.1,{lw:6,col:BLUE},a=>{txt('NGƯỜI NỘP THUẾ',250,44,{size:22,col:GREY,align:'center',ls:3});txt('đến hết ngày 23/10/2026',250,92,{size:32,col:BLUE,align:'center'})});
 arrow(560,290,330,350,g('k_03')-.3,.25);arrow(720,290,950,350,g('k_06')-.3,.25);
 box(70,360,540,190,g('k_03'),{lw:6},a=>{txt('TRẠNG THÁI 03',270,52,{size:30,col:RED,align:'center',ls:2});txt('Đã ngừng hoạt động',270,104,{size:30,align:'center'});txt('nhưng chưa chấm dứt mã số thuế',270,146,{size:24,col:GREY,align:'center'})});
 box(670,360,540,190,g('k_06'),{lw:6},a=>{txt('TRẠNG THÁI 06',270,52,{size:30,col:RED,align:'center',ls:2});txt('Không hoạt động',270,104,{size:30,align:'center'});txt('tại địa chỉ đã đăng ký',270,146,{size:24,col:GREY,align:'center'})});
 source(SRC,1)}
function sB(t){vxBig(g('s4')+.1,'NGƯỜI NỘP THUẾ Ở TRẠNG THÁI 03, 06','2,5 triệu','hơn 2,5 triệu, gồm doanh nghiệp và hộ kinh doanh');
 txt('Số liệu tại mốc 23/10/2026, theo Bộ Tài chính',640,560,{size:24,col:GREY,align:'center',a:P(g('k_dn')+.3,.3)});
 source('Nguồn: Báo Điện tử Chính phủ, VTV (số liệu Bộ Tài chính)',1)}
function sX(t){const t0=g('s5');title(1,'XÓA NỢ LỆ PHÍ MÔN BÀI',t0);
 box(70,200,440,220,g('k_p1')-.1,{lw:5},a=>{txt('LỆ PHÍ MÔN BÀI',220,52,{size:24,col:GREY,align:'center',ls:3});txt('phát sinh',220,104,{size:30,align:'center'});txt('trước năm 2026',220,146,{size:34,col:RED,align:'center'});txt('còn nợ',220,188,{size:26,col:GREY,align:'center'})});
 txt('+',555,330,{size:60,col:RED,align:'center',a:P(g('k_p2'),.2)});
 box(600,200,360,220,g('k_p2'),{lw:5},a=>{txt('TIỀN CHẬM NỘP',180,52,{size:24,col:GREY,align:'center',ls:3});txt('của các',180,114,{size:30,align:'center'});txt('khoản đó',180,156,{size:30,align:'center'})});
 arrow(970,310,1030,310,g('k_p3')-.2,.15);
 stamp('XÓA',1125,315,P(g('k_p3'),.35),{size:52,rot:-.1});
 txt('Theo nghị quyết · cơ quan thuế rà soát rồi xóa',640,500,{size:26,col:GREY,align:'center',a:P(t0+.8,.3)});
 source(SRC,1)}
function sT(t){const t0=g('s6');title(null,'KHÔNG CẦN LẬP HỒ SƠ',t0);
 stamp('CƠ QUAN THUẾ TỰ RÀ SOÁT',640,190,P(g('k_khs')+.3,.35),{size:26,rot:-.02,col:GREEN});
 vxSteps(g('k_d1'),[[g('k_d1'),'Cơ quan thuế|dùng dữ liệu|trên hệ thống'],[g('k_d2'),'Xác định|số tiền|được xóa'],[g('k_d3'),'Công khai|kết quả trên|trang điện tử'],[g('k_d4'),'Gửi thông báo|qua tài khoản|thuế điện tử']]);
 source(SRC2,1)}
function sK(t){const t0=g('s7');title(2,'TIỀN CHẬM NỘP KHÁC: CÓ ĐIỀU KIỆN',t0);
 box(60,180,500,150,g('k_c1')-.1,{lw:5},a=>{badge(1,40,40,g('k_c1'),22);txt('Nộp đủ tiền thuế nợ gốc',260,70,{size:28,align:'center'});txt('và tiền phạt (nếu có)',260,112,{size:24,col:GREY,align:'center'})});
 box(60,360,500,150,g('k_c2')-.1,{lw:5},a=>{badge(2,40,40,g('k_c2'),22);txt('Nộp hồ sơ khôi phục',260,70,{size:28,align:'center'});txt('hoặc chấm dứt mã số thuế',260,112,{size:24,col:GREY,align:'center'})});
 arrow(575,260,700,330,g('k_c2')+.6,.2);arrow(575,430,700,370,g('k_c2')+.8,.2);
 box(715,240,500,200,g('k_dk')-.1,{lw:6,col:GREEN},a=>{txt('ĐƯỢC XÓA',250,64,{size:24,col:GREY,align:'center',ls:3});txt('Tiền chậm nộp',250,120,{size:38,col:GREEN,align:'center'});txt('của các khoản thuế khác',250,162,{size:24,align:'center'})});
 stamp('HẠN: HẾT 30/6/2028',965,520,P(g('k_c3'),.35),{size:30,rot:-.05});
 source(SRC2,1)}
function sN(t){const t0=g('s8');title(null,'KHÔNG ĐƯỢC XÓA TIỀN CHẬM NỘP NẾU',t0);
 photoCard('shutters',60,180,400,270,t0+.2,{rot:.02});
 [['Trốn thuế','k_x1'],['Gian lận','k_x2'],['Dùng hóa đơn không hợp pháp','k_x3'],['Vẫn kinh doanh khi ở trạng thái 03, 06','k_x4']].forEach(([s,k],i)=>box(500,170+i*82,720,68,g(k),{lw:4},a=>{txt('✕',34,46,{size:30,col:RED,align:'center'});txt(s,70,45,{size:27})}));
 box(500,510,720,80,g('k_tru'),{lw:3,col:GREY},a=>{txt('Trừ khi chỉ thanh lý tài sản còn lại',360,34,{size:24,align:'center'});txt('và đã nộp đủ thuế',360,64,{size:22,col:GREY,align:'center'})});
 source(SRC2+'  ·  Ảnh minh họa',1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Từng kinh doanh rồi nghỉ? Tra cứu trạng thái','mã số thuế, số nợ trên ứng dụng thuế điện tử'],[g('k_e2'),'Theo dõi thông báo xóa nợ','của cơ quan thuế'],[g('k_e3'),'Còn nợ thuế gốc: nộp đủ, làm hồ sơ','khôi phục hoặc đóng mã số thuế trước 30/6/2028'],[g('k_e4'),'Thuộc diện mà chưa được xóa?','liên hệ cơ quan thuế']],'Gợi ý chung, không thay cho tư vấn pháp lý.')}
function sZ(t){vxDisclaimer(g('out'),'Nghị quyết 63/2026/QH16 của Quốc hội','Thông qua 21/11/2026 · Hiệu lực 21/11/2026 đến hết 30/6/2028',g('k_src'),SRC+'  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Nghị quyết 63/2026/QH16  ·  Quốc hội thông qua 21/11/2026  ·  hiệu lực 21/11/2026 – 30/6/2028',
 images:{shop:'img/shop.jpg',shutters:'img/shutters.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sW],[()=>g('s3')-.15,sS],[()=>g('s4')-.15,sB],[()=>g('s5')-.15,sX],[()=>g('s6')-.15,sT],[()=>g('s7')-.15,sK],[()=>g('s8')-.15,sN],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sZ]]});
