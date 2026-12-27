// Tập: Thuế GTGT trở lại 10% từ 01/01/2027 (NQ 204/2025/QH15 hết giảm 2%; Công văn 20931/BTC-CST ngày 22/12/2026 không gia hạn).
// Nghiêm túc, không nhạc. Mở đầu vxCompare 8% → 10%.
// Kiểu cảnh: vxCompare, badge, sơ đồ ô + mũi tên, vxQA, vxTimeline, photoCard, vxBars, vxBig, stamp, vxTodo, vxDisclaimer.
const SRC='Nguồn: baochinhphu.vn, Báo Nhân Dân, VTV, VietnamPlus (NQ 204/2025/QH15; Công văn 20931/BTC-CST)';
const SRCNQ='Nguồn: Báo Nhân Dân, baochinhphu.vn, LSVN (Nghị quyết 204/2025/QH15)';
const SRCCV='Nguồn: baochinhphu.vn, VTV, Báo Nhân Dân, VietnamPlus (Công văn 20931/BTC-CST, 22/12/2026)';
function sA(t){title(null,'THUẾ GIÁ TRỊ GIA TĂNG (VAT) TỪ 01/01/2027',.2,{size:38});
 vxCompare(g('k_tg'),['ĐẾN 31/12/2026','Thuế GTGT','8%','giảm 2% theo NQ 204'],['TỪ 01/01/2027','Thuế GTGT','10%','theo Luật Thuế GTGT'],g('k_tu'));
 stamp('KHÔNG GIA HẠN',640,574,P(g('k_gh'),.35),{size:34,rot:-.03});
 source(SRC,P(.5,.4))}
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Văn bản nào quy định',g('k_m1')],['Hàng nào bị ảnh hưởng',g('k_m2')],['Giá có thể thay đổi ra sao',g('k_m3')],['Bạn nên làm gì',g('k_m4')]];
 it.forEach(([s,ti],i)=>{const gr=i==3;box(260,170+i*96,760,78,ti-.2,gr?{col:GREEN}:{},a=>{badge(i+1,44,39,ti-.1,22,gr?GREEN:RED);txt(s,90,50,{size:32,col:gr?GREEN:INK})})});
 source(SRC,1)}
function sP(t){const t0=g('s1');title(1,'VĂN BẢN NÀO?',t0);
 box(140,160,1000,130,g('k_nq')-.1,{lw:6},a=>{txt('NGHỊ QUYẾT CỦA QUỐC HỘI',500,46,{size:22,col:GREY,align:'center',ls:3});txt('Số 204/2025/QH15',500,104,{size:52,col:BLUE,align:'center'})});
 box(140,320,480,130,g('k_qh'),{},a=>{txt('QUỐC HỘI THÔNG QUA',240,42,{size:18,col:GREY,align:'center',ls:3});txt('17/6/2025',240,98,{size:42,col:INK,align:'center'})});
 box(660,320,480,130,g('k_giam'),{},a=>{txt('THUẾ SUẤT GTGT',240,42,{size:18,col:GREY,align:'center',ls:3});txt('10%  →  8%',240,98,{size:46,col:RED,align:'center'})});
 box(140,480,1000,90,g('k_tu1'),{col:GREY},a=>{txt('Áp dụng: 01/7/2025',260,58,{size:32,align:'center'});txt('→  hết ngày 31/12/2026',700,58,{size:32,col:RED,align:'center',a:P(g('k_het'),.25)})});
 source(SRCNQ,1)}
function sD(t){const t0=g('s2');title(null,'HÀNG NÀO ĐƯỢC GIẢM?',t0);
 box(90,170,440,140,g('k_10a'),{lw:6},a=>{txt('HÀNG HÓA, DỊCH VỤ',220,50,{size:22,col:GREY,align:'center',ls:3});txt('chịu thuế suất 10%',220,104,{size:36,align:'center'})});
 arrow(540,240,700,240,g('k_10b'),.25);
 box(710,170,480,140,g('k_10b')+.3,{col:GREEN,lw:6},a=>{txt('ĐƯỢC GIẢM',240,50,{size:22,col:GREEN,align:'center',ls:3});txt('còn 8% (đến 31/12/2026)',240,104,{size:32,col:GREEN,align:'center'})});
 box(90,380,210,130,g('k_5'),{col:GREY},a=>{txt('Thuế 5%',105,78,{size:32,align:'center'})});
 box(320,380,210,130,g('k_kct'),{col:GREY},a=>{txt('Không chịu',105,60,{size:28,align:'center'});txt('thuế',105,98,{size:28,align:'center'})});
 arrow(540,445,700,445,g('k_kd')-.2,.25);
 box(710,380,480,130,g('k_kd'),{},a=>{txt('KHÔNG THUỘC DIỆN',240,56,{size:28,col:RED,align:'center',ls:2});txt('giảm 2%',240,100,{size:30,align:'center'})});
 source(SRCNQ,1)}
function sL(t){const t0=g('s3');title(null,'NHÓM KHÔNG ĐƯỢC GIẢM NGAY TỪ ĐẦU',t0,{size:38});
 const L=[['Viễn thông','k_n1'],['Tài chính, ngân hàng,|chứng khoán, bảo hiểm','k_n2'],['Kinh doanh|bất động sản','k_n3'],['Sản phẩm kim loại','k_n4'],['Khoáng sản|(trừ than)','k_n5'],['Hàng chịu thuế TTĐB|(trừ xăng)','k_n6']];
 L.forEach(([s,k],i)=>{const c=i%3,r=Math.floor(i/3),ti=g(k);box(70+c*390,180+r*190,360,160,ti-.1,{},a=>{badge(i+1,36,36,ti,20);const ls=s.split('|');ls.forEach((l,j)=>txt(l,180,(ls.length>1?78:96)+j*38,{size:28,align:'center'}))})});
 source('Nguồn: baochinhphu.vn (26/12/2026); Nghị quyết 204/2025/QH15, Nghị định 174/2025/NĐ-CP',1)}
