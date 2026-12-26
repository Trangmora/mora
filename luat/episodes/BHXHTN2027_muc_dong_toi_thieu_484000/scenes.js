// Tập: Mức đóng BHXH tự nguyện thấp nhất 484.000 đồng/tháng, áp dụng từ 01/01/2027.
// Căn cứ: Luật BHXH 2024 (hiệu lực 01/7/2025), NĐ 351/2025/NĐ-CP (chuẩn nghèo), NĐ 159/2025/NĐ-CP (hỗ trợ tiền đóng).
// Lên kênh 09:00 ngày 04/01/2027. Nghiêm túc, không nhạc. Bố cục khác tập ND351 (cùng con số 2,2 triệu): mở đầu vxBig.
// Kiểu cảnh: vxBig, ô chọn mục, sơ đồ ô + mũi tên, thẻ ảnh, sơ đồ công thức, vxBars (2 lần), vxQA, hai ô cạnh nhau, vxTodo, vxDisclaimer.
const SRC='Nguồn: Nhân Dân, BHXH Việt Nam, Chinhphu.vn';
const SRC2='Nguồn: Chinhphu.vn, BHXH Việt Nam, Báo Điện tử Chính phủ';
function strike(px,py,w,t0){const p=P(t0,.3);if(p<=0)return;x.save();x.strokeStyle=RED;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(px,py);x.lineTo(px+w*ease(p),py-6*ease(p));x.stroke();x.restore()}
function sA(t){vxBig(.3,'MỨC ĐÓNG BHXH TỰ NGUYỆN THẤP NHẤT','484.000đ','đồng mỗi tháng · từ 01/01/2027');
 const s='Trước đó: 330.000đ',m=tw(s,34),m0=tw('Trước đó: ',34);txt(s,640,575,{size:34,col:GREY,align:'center',a:P(g('k_truoc'),.25)});strike(640-m/2+m0-4,566,m-m0+8,g('k_truoc')+.8);
 stamp('ĐÃ ÁP DỤNG',1040,150,P(g('k_truoc')+1.4,.35),{size:30,rot:.06});
 source(SRC,P(1,.4))}
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Vì sao','mức đóng tăng','k_m1'],['Cách tính','22% thu nhập','k_m2'],['Nhà nước','hỗ trợ bao nhiêu','k_m3'],['Ai bị','ảnh hưởng','k_m4'],['Bạn nên','làm gì?','k_m5']];
 it.forEach(([a1,a2,k],i)=>{const gr=i==4,px=70+i*232,ti=g(k);box(px,230,212,230,ti-.15,gr?{col:GREEN,lw:5}:{},a=>{badge(i+1,106,52,ti,26,gr?GREEN:RED);txt(a1,106,130,{size:30,align:'center',col:gr?GREEN:INK});txt(a2,106,170,{size:24,align:'center',col:GREY})})});
 source(SRC,1)}
function sP(t){const t0=g('s1');title(null,'CĂN CỨ LÀ VĂN BẢN NÀO?',t0);
 stamp('KHÔNG PHẢI LUẬT MỚI',960,112,P(t0+.4,.35),{size:26,rot:-.03});
 box(60,175,520,170,g('k_luat')-.1,{lw:6,col:BLUE},a=>{txt('LUẬT',260,44,{size:20,col:GREY,align:'center',ls:3});txt('Bảo hiểm xã hội 2024',260,96,{size:38,col:BLUE,align:'center'});txt('hiệu lực 01/7/2025',260,140,{size:26,col:RED,align:'center',a:P(g('k_hl'),.25)})});
 box(60,385,520,170,g('k_nd')-.1,{lw:6,col:BLUE},a=>{txt('NGHỊ ĐỊNH',260,44,{size:20,col:GREY,align:'center',ls:3});txt('Số 351/2025/NĐ-CP',260,96,{size:38,col:BLUE,align:'center'});txt('chuẩn nghèo đa chiều',260,140,{size:26,align:'center',a:P(g('k_cn'),.25)})});
 arrow(590,260,760,345,g('k_hl')+.6,.25);arrow(590,470,760,390,g('k_nd')+1.2,.25);
 box(770,265,450,200,g('k_nd')+1.5,{lw:7},a=>{txt('MỨC ĐÓNG',225,70,{size:26,col:GREY,align:'center',ls:3});txt('từ 01/01/2027',225,130,{size:46,col:RED,align:'center'});txt('BHXH tự nguyện',225,172,{size:24,align:'center'})});
 source(SRC2,1)}
