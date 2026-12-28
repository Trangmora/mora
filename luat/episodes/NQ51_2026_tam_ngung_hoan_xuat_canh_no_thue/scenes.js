// Tập: Tạm ngưng tạm hoãn xuất cảnh vì nợ thuế dưới ngưỡng đến 30/6/2028 (Nghị quyết 51/2026/NQ-CP, ban hành 25/12/2026).
// Nghiêm túc, không nhạc. Mở đầu vxBig "gần 200.000" (khác vxCompare của NQ204).
// Kiểu cảnh: vxBig, badge, ô văn bản, sơ đồ ô + mũi tên, photoCard, vxBars, stamp, vxTimeline, vxQA, vxSteps, vxTodo, vxDisclaimer.
const SRC='Nguồn: xaydungchinhsach.chinhphu.vn, baochinhphu.vn, VTV, Báo Nhân Dân, VietnamPlus (Nghị quyết 51/2026/NQ-CP)';
const SRCGO='Nguồn: Cục Thuế qua VTV, VietnamPlus, VOV, Báo Nhân Dân (26/12/2026)';
const SRCKB='Nguồn: VTV, VOV2, VietnamPlus (Nghị quyết 51/2026/NQ-CP)';
function sA(t){title(null,'NGHỊ QUYẾT 51/2026/NQ-CP',g('k_nq'),{size:38});
 vxBig(g('k_go')-.6,'ĐÃ ĐƯỢC GỠ TẠM HOÃN XUẤT CẢNH','200.000','trường hợp · theo Cục Thuế');
 const m=tw('200.000',150);txt('gần',640-m/2-18,400,{size:56,col:RED,align:'right',a:P(g('k_go')-.6,.2)});
 const B=[['Từng kinh doanh','k_neu'],['Còn nợ thuế nhỏ','k_no'],['Không hoạt động tại|địa chỉ đã đăng ký','k_kh']];
 B.forEach(([s,k],i)=>{const ti=g(k);box(110+i*360,518,340,76,ti,i==2?{lw:6}:{col:GREY},a=>{const ls=s.split('|');ls.forEach((l,j)=>txt(l,170,(ls.length>1?33:49)+j*30,{size:26,align:'center',col:i==2?RED:INK}))})});
 source(SRCGO,P(.5,.4))}
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Ai được tạm ngưng',g('k_m1')],['Ngưỡng nợ bao nhiêu, đến khi nào',g('k_m2')],['Ai không được hưởng',g('k_m4')],['Bạn nên làm gì',g('k_m5')]];
 it.forEach(([s,ti],i)=>{const gr=i==3;box(260,165+i*100,760,80,ti-.2,gr?{col:GREEN}:{},a=>{badge(i+1,44,40,ti-.1,22,gr?GREEN:RED);txt(s,90,51,{size:32,col:gr?GREEN:INK})})});
 source(SRC,1)}
function sP(t){const t0=g('s1');title(1,'VĂN BẢN NÀO?',t0);
 box(140,160,1000,130,g('k_vb')-.1,{lw:6},a=>{txt('NGHỊ QUYẾT CỦA CHÍNH PHỦ',500,46,{size:22,col:GREY,align:'center',ls:3});txt('Số 51/2026/NQ-CP',500,104,{size:52,col:BLUE,align:'center'})});
 box(140,315,1000,90,g('k_dt'),{col:GREY},a=>{txt('Chính sách đặc thù trong thực hiện pháp luật quản lý thuế',500,57,{size:28,align:'center'})});
 box(140,430,480,130,g('k_bh'),{},a=>{txt('BAN HÀNH',240,42,{size:18,col:GREY,align:'center',ls:3});txt('25/12/2026',240,98,{size:42,col:INK,align:'center'})});
 box(660,430,480,130,g('k_hl'),{},a=>{txt('HIỆU LỰC',240,42,{size:18,col:GREY,align:'center',ls:3});txt('từ ngày ký',240,98,{size:40,col:RED,align:'center'})});
 source(SRC,1)}
