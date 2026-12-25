// Tập: Bỏ tem kiểm định trên kính ô tô từ 01/01/2027 (Nghị định 89/2026/NĐ-CP, ban hành 30/3/2026, hiệu lực 01/7/2026; Thông tư 30/2026/TT-BXD).
// Lên kênh 09:00 ngày 31/12/2026. Nghiêm túc, khoảng 2 phút 35 giây, không nhạc. Mở đầu bằng vxCompare (khác tập Tết mở bằng vxQA).
// Kiểu cảnh: vxCompare, badge, thẻ ảnh + ô văn bản, dòng thời gian, vxQA, sơ đồ ô + mũi tên + ảnh, vxSteps, vxTodo, vxDisclaimer.
const SRC='Nguồn: Bộ Xây dựng (moc.gov.vn), Báo Điện tử Chính phủ, VOV, Nhân Dân';
const SRC_TT='Nguồn: Thông tư 30/2026/TT-BXD (moc.gov.vn), VOV, Nhân Dân';
const SRC_GCN='Nguồn: Cục Đăng kiểm Việt Nam (vr.org.vn), xaydungchinhsach.chinhphu.vn, VTV, QĐND';
function sA(t){vxCompare(.3,['CÓ TEM','Đến hết 31/12/2026','Dán trên kính lái','+ giấy chứng nhận'],['KHÔNG TEM','Từ 01/01/2027','Thời hạn kiểm định','lưu trên dữ liệu điện tử'],g('k_tem'));
 stamp('BỎ TEM TỪ NGÀY MAI',640,590,P(g('k_dt'),.35),{size:30,rot:-.03});
 source(SRC,P(1,.4))}
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Căn cứ là văn bản nào',g('k_m1')],['Bỏ tem: chứng minh xe còn hạn ra sao',g('k_m2')],['Bạn nên làm gì',g('k_m4')]];
 it.forEach(([s,ti],i)=>{const gr=i==2;box(240,190+i*110,800,84,ti-.2,gr?{col:GREEN}:{},a=>{badge(i+1,46,42,ti-.1,24,gr?GREEN:RED);txt(s,96,54,{size:32,col:gr?GREEN:INK})})});
 source(SRC,1)}
function sP(t){const t0=g('s1');title(null,'CĂN CỨ LÀ VĂN BẢN NÀO?',t0);
 photoCard('kinh',60,190,420,250,t0+.3,{rot:-.03});
 box(530,160,690,140,g('k_nd')-.1,{lw:6},a=>{txt('NGHỊ ĐỊNH CỦA CHÍNH PHỦ',345,46,{size:22,col:GREY,align:'center',ls:3});txt('Số 89/2026/NĐ-CP',345,108,{size:50,col:BLUE,align:'center'})});
 box(530,320,250,140,g('k_bh'),{},a=>{txt('BAN HÀNH',125,44,{size:18,col:GREY,align:'center',ls:3});txt('30/3/2026',125,100,{size:38,col:RED,align:'center'})});
 box(800,320,420,140,g('k_qd'),{},a=>{txt('QUY ĐỊNH VỀ',210,40,{size:18,col:GREY,align:'center',ls:3});txt('Dịch vụ kiểm định xe cơ giới',210,78,{size:24,align:'center'});txt('cơ sở đăng kiểm, niên hạn xe',210,112,{size:22,col:GREY,align:'center'})});
 stamp('ĐÃ BAN HÀNH',870,540,P(g('k_qd')+1.5,.35),{size:34,rot:-.05});
 source(SRC+'  ·  Ảnh minh họa',1)}
function sH(t){const t0=g('s2');title(null,'HIỆU LỰC VÀ MỐC BỎ TEM',t0);
 box(70,180,420,250,g('k_hl')-.1,{lw:6},a=>{txt('NGHỊ ĐỊNH 89/2026/NĐ-CP',210,50,{size:20,col:GREY,align:'center',ls:2});txt('Có hiệu lực',210,118,{size:32,align:'center'});txt('01/7/2026',210,186,{size:52,col:RED,align:'center'})});
 arrow(500,305,570,305,g('k_tt')-.3,.2);
 box(580,180,630,250,g('k_tt'),{lw:6},a=>{txt('THÔNG TƯ 30/2026/TT-BXD',315,50,{size:22,col:BLUE,align:'center',ls:2});txt('Tem kiểm định vẫn được dán',315,110,{size:30,align:'center'});
  txt('đến hết 31/12/2026',315,170,{size:44,col:RED,align:'center',a:P(g('k_31'),.25)});txt('trừ xe mô tô, xe gắn máy',315,220,{size:26,col:GREY,align:'center',a:P(g('k_mt'),.25)})});
 underline(700,365,390,g('k_31')+.7,.3);
 txt('Bộ Xây dựng ban hành năm 2026',895,470,{size:22,col:GREY,align:'center',a:P(g('k_tt')+.6,.25)});
 source(SRC_TT,1)}