function sW(t){const t0=g('s2');title(null,'BHXH TỰ NGUYỆN DÀNH CHO AI?',t0);
 photoCard('farmer',60,175,470,315,t0+.2,{rot:-.025});
 box(580,165,640,90,g('k_ko')-.1,{lw:6},a=>{txt('KHÔNG THUỘC DIỆN BẮT BUỘC',320,57,{size:30,col:RED,align:'center'})});
 [['Nông dân','k_nd1'],['Buôn bán nhỏ','k_nd2'],['Lao động tự do','k_nd3']].forEach(([s,k],i)=>box(580+i*218,280,204,80,g(k),{lw:3},a=>txt(s,102,50,{size:24,align:'center'})));
 box(580,390,300,130,g('k_chon'),{},a=>{txt('Tự chọn',150,56,{size:30,align:'center'});txt('mức thu nhập đóng',150,94,{size:22,col:GREY,align:'center'})});
 arrow(890,455,950,455,g('k_huu')-.3,.2);
 box(960,390,260,130,g('k_huu'),{lw:5,col:GREEN},a=>{txt('Sau này',130,56,{size:24,col:GREY,align:'center'});txt('lương hưu',130,98,{size:32,col:GREEN,align:'center'})});
 source(SRC2+'  ·  Ảnh minh họa',1)}
function sF(t){const t0=g('s3');title(null,'CÁCH TÍNH MỨC ĐÓNG',t0);
 box(60,220,420,220,t0+.3,{lw:5},a=>{txt('THU NHẬP',210,60,{size:22,col:GREY,align:'center',ls:3});txt('bạn tự chọn',210,112,{size:38,align:'center'});txt('thấp nhất = chuẩn nghèo',210,166,{size:22,col:BLUE,align:'center',a:P(g('k_nt'),.25)});txt('khu vực nông thôn',210,196,{size:22,col:BLUE,align:'center',a:P(g('k_nt'),.25)})});
 arrow(490,330,560,330,g('k_22')-.2,.2);
 box(570,250,200,160,g('k_22'),{lw:7},a=>{txt('×',100,70,{size:40,col:GREY,align:'center'});txt('22%',100,130,{size:52,col:RED,align:'center'})});
 arrow(780,330,850,330,g('k_22')+1,.2);
 box(860,220,360,220,g('k_22')+1.2,{lw:5},a=>{txt('MỨC ĐÓNG',180,60,{size:22,col:GREY,align:'center',ls:3});txt('mỗi tháng',180,118,{size:40,align:'center'})});
 hl(120,486,1040,8,P(g('k_nt'),.5));
 txt('Thu nhập chọn thấp nhất = chuẩn hộ nghèo nông thôn',640,530,{size:28,align:'center',a:P(g('k_min'),.25)});
 source('Nguồn: Luật Bảo hiểm xã hội 2024 · Chinhphu.vn, BHXH Việt Nam',1)}
function sB(t){const t0=g('s4');title(null,'VÌ SAO MỨC ĐÓNG TĂNG?',t0);
 txt('MỨC ĐÓNG THẤP NHẤT MỖI THÁNG',640,170,{size:20,col:GREY,align:'center',ls:3,a:P(t0,.2)});
 vxBars(t0+.2,[[t0+.5,'Đến hết 2026',330000,'330.000đ'],[g('k_484b'),'Từ 01/01/2027',484000,'484.000đ',1]],620000);
 box(120,400,500,140,g('k_cu')-.1,{col:GREY},a=>{txt('CHUẨN NGHÈO NÔNG THÔN CŨ',250,40,{size:18,col:GREY,align:'center',ls:2});txt('1,5 triệu × 22%',250,96,{size:36,col:'#5a554d',align:'center'})});
 box(660,400,500,140,g('k_moi'),{lw:6},a=>{txt('CHUẨN MỚI (NĐ 351/2025)',250,40,{size:18,col:RED,align:'center',ls:2});txt('2,2 triệu × 22%',250,96,{size:36,col:RED,align:'center'})});
 stamp('+154.000đ',1095,268,P(g('k_154'),.35),{size:36,rot:-.08});
 source(SRC,1)}
function sH(t){const t0=g('s6');title(null,'NHÀ NƯỚC HỖ TRỢ BAO NHIÊU?',t0,{sub:''});
 txt('Nghị định 159/2025/NĐ-CP',640,165,{size:22,col:BLUE,align:'center',a:P(g('k_159'),.25)});
 vxBars(t0+.2,[[g('k_h1'),'Hộ nghèo',50,'50%',1],[g('k_h2'),'Hộ cận nghèo',40,'40%',1],[g('k_h3'),'Dân tộc thiểu số',30,'30%',1],[g('k_h4'),'Người khác',20,'20%',1]],60);
 box(1010,185,230,180,g('k_nn')-.1,{lw:5,col:BLUE},a=>{txt('NHÀ NƯỚC',115,50,{size:22,col:GREY,align:'center',ls:2});txt('hỗ trợ',115,104,{size:36,col:BLUE,align:'center'});txt('một phần tiền đóng',115,144,{size:20,align:'center'})});
 box(1010,385,230,120,g('k_tren'),{lw:3},a=>{txt('tính trên mức',115,46,{size:20,col:GREY,align:'center'});txt('484.000đ',115,94,{size:36,col:RED,align:'center'})});
 stamp('TỐI ĐA 10 NĂM',1060,560,P(g('k_10'),.35),{size:30,rot:-.05,col:BLUE});
 source('Nguồn: Chinhphu.vn, BHXH Việt Nam (NĐ 159/2025/NĐ-CP)',1)}