function sD(t){const t0=g('s2');title(null,'TẠM HOÃN XUẤT CẢNH LÀ GÌ?',t0);
 box(60,180,320,140,g('k_th'),{col:BLUE,lw:4},a=>{txt('CƠ QUAN THUẾ',160,60,{size:26,col:BLUE,align:'center',ls:2});txt('đề nghị',160,104,{size:26,align:'center'})});
 arrow(390,250,470,250,g('k_xnc')-.25,.2);
 box(480,180,320,140,g('k_xnc'),{col:GREY},a=>{txt('CƠ QUAN',160,60,{size:26,align:'center',ls:2});txt('XUẤT NHẬP CẢNH',160,100,{size:26,align:'center',ls:2})});
 arrow(810,250,890,250,g('k_ko')-.25,.2);
 box(900,180,320,140,g('k_ko'),{lw:6},a=>{txt('Tạm thời không được',160,60,{size:26,col:RED,align:'center'});txt('ra nước ngoài',160,100,{size:26,col:RED,align:'center'})});
 photoCard('passport',90,360,340,226,t0+.6,{rot:-.02});
 box(520,400,700,140,g('k_ck'),{col:GREEN},a=>{txt('CHO TỚI KHI',350,56,{size:22,col:GREEN,align:'center',ls:3});txt('nghĩa vụ thuế được giải quyết',350,104,{size:32,align:'center'})});
 source('Biện pháp theo Luật Quản lý thuế  ·  Ảnh minh họa',1)}
function sV(t){const t0=g('s3');title(null,'VƯỚNG MẮC THỜI GIAN QUA',t0);
 photoCard('airport',70,170,480,320,t0+.3,{rot:-.02});
 box(620,175,590,120,g('k_nho'),{col:GREY},a=>{badge(1,40,60,g('k_nho'),20);txt('Chỉ nợ số tiền nhỏ',320,72,{size:32,align:'center'})});
 box(620,320,590,140,g('k_ng'),{col:GREY},a=>{badge(2,40,70,g('k_ng'),20);txt('Đã ngừng kinh doanh, chưa',320,58,{size:30,align:'center'});txt('làm xong thủ tục thuế',320,100,{size:30,align:'center'})});
 stamp('NQ 51 THÁO GỠ',915,540,P(g('k_tg'),.35),{size:36,rot:-.04});
 source(SRC+'  ·  Ảnh minh họa',1)}
function sB(t){const t0=g('s4');title(2,'NGƯỠNG NỢ THUẾ GỐC',t0);
 txt('Cơ quan thuế tạm ngưng áp dụng tạm hoãn xuất cảnh với:',64,165,{size:26,col:GREY,a:P(g('k_tn'),.25)});
 vxBars(g('k_cn'),[[g('k_cn'),'Cá nhân, hộ kinh doanh',50,'dưới 50 triệu đồng',true],[g('k_dn'),'Doanh nghiệp, HTX',500,'dưới 500 triệu đồng',true]],640);
 box(240,400,800,80,g('k_dh'),{lw:6},a=>{txt('Tạm ngưng đến hết ngày 30/6/2028',400,53,{size:34,col:RED,align:'center'})});
 box(160,500,960,96,g('k_csh'),{col:BLUE,lw:4},a=>{txt('Với DN, HTX: áp cho chủ sở hữu hưởng lợi',480,42,{size:28,align:'center'});txt('hoặc người đại diện theo pháp luật',480,78,{size:28,align:'center'})});
 source(SRC,1)}
function sK(t){const t0=g('s6');title(null,'ĐIỀU KIỆN QUAN TRỌNG',t0);
 box(140,160,1000,170,g('k_dk'),{lw:7},a=>{txt('THEO NGHỊ QUYẾT, ÁP DỤNG VỚI TRƯỜNG HỢP',500,46,{size:22,col:GREY,align:'center',ls:2});
  txt('Cơ quan thuế đã thông báo',500,96,{size:34,align:'center',a:P(g('k_tb'),.25)});txt('KHÔNG HOẠT ĐỘNG tại địa chỉ đã đăng ký',500,142,{size:34,col:RED,align:'center',a:P(g('k_tb')+.4,.25)})});
 stamp('KHÔNG PHẢI AI NỢ DƯỚI NGƯỠNG CŨNG ĐƯỢC',640,388,P(g('k_kp'),.35),{size:28,rot:-.02});
 box(140,430,480,120,g('k_goc'),{col:GREY},a=>{txt('Ngưỡng tính trên',240,52,{size:28,align:'center'});txt('TIỀN THUẾ NỢ GỐC',240,92,{size:28,col:RED,align:'center'})});
 box(660,430,480,120,g('k_cong'),{col:GREEN},a=>{check(30,35,50,g('k_cong')+.3,.25);txt('Kiểm tra trạng thái',270,52,{size:28,align:'center'});txt('trên cổng thuế',270,92,{size:28,col:GREEN,align:'center'})});
 source(SRC+'  ·  Đối chiếu Điều 6 văn bản gốc cho trường hợp cụ thể',1)}
