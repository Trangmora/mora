// Tập: Lệ phí cấp đổi, cấp lại thẻ căn cước từ 01/01/2027 (TT 64/2025/TT-BTC hết giảm 50%; mức gốc TT 73/2024/TT-BTC; miễn cho công dân số theo TT 117/2026/TT-BTC).
// Nghiêm túc, 2 phút 46 giây, không nhạc. Mở đầu bằng vxCompare (khác vxBig của tập thuốc lá).
// Kiểu cảnh: vxCompare, badge, vxTimeline, sơ đồ ô + mũi tên, vxBars, photoCard, vxSteps, stamp, vxQA, vxTodo, vxDisclaimer.
const SRC='Nguồn: xaydungchinhsach.chinhphu.vn, vbpl.vn, VOV, VTV (Thông tư 64/2025/TT-BTC)';
const SRC73='Nguồn: xaydungchinhsach.chinhphu.vn, Báo Nhân Dân, VTV (Thông tư 73/2024/TT-BTC)';
const SRC117='Nguồn: xaydungchinhsach.chinhphu.vn, VietnamPlus, Báo Nhân Dân (Thông tư 117/2026/TT-BTC)';
function sA(t){title(null,'LỆ PHÍ CẤP ĐỔI, CẤP LẠI THẺ CĂN CƯỚC',.2,{size:38});
 vxCompare(.5,['NĂM 2026','Cấp đổi, cấp lại','GIẢM 50%','theo TT 64/2025'],['TỪ 01/01/2027','Hết giảm 50%','Cấp đổi: 50.000 đồng','Cấp lại: 70.000 đồng'],g('k_tu'));
 stamp('HẾT GIẢM SAU 31/12/2026',640,578,P(g('k_kt')+.4,.35),{size:30,rot:-.02});
 source(SRC+'; '+SRC73.replace('Nguồn: ',''),P(.5,.4))}
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Văn bản nào quy định',g('k_m1')],['Mức lệ phí gốc',g('k_m2')],['Ai vẫn được miễn',g('k_m3')],['Bạn nên làm gì',g('k_m4')]];
 it.forEach(([s,ti],i)=>{const gr=i==3;box(260,170+i*96,760,78,ti-.2,gr?{col:GREEN}:{},a=>{badge(i+1,44,39,ti-.1,22,gr?GREEN:RED);txt(s,90,50,{size:32,col:gr?GREEN:INK})})});
 source(SRC,1)}
function sP(t){const t0=g('s1');title(1,'VĂN BẢN NÀO?',t0);
 box(140,160,1000,130,g('k_tt')-.1,{lw:6},a=>{txt('THÔNG TƯ CỦA BỘ TÀI CHÍNH',500,46,{size:22,col:GREY,align:'center',ls:3});txt('Số 64/2025/TT-BTC',500,104,{size:52,col:BLUE,align:'center'})});
 box(140,320,480,130,g('k_btc')+.3,{},a=>{txt('NGÀY BAN HÀNH',240,42,{size:18,col:GREY,align:'center',ls:3});txt('30/6/2025',240,98,{size:42,col:INK,align:'center'})});
 box(660,320,480,130,g('k_g50'),{},a=>{txt('GIẢM LỆ PHÍ CẤP ĐỔI, CẤP LẠI',240,42,{size:18,col:GREY,align:'center',ls:3});txt('50%',240,98,{size:46,col:RED,align:'center'})});
 box(140,480,1000,90,g('k_tu1'),{col:GREY},a=>{txt('Áp dụng: 01/7/2025',260,58,{size:32,align:'center'});txt('→  hết ngày 31/12/2026',700,58,{size:32,col:RED,align:'center',a:P(g('k_het'),.25)})});
 source(SRC,1)}
function sT(t){const t0=g('s2');title(null,'KHI NÀO HẾT GIẢM?',t0);
 vxTimeline(t0+.1,[[t0+.2,'01/7/2025','Bắt đầu|giảm 50%'],[t0+.9,'31/12/2026','Hết thời gian|giảm'],[g('k_ke')+1.6,'01/01/2027','Về mức thu|thông tư gốc']]);
 box(240,508,800,72,g('k_t73'),{lw:5},a=>{txt('Thông tư gốc:',150,48,{size:28,col:GREY,align:'center'});txt('73/2024/TT-BTC',520,48,{size:36,col:BLUE,align:'center'})});
 txt('hoặc văn bản sửa đổi, thay thế nếu có',640,215,{size:24,col:GREY,align:'center',a:P(g('k_vb'),.25)});
 source(SRC,1)}
function sH(t){const t0=g('s3');title(null,'CẤP ĐỔI VÀ CẤP LẠI KHÁC NHAU THẾ NÀO?',t0,{size:38});
 box(80,190,520,300,g('k_cd'),{lw:6},a=>{txt('CẤP ĐỔI',260,60,{size:36,col:RED,align:'center',ls:3});txt('Làm thẻ mới thay thẻ cũ',260,118,{size:28,align:'center'});
  ['• Thẻ hết hạn','• Thẻ bị hỏng','• Thông tin trên thẻ thay đổi'].forEach((s,i)=>txt(s,60,176+i*40,{size:26,a:P(g('k_vd')+i*.7,.25)}))});
 box(680,190,520,300,g('k_cl'),{lw:6},a=>{txt('CẤP LẠI',260,60,{size:36,col:RED,align:'center',ls:3});txt('Làm thẻ khi bị mất thẻ',260,118,{size:28,align:'center'})});
 icon('paper',890,350,110,g('k_cl')+.4,.5);
 source('Nguồn: Luật Căn cước; diễn giải chung, xaydungchinhsach.chinhphu.vn',1)}