function sQ(t){vxQA(g('s4'),'Có gia hạn giảm 2% sang năm 2027 không?',g('k_ko'),'KHÔNG gia hạn sang năm 2027','');
 txt('Bộ Tài chính: Công văn 20931/BTC-CST, ngày 22/12/2026',150,522,{size:30,col:BLUE,a:P(g('k_cv'),.25)});
 stamp('TRẢ LỜI KIẾN NGHỊ KÉO DÀI',900,580,P(g('k_tl'),.35),{size:22,rot:-.03});
 source(SRCCV,1)}
function sT(t){const t0=g('s5');title(2,'MỐC THỜI GIAN',t0);
 vxTimeline(t0+.1,[[t0+.3,'01/7/2025','Bắt đầu giảm|10% → 8%'],[t0+1.0,'31/12/2026','Hết thời gian|giảm'],[g('k_t5b')+.3,'01/01/2027','Trở lại|thuế suất 10%']]);
 box(240,520,800,72,g('k_luat'),{lw:5},a=>{txt('Theo Luật Thuế giá trị gia tăng',400,48,{size:32,col:BLUE,align:'center'})});
 source(SRCCV,1)}
function sW(t){const t0=g('s6');title(null,'VÌ SAO TRỞ LẠI 10%?',t0);
 photoCard('shop',70,170,460,320,t0+.3,{rot:-.025});
 box(590,170,620,150,g('k_r1'),{col:GREEN},a=>{check(30,50,50,g('k_r1')+.3,.25);txt('Chính sách giảm thuế',350,62,{size:30,align:'center'});txt('ĐÃ HẾT THỜI HẠN Quốc hội quyết định',350,108,{size:26,col:GREEN,align:'center'})});
 box(590,350,620,140,g('k_r2'),{lw:6},a=>{txt('KHÔNG PHẢI',310,56,{size:24,col:RED,align:'center',ls:3});txt('chính sách tăng thuế mới',310,104,{size:32,align:'center'})});
 source(SRC+'  ·  Ảnh minh họa',1)}
function sB(t){const t0=g('s7');title(3,'GIÁ CÓ THỂ THAY ĐỔI THẾ NÀO?',t0,{sub:'VÍ DỤ: giá trước thuế 100.000 đồng'});
 vxBars(g('k_vd')+.2,[[g('k_vd')+.4,'Giá trước thuế',100000,'100.000 đồng'],[g('k_b26'),'Năm 2026 (thuế 8%)',108000,'108.000 đồng'],[g('k_b27'),'Từ 2027 (thuế 10%)',110000,'110.000 đồng',true]],125000);
 source('Phép tính minh họa; thuế suất theo NQ 204/2025/QH15 và Luật Thuế GTGT',1)}
function sG(t){vxBig(g('s8')+.1,'VÍ DỤ, NẾU NGƯỜI BÁN TÍNH ĐỦ THUẾ MỚI','+2.000đ','cho mỗi 100.000 đồng giá trước thuế');
 txt('Giá thực tế còn tùy từng cửa hàng',640,575,{size:28,col:GREY,align:'center',a:P(g('k_tt'),.25)});
 source('Phép tính minh họa, không phải mức giá do cơ quan nhà nước công bố',1)}
function sH(t){const t0=g('s9');title(null,'HỘ, CÁ NHÂN KINH DOANH',t0);
 photoCard('receipt',70,170,440,320,t0+.3,{rot:.02});
 box(570,190,640,130,g('k_hq')+.6,{col:BLUE,lw:4},a=>{txt('TÍNH THUẾ THEO TỶ LỆ %',320,52,{size:22,col:GREY,align:'center',ls:3});txt('trên doanh thu',320,98,{size:30,align:'center'})});
 arrow(890,326,890,366,g('k_ha')-.2,.15);
 box(570,370,640,130,g('k_ha'),{lw:6},a=>{txt('Từ năm 2027: thôi được hưởng',320,56,{size:30,col:RED,align:'center'});txt('mức giảm theo NQ 204/2025/QH15',320,98,{size:26,align:'center'})});
 source(SRC+'  ·  Ảnh minh họa',1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Người bán: kiểm tra phần mềm hóa đơn','từ 01/01/2027 ghi đúng thuế suất 10%'],[g('k_e2'),'Xem lại bảng giá và hợp đồng','đã ghi giá gồm thuế'],[g('k_e3'),'Người mua: giữ hóa đơn','kiểm tra dòng thuế suất khi thanh toán'],[g('k_e4'),'Giao hàng, xuất hóa đơn sát giao thời năm:','hỏi cơ quan thuế quản lý']])}
function sF(t){vxDisclaimer(g('out'),'NQ 204/2025/QH15 · thông qua 17/6/2025 · giảm 2% đến hết 31/12/2026','Không gia hạn: Công văn 20931/BTC-CST ngày 22/12/2026 của Bộ Tài chính',g('k_src'),SRC+'  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Nghị quyết 204/2025/QH15  ·  thông qua 17/6/2025  ·  áp dụng 01/7/2025 – 31/12/2026',
 images:{shop:'img/shop.jpg',receipt:'img/receipt.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sD],[()=>g('s3')-.15,sL],[()=>g('s4')-.15,sQ],[()=>g('s5')-.15,sT],[()=>g('s6')-.15,sW],[()=>g('s7')-.15,sB],[()=>g('s8')-.15,sG],[()=>g('s9')-.15,sH],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sF]]});