function sT(t){const t0=g('s7');title(3,'NGƯỜI VIỆT NAM Ở NƯỚC NGOÀI',t0,{size:40});
 vxTimeline(t0+.2,[[t0+.4,'25/12/2026','Nghị quyết|có hiệu lực'],[g('k_180'),'180 ngày','Tạm ngưng để|cơ quan thuế rà soát'],[g('k_180')+1.2,'30/6/2028','Hết chính sách|tạm ngưng chung']]);
 box(240,515,800,80,g('k_kc'),{lw:5},a=>{txt('Kể cả khi nợ gốc từ 50 triệu đồng trở lên',400,52,{size:30,col:RED,align:'center'})});
 source(SRCKB,1)}
function sG(t){const t0=g('s8');title(null,'NGƯỜI BỊ GIẢ MẠO THÔNG TIN',t0);
 box(60,220,340,150,g('k_gm'),{col:GREY},a=>{txt('Bị giả mạo,',170,64,{size:28,align:'center'});txt('lấy thông tin cá nhân',170,104,{size:28,align:'center'})});
 arrow(410,295,480,295,g('k_dk2')-.25,.2);
 box(490,220,340,150,g('k_dk2'),{col:GREY},a=>{txt('để đăng ký thuế,',170,64,{size:28,align:'center'});txt('lập doanh nghiệp',170,104,{size:28,align:'center'})});
 arrow(840,295,910,295,g('k_rieng')-.25,.2);
 box(920,220,300,150,g('k_rieng'),{col:GREEN,lw:5},a=>{txt('Có quy định riêng:',150,64,{size:26,col:GREEN,align:'center'});txt('được tạm ngưng',150,104,{size:28,col:GREEN,align:'center'})});
 source('Nguồn: VietnamPlus, baochinhphu.vn, Dân trí (Nghị quyết 51/2026/NQ-CP)',1)}
function sQ(t){vxQA(g('s9'),'Ai không được hưởng? Tạm ngưng có phải xóa nợ?',g('k_cs'),'Trốn thuế, gian lận thuế: KHÔNG áp dụng','');
 txt('Tạm ngưng KHÔNG phải xóa nợ: tiền thuế nợ vẫn phải nộp',150,522,{size:30,col:RED,a:P(g('k_xoa'),.25)});
 source(SRC,1)}
function sS(t){const t0=g('s10');title(null,'CƠ QUAN THUẾ ĐÃ LÀM GÌ?',t0);
 vxSteps(t0,[[t0+.2,'Nghị quyết|có hiệu lực'],[g('k_200'),'Hệ thống tự gỡ|gần 200.000|trường hợp'],[g('k_huy'),'Gửi thông báo hủy|cho cơ quan|xuất nhập cảnh'],[g('k_nnt'),'và gửi cho|người nộp thuế']]);
 source(SRCGO,1)}
function sE(t){vxTodo(g('s11'),[[g('k_e1'),'Kiểm tra nợ gốc và trạng thái của mình','trên cổng thuế điện tử'],[g('k_e2'),'Đủ điều kiện mà chưa được gỡ:','liên hệ cơ quan thuế trước khi đặt vé'],[g('k_e3'),'Bị giả mạo thông tin:','báo với cơ quan công an'],[g('k_e4'),'Đã nghỉ kinh doanh:','nộp hết nợ, chấm dứt mã số thuế']])}
function sF(t){vxDisclaimer(g('out'),'Nghị quyết 51/2026/NQ-CP · ban hành 25/12/2026 · hiệu lực từ ngày ký','Tạm ngưng tạm hoãn xuất cảnh đến hết 30/6/2028 · không phải xóa nợ',g('k_src'),SRC+'  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Nghị quyết 51/2026/NQ-CP  ·  ban hành 25/12/2026  ·  hiệu lực từ ngày ký  ·  tạm ngưng đến 30/6/2028',
 images:{airport:'img/airport.jpg',passport:'img/passport.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sD],[()=>g('s3')-.15,sV],[()=>g('s4')-.15,sB],[()=>g('s6')-.15,sK],[()=>g('s7')-.15,sT],[()=>g('s8')-.15,sG],[()=>g('s9')-.15,sQ],[()=>g('s10')-.15,sS],[()=>g('s11')-.15,sE],[()=>g('out')-.15,sF]]});