function sB(t){const t0=g('s4');title(2,'MỨC LỆ PHÍ GỐC (THÔNG TƯ 73/2024)',t0,{sub:'Áp dụng lại từ 01/01/2027, mỗi thẻ'});
 vxBars(g('k_b0')+1,[[g('k_b1'),'CCCD → căn cước',30000,'30.000 đồng'],[g('k_b2'),'Cấp đổi',50000,'50.000 đồng',true],[g('k_b3'),'Cấp lại',70000,'70.000 đồng',true]],80000);
 const p=P(g('k_nua'),.3);if(p>0)box(240,480,800,100,g('k_nua'),{col:GREY},a=>{txt('Năm 2026 (đang giảm 50%): chỉ nộp một nửa',400,42,{size:28,align:'center'});txt('Từ 2027, nếu không được miễn: gấp đôi so với 2026',400,80,{size:26,col:RED,align:'center',a:P(g('k_gd')-.6,.25)})});
 source(SRC73,1)}
function sN(t){const t0=g('s6');title(3,'NGOẠI LỆ: CÔNG DÂN SỐ',t0);
 photoCard('phone',70,170,440,300,g('k_nl')+.2,{rot:-.025});
 box(560,170,640,130,g('k_nq'),{col:BLUE,lw:4},a=>{txt('NGHỊ QUYẾT CỦA CHÍNH PHỦ',320,44,{size:20,col:GREY,align:'center',ls:3});txt('về phát triển công dân số',320,92,{size:30,align:'center'})});
 arrow(880,306,880,336,g('k_117')-.2,.15);
 box(560,340,640,130,g('k_117'),{lw:6},a=>{txt('THÔNG TƯ CỦA BỘ TÀI CHÍNH',320,44,{size:20,col:GREY,align:'center',ls:3});txt('Số 117/2026/TT-BTC',320,96,{size:40,col:BLUE,align:'center'})});
 stamp('MIỄN NHIỀU PHÍ, LỆ PHÍ',880,540,P(g('k_cds'),.35),{size:28,rot:-.03,col:GREEN});
 source(SRC117+'  ·  Ảnh minh họa',1)}
function sS(t){const t0=g('s7');title(null,'ĐIỀU KIỆN ĐƯỢC MIỄN LỆ PHÍ',t0);
 vxSteps(t0+.2,[[g('k_c1'),'Định danh|điện tử|mức độ 2'],[g('k_c2'),'Tích hợp|thông tin, giấy tờ|trên VNeID'],[g('k_c3'),'Nộp hồ sơ|dịch vụ công|trực tuyến'],[g('k_c4'),'MIỄN|lệ phí cấp đổi,|cấp lại']]);
 txt('Cần đáp ứng đủ các điều kiện',640,530,{size:26,col:GREY,align:'center',a:P(g('k_c4')+.6,.25)});
 source(SRC117,1)}
function sX(t){const t0=g('s8');title(null,'MIỄN ĐẾN KHI NÀO?',t0);
 box(120,180,480,150,g('k_mi')-.2,{col:GREEN},a=>{txt('BẮT ĐẦU MIỄN',240,46,{size:20,col:GREEN,align:'center',ls:3});txt('15/8/2026',240,110,{size:50,col:GREEN,align:'center'})});
 arrow(612,255,668,255,g('k_28')-.2,.2);
 box(680,180,480,150,g('k_28'),{lw:6},a=>{txt('HẾT NGÀY',240,46,{size:20,col:RED,align:'center',ls:3});txt('28/02/2027',240,110,{size:50,col:RED,align:'center'})});
 box(240,390,800,110,g('k_m3b'),{col:GREY},a=>{txt('Từ 01/3/2027: theo thông tư gốc,',400,48,{size:30,align:'center'});txt('trừ khi có văn bản mới',400,88,{size:26,col:GREY,align:'center'})});
 stamp('CHỈ KHI NỘP TRỰC TUYẾN',640,552,P(g('k_m3b')+1.5,.35),{size:26,rot:.02});
 source(SRC117,1)}
function sQ(t){vxQA(g('s9'),'Từ 01/01/2027, nộp trực tiếp thì sao?',g('k_tt9')+.4,'Nộp đủ mức gốc: cấp đổi 50.000đ, cấp lại 70.000đ','Một số nhóm vẫn được miễn: hỏi Công an cấp xã');
 source(SRC73,1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Kiểm tra hạn thẻ căn cước','của mình và của người thân'],[g('k_e2'),'Cần đổi thẻ: kiểm tra định danh mức độ 2','và việc tích hợp giấy tờ trên VNeID'],[g('k_e3'),'Ưu tiên nộp qua dịch vụ công trực tuyến','để được miễn trong thời gian áp dụng'],[g('k_e4'),'Hỏi Công an cấp xã nơi cư trú','nếu không chắc mình thuộc nhóm được miễn']])}
function sF(t){vxDisclaimer(g('out'),'TT 64/2025/TT-BTC · ban hành 30/6/2025 · giảm 50% đến hết 31/12/2026','Mức gốc: TT 73/2024/TT-BTC · Miễn cho công dân số: TT 117/2026/TT-BTC',g('k_src'),SRC+'; Chính phủ  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Thông tư 64/2025/TT-BTC  ·  ban hành 30/6/2025  ·  hiệu lực 01/7/2025 – 31/12/2026',
 images:{phone:'img/phone.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sT],[()=>g('s3')-.15,sH],[()=>g('s4')-.15,sB],[()=>g('s6')-.15,sN],[()=>g('s7')-.15,sS],[()=>g('s8')-.15,sX],[()=>g('s9')-.15,sQ],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sF]]});