function sQ(t){const t0=g('s7');
 vxQA(t0+.1,'Tôi phải tự đóng ít nhất bao nhiêu mỗi tháng?',g('k_q1'),'Hộ nghèo: khoảng 242.000đ','');
 txt('Cận nghèo: khoảng 290.400đ',150,520,{size:30,a:P(g('k_q2'),.25)});
 txt('Người khác: khoảng 387.200đ',680,520,{size:30,a:P(g('k_q3'),.25)});
 txt('Tạm tính từ 484.000đ trừ hỗ trợ trung ương, chưa gồm hỗ trợ của địa phương',640,592,{size:20,col:GREY,align:'center',a:P(g('k_q3')+.6,.3)});
 source(SRC+'  ·  Số tự tính',1)}
function sI(t){const t0=g('s8');title(null,'AI BỊ ẢNH HƯỞNG?',t0);
 box(270,160,740,90,g('k_ai')-.1,{lw:6},a=>{txt('Thu nhập chọn để đóng ≥ 2,2 triệu đồng',370,57,{size:30,col:RED,align:'center'})});
 arrow(520,260,330,320,g('k_nang')-.3,.25);arrow(760,260,950,320,g('k_ht')-.3,.25);
 box(70,330,540,200,g('k_nang'),{lw:5},a=>{txt('ĐANG CHỌN DƯỚI 2,2 TRIỆU',270,50,{size:22,col:GREY,align:'center',ls:2});txt('Phải nâng lên',270,116,{size:38,col:RED,align:'center'});txt('ít nhất bằng 2,2 triệu đồng',270,160,{size:24,align:'center'})});
 box(670,330,540,200,g('k_ht'),{lw:5,col:GREEN},a=>{txt('HỖ TRỢ TÍNH TRÊN MỨC THẤP NHẤT',270,50,{size:22,col:GREY,align:'center',ls:2});txt('Phần hỗ trợ',270,116,{size:38,col:GREEN,align:'center'});txt('cũng tăng theo chuẩn mới',270,160,{size:24,align:'center'})});
 source(SRC+'  ·  Suy ra từ cách tính',1)}
function sL(t){const t0=g('s9');title(null,'CẦN LƯU Ý',t0);
 photoCard('bike',60,180,470,320,t0+.2,{rot:.02});
 box(580,180,640,150,g('k_l1')-.1,{lw:5},a=>{txt('Lương hưu sau này',320,62,{size:34,align:'center'});txt('tính theo mức thu nhập bạn đã đóng',320,108,{size:26,col:GREY,align:'center'})});
 arrow(900,340,900,380,g('k_l2')-.2,.15);
 box(580,390,640,150,g('k_l2'),{lw:6,col:BLUE},a=>{txt('Chưa rõ mức đóng từ 2027?',320,62,{size:32,align:'center'});txt('Hỏi cơ quan BHXH nơi bạn tham gia',320,108,{size:28,col:BLUE,align:'center'})});
 source(SRC2+'  ·  Ảnh minh họa',1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Kiểm tra mức thu nhập đang chọn','trên ứng dụng VssID hoặc hỏi đại lý thu'],[g('k_e2'),'Hộ nghèo, cận nghèo, dân tộc thiểu số?','báo nơi thu để được tính đúng mức hỗ trợ'],[g('k_e3'),'Một số địa phương hỗ trợ thêm','hỏi Ủy ban nhân dân xã'],[g('k_e4'),'Chỉ đóng qua kênh chính thức','không chuyển tiền cho người lạ tự xưng cán bộ']],'Gợi ý chung, không thay cho tư vấn pháp lý.')}
function sZ(t){vxDisclaimer(g('out'),'Luật BHXH 2024 · NĐ 351/2025/NĐ-CP · NĐ 159/2025/NĐ-CP','Mức đóng BHXH tự nguyện thấp nhất 484.000đ/tháng · áp dụng từ 01/01/2027',g('k_src'),SRC+', Báo Điện tử Chính phủ  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Luật BHXH 2024 (hiệu lực 01/7/2025)  ·  NĐ 351/2025/NĐ-CP  ·  NĐ 159/2025/NĐ-CP  ·  áp dụng từ 01/01/2027',
 images:{farmer:'img/farmer.jpg',bike:'img/bike.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sW],[()=>g('s3')-.15,sF],[()=>g('s4')-.15,sB],[()=>g('s6')-.15,sH],[()=>g('s7')-.15,sQ],[()=>g('s8')-.15,sI],[()=>g('s9')-.15,sL],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sZ]]});