function sK(t){const t0=g('s3');title(null,'TEM KIỂM ĐỊNH LÀ GÌ?',t0);
 photoCard('kinh',60,170,620,360,t0+.2,{rot:.02});
 box(760,170,460,170,g('k_mtk')-.1,{},a=>{txt('VỊ TRÍ DÁN',230,44,{size:20,col:GREY,align:'center',ls:3});txt('Mặt trong kính',230,98,{size:34,align:'center'});txt('chắn gió phía trước',230,140,{size:28,col:GREY,align:'center'})});
 arrow(750,250,620,250,g('k_mtk')+.3,.25);
 box(760,370,460,160,g('k_gcn'),{col:BLUE},a=>{txt('ĐI KÈM',230,40,{size:20,col:GREY,align:'center',ls:3});txt('Giấy chứng nhận kiểm định',230,88,{size:26,col:BLUE,align:'center'});txt('an toàn kỹ thuật và bảo vệ môi trường',230,126,{size:20,align:'center'})});
 source(SRC_TT+'  ·  Ảnh minh họa',1)}
// Dòng thời gian 4 mốc với ô hẹp hơn vxTimeline (để 4 ô không đè nhau).
function tl4(t0,items){const x0=90,x1=1190,y=330;sketch([seg(x0,y,x1,y,9)],t0,.7,{lw:6});const n=items.length;
 items.forEach(([t,d,s],i)=>{const cx=x0+150+(x1-x0-300)*(i/(n-1));const pa=P(t,.3);if(pa<=0)return;x.save();x.globalAlpha*=pa;x.fillStyle=RED;x.beginPath();x.arc(cx,y,14,0,6.2832);x.fill();x.restore();
  txt(d,cx,y-36,{size:32,col:RED,align:'center',a:pa});box(cx-120,y+40,240,110,t+.1,{lw:3},a=>{s.split('|').forEach((w,k)=>txt(w,120,48+k*32,{size:23,align:'center'}))})})}
function sT(t){const t0=g('s4');title(null,'TỪ TEM GIẤY SANG DỮ LIỆU ĐIỆN TỬ',t0);
 tl4(t0+.2,[[t0+.4,'01/3/2026','Giấy chứng nhận|điện tử toàn quốc'],[g('k_ct'),'01/7/2026','NĐ 89/2026|có hiệu lực'],[g('k_ct')+1.6,'31/12/2026','Ngày cuối|còn dán tem'],[g('s5')+.2,'01/01/2027','Ô tô không|còn dán tem']]);
 txt('2026: giai đoạn chuyển tiếp, xe vừa có giấy điện tử, vừa có tem',640,535,{size:26,col:GREY,align:'center',a:P(g('k_ct')+.4,.3)});
 stamp('LƯU TRÊN CƠ SỞ DỮ LIỆU',640,588,P(g('k_csdl'),.35),{size:24,rot:-.03});
 source(SRC_GCN+', VOV',1)}
function sQ(t){vxQA(g('s6'),'Bỏ tem là bỏ đăng kiểm?',g('k_q')+1.2,'KHÔNG. Xe vẫn phải kiểm định đúng chu kỳ.','');
 txt('Xe quá hạn mà vẫn lưu thông: vẫn có thể bị xử phạt',150,524,{size:28,col:RED,a:P(g('k_xp'),.25)});
 source(SRC+', VTV',1)}
function sD(t){const t0=g('s7');title(null,'KHÔNG CÓ TEM, KIỂM TRA THẾ NÀO?',t0,{size:40});
 txt('Theo thông tin đã công bố',640,160,{size:22,col:GREY,align:'center',a:P(g('k_kt'),.25)});
 box(70,185,330,110,g('k_kt')+.2,{},a=>{txt('Cơ sở đăng kiểm',165,50,{size:28,align:'center'});txt('kết quả kiểm định',165,84,{size:20,col:GREY,align:'center'})});
 arrow(408,240,468,240,g('k_cs')-.3,.2);
 box(475,185,330,110,g('k_cs'),{col:BLUE,lw:5},a=>{txt('Dữ liệu điện tử',165,50,{size:28,col:BLUE,align:'center'});txt('được chia sẻ, kết nối',165,84,{size:20,col:GREY,align:'center'})});
 arrow(813,240,873,240,g('k_cs')+1.2,.2);
 box(880,185,330,110,g('k_cs')+1.4,{},a=>{txt('Lực lượng',165,50,{size:28,align:'center'});txt('chức năng',165,84,{size:24,align:'center'})});
 photoCard('highway',380,330,520,250,g('k_cs')+2.2,{rot:-.015});
 stamp('+ CAMERA',1050,450,P(g('k_cam'),.35),{size:32,rot:-.06});
 source(SRC+'  ·  Ảnh minh họa',1)}
function sS(t){const t0=g('s8');title(null,'CHỦ XE TỰ TRA CỨU',t0,{sub:'Giấy chứng nhận kiểm định điện tử'});
 vxSteps(t0+.2,[[g('k_tc'),'Trang tra cứu|của Cục|Đăng kiểm VN'],[g('k_bs'),'Biển số xe|+ màu biển số'],[g('k_sk'),'6 số cuối|của số khung'],[g('k_lpt'),'Loại|phương tiện']]);
 txt('→ xem thời hạn kiểm định, mã QR',640,540,{size:28,col:BLUE,align:'center',a:P(g('k_lpt')+.8,.3)});
 source(SRC_GCN,1)}
function sG(t){const t0=g('s9');title(null,'GIẤY CHỨNG NHẬN ĐIỆN TỬ',t0);
 box(70,170,580,330,t0+.2,{lw:6,col:BLUE},a=>{txt('GHI RÕ',290,48,{size:22,col:GREY,align:'center',ls:3});
  [['Thời hạn hiệu lực',g('k_hh')],['Mức khí thải xe đạt được',g('k_kh')],['Mã QR để xác thực',g('k_qr')]].forEach(([s,ti],i)=>{check(40,94+i*76,40,ti,.25);txt(s,110,128+i*76,{size:30,a:P(ti,.25)})})});
 box(710,170,500,150,g('k_sdt')-.3,{},a=>{txt('Nhắc qua số điện thoại',250,58,{size:30,align:'center'});txt('khi sắp hết hạn',250,98,{size:26,align:'center'});txt('theo thông tin đã công bố',250,132,{size:18,col:GREY,align:'center'})});
 box(710,350,500,150,g('k_hoi'),{col:GREEN},a=>{txt('Tem đang dán trên xe?',250,60,{size:28,align:'center'});txt('Hỏi trung tâm đăng kiểm',250,108,{size:30,col:GREEN,align:'center'})});
 source(SRC_GCN+', VOV',1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Tra cứu ngay ngày hết hạn kiểm định','của xe mình và ghi lại'],[g('k_e2'),'Khi đi đăng kiểm: kiểm tra số điện thoại','chủ xe trên hồ sơ còn đúng'],[g('k_e3'),'Đặt lịch đăng kiểm trước khi hết hạn','không đợi đến ngày cuối'],[g('k_e4'),'Chỉ tra cứu trên trang chính thức','cảnh giác tin nhắn, link lạ mạo danh']])}
function sF(t){vxDisclaimer(g('out'),'Nghị định 89/2026/NĐ-CP · ban hành 30/3/2026 · hiệu lực 01/7/2026','Thông tư 30/2026/TT-BXD · ô tô bỏ dán tem trên kính từ 01/01/2027',g('k_src'),SRC+'  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Nghị định 89/2026/NĐ-CP  ·  ban hành 30/3/2026  ·  hiệu lực 01/7/2026  ·  bỏ tem trên kính từ 01/01/2027',
 images:{kinh:'img/kinh.jpg',highway:'img/highway.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sH],[()=>g('s3')-.15,sK],[()=>g('s4')-.15,sT],[()=>g('s6')-.15,sQ],[()=>g('s7')-.15,sD],[()=>g('s8')-.15,sS],[()=>g('s9')-.15,sG],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sF]]});
