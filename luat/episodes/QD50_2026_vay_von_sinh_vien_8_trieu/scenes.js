// Tập: Vay vốn học sinh, sinh viên tối đa 8 triệu đồng/tháng (Quyết định 50/2026/QĐ-TTg, ban hành 11/2026, hiệu lực 01/01/2027).
// Nghiêm túc, không nhạc. Lên kênh 09:00 ngày 01/01/2027 (đúng ngày hiệu lực). Mở đầu bằng vxQA.
// Kiểu cảnh: vxQA + con dấu, badge, thẻ ảnh + ô số hiệu, sơ đồ ô + mũi tên, danh sách nhóm + thẻ ảnh, vxSteps, vxCompare, con dấu, vxTimeline, hai ô trước/sau, vxTodo, vxDisclaimer.
const SRC='Nguồn: Báo Chính phủ (baochinhphu.vn), VietnamPlus, Nhân Dân, VOV, VTV';
const SRC_HS='Nguồn: VietnamPlus, VTV, Nhân Dân (theo QĐ 50/2026/QĐ-TTg)  ·  Hồ sơ cụ thể: hỏi Ngân hàng Chính sách xã hội';
const SRC_TN='Nguồn: Báo Chính phủ, Nhân Dân (theo QĐ 50/2026/QĐ-TTg)  ·  Thời hạn cụ thể: Ngân hàng Chính sách xã hội quyết định';
function sA(t){vxQA(.3,'Sinh viên nhà khó khăn được vay bao nhiêu mỗi tháng?',g('k_ans'),'Tối đa 8 triệu đồng/tháng, từ 01/01/2027','Trước đây: tối đa 4 triệu đồng/tháng');
 stamp('GẤP ĐÔI',1010,505,P(g('k_x2'),.35),{size:34,rot:-.06});
 source(SRC,P(1,.4))}
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Văn bản nào quy định',g('k_m1')],['Ai được vay',g('k_m2')],['Vay được bao nhiêu',g('k_m3')],['Lãi suất, khi nào trả nợ',g('k_m4')],['Bạn nên làm gì',g('k_m5')]];
 it.forEach(([s,ti],i)=>{const gr=i==4;box(260,158+i*84,760,70,ti-.2,gr?{col:GREEN}:{},a=>{badge(i+1,44,35,ti-.1,22,gr?GREEN:RED);txt(s,90,46,{size:30,col:gr?GREEN:INK})})});
 source(SRC,1)}
function sP(t){const t0=g('s1');title(null,'VĂN BẢN NÀO?',t0);
 photoCard('books',70,190,400,260,t0+.3,{rot:-.03});
 box(540,150,660,170,g('k_qd')-.1,{lw:6},a=>{txt('QUYẾT ĐỊNH CỦA THỦ TƯỚNG CHÍNH PHỦ',330,44,{size:20,col:GREY,align:'center',ls:2});
  txt('Số 50/2026/QĐ-TTg',330,104,{size:50,col:BLUE,align:'center'});txt('về tín dụng đối với học sinh, sinh viên',330,145,{size:24,align:'center'})});
 box(540,338,320,110,g('k_bh'),{},a=>{txt('BAN HÀNH',160,38,{size:18,col:GREY,align:'center',ls:3});txt('tháng 11/2026',160,86,{size:34,col:INK,align:'center'})});
 box(880,338,320,110,g('k_hl'),{lw:6},a=>{txt('HIỆU LỰC',160,38,{size:18,col:GREY,align:'center',ls:3});txt('01/01/2027',160,86,{size:38,col:RED,align:'center'})});
 box(540,466,660,96,g('k_tt'),{col:GREY,lw:3},a=>{txt('THAY THẾ',330,34,{size:18,col:GREY,align:'center',ls:3});txt('QĐ 157/2007/QĐ-TTg  và  QĐ 05/2022/QĐ-TTg',330,72,{size:26,align:'center'})});
 source(SRC+'  ·  Ảnh minh họa',1)}
function sN(t){const t0=g('s2');title(null,'CHƯƠNG TRÌNH CHO VAY ƯU ĐÃI',t0);
 const B=[[60,'Nhà nước','chính sách ưu đãi',g('k_nn')],[475,'Ngân hàng','Chính sách xã hội',g('k_nh')],[890,'Học sinh, sinh viên','học phí, sinh hoạt',g('k_hp')]];
 B.forEach(([bx,a1,a2,ti],i)=>{if(i)arrow(bx-62,320,bx-8,320,ti-.25,.2);
  box(bx,230,330,180,ti,i==1?{lw:6}:{},a=>{txt(a1,165,82,{size:i==2?30:34,align:'center',col:i==1?BLUE:INK});txt(a2,165,126,{size:i==1?30:24,align:'center',col:i==1?BLUE:GREY})})});
 txt('Hỗ trợ chi phí học tập và sinh hoạt khi đi học',640,500,{size:30,align:'center',a:P(g('k_hp')+.4,.25)});
 underline(905,428,300,g('k_hp')+.9,.3);
 source(SRC,1)}
function sS(t){const t0=g('s3');title(null,'AI ĐƯỢC VAY?',t0,{sub:'Công dân Việt Nam học đại học, cao đẳng, trung cấp hoặc học nghề, thuộc 1 trong 3 nhóm'});
 const G=[['Mồ côi cha mẹ, hoặc cha mẹ đều mất khả năng','lao động, mất năng lực hành vi dân sự, mất tích',g('k_n1')],
  ['Thành viên hộ nghèo, hộ cận nghèo,','hộ có mức sống trung bình',g('k_n2')],
  ['Gia đình khó khăn tài chính do tai nạn, bệnh tật,','thiên tai, hỏa hoạn, dịch bệnh',g('k_n3')]];
 G.forEach(([a1,a2,ti],i)=>{box(60,206+i*120,760,104,ti-.1,{},a=>{badge(i+1,44,52,ti,24);txt('NHÓM '+(i+1),90,32,{size:16,col:RED,ls:3});txt(a1,90,62,{size:24});txt(a2,90,92,{size:24})})});
 photoCard('grads',870,230,350,300,g('k_dh'),{rot:.03});
 txt('3 nhóm',1045,580,{size:30,col:RED,align:'center',a:P(g('k_ba'),.25)});
 source(SRC+'  ·  Ảnh minh họa',1)}
// Như vxSteps nhưng ô rộng 340 cho 3 bước (chữ dài không chạm viền).
function steps3(steps){const n=steps.length,w=340,x0=640-(n*w+(n-1)*40)/2;steps.forEach(([t,s],i)=>{const px=x0+i*(w+40);if(i)arrow(px-36,360,px-6,360,t-.2,.15);
 box(px,250,w,220,t,{},a=>{badge(i+1,w/2,46,t+.1,24);s.split('|').forEach((l,k)=>txt(l,w/2,118+k*34,{size:26,align:'center'}))})})}
function sT(t){const t0=g('s5');title(null,'XÁC NHẬN VÀ HỒ SƠ',t0,{sub:'Theo quy định'});
 steps3([[g('k_x1'),'UBND cấp xã|xác nhận đối tượng|(nhóm 1, nhóm 3)'],[g('k_y1'),'Năm thứ nhất:|giấy báo trúng tuyển|hoặc xác nhận trường'],[g('k_y2'),'Từ năm thứ hai:|trường xác nhận|đang theo học']]);
 box(240,500,800,70,g('k_hs'),{col:BLUE,lw:3},a=>{txt('Hồ sơ cụ thể: hỏi Ngân hàng Chính sách xã hội',400,45,{size:26,align:'center'})});
 source(SRC_HS,1)}
function sC(t){const t0=g('s6');title(null,'VAY ĐƯỢC BAO NHIÊU?',t0);
 vxCompare(t0+.3,['TRƯỚC ĐÂY','Tối đa','4 triệu đồng','mỗi tháng'],['TỪ 01/01/2027','Tối đa','8 triệu đồng','mỗi tháng, mỗi người'],g('k_tr'));
 txt('Ngân hàng Chính sách xã hội quyết định mức cụ thể theo nhu cầu và học phí',640,578,{size:24,align:'center',a:P(g('k_cu'),.25)});
 source(SRC,1)}
function sL(t){const t0=g('s7');title(null,'LÃI SUẤT',t0);
 photoCard('cap',70,180,380,280,t0+.2,{rot:.03});
 box(520,170,690,300,g('k_ls')-.4,{lw:6},a=>{txt('LÃI SUẤT VAY',345,50,{size:22,col:GREY,align:'center',ls:3});
  txt('= lãi suất cho vay',345,128,{size:42,align:'center'});txt('hộ nghèo',345,188,{size:56,col:RED,align:'center'});
  txt('do Thủ tướng Chính phủ quyết định',345,250,{size:26,col:GREY,align:'center',a:P(g('k_ttg'),.25)})});
 stamp('THEO TỪNG THỜI KỲ',865,528,P(g('k_ttg')+.8,.35),{size:28,rot:-.04});
 source(SRC+'  ·  Ảnh minh họa',1)}
function sR(t){const t0=g('s8');title(null,'KHI NÀO TRẢ NỢ?',t0,{sub:'Theo quy định'});
 vxTimeline(g('k_kt'),[[g('k_kt')+.3,'Ra trường','Kết thúc|khóa học'],[g('k_12'),'+12 tháng','Bắt đầu trả|gốc và lãi'],[g('k_tth'),'Trả sớm','Trả trước hạn|không bị phạt']]);
 box(200,510,880,70,g('k_hoi'),{col:BLUE,lw:3},a=>{txt('Thời hạn trả nợ cụ thể: Ngân hàng Chính sách xã hội quyết định',440,45,{size:24,align:'center'})});
 source(SRC_TN,1)}
function sK(t){const t0=g('s9');title(null,'KHOẢN VAY CŨ THÌ SAO?',t0);
 box(80,200,480,250,g('k_cu1'),{col:GREY},a=>{txt('HỢP ĐỒNG KÝ TRƯỚC',240,52,{size:22,col:GREY,align:'center',ls:2});txt('01/01/2027',240,100,{size:34,col:GREY,align:'center'});
  txt('Tiếp tục thực hiện',240,164,{size:30,align:'center'});txt('theo cam kết đã ký',240,206,{size:30,align:'center'})});
 arrow(572,325,708,325,g('k_mo')-.25,.2);
 box(720,200,480,250,g('k_mo'),{lw:7},a=>{txt('GIẢI NGÂN TỪ',240,52,{size:22,col:RED,align:'center',ls:2});txt('01/01/2027',240,100,{size:34,col:RED,align:'center'});
  txt('Áp dụng',240,164,{size:30,align:'center'});txt('mức vay mới',240,206,{size:30,col:RED,align:'center'})});
 source(SRC,1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Kiểm tra gia đình có thuộc','1 trong 3 nhóm được vay hay không'],[g('k_e2'),'Chuẩn bị giấy báo trúng tuyển hoặc xác nhận','của trường; xác nhận của UBND xã nếu cần'],[g('k_e3'),'Liên hệ Ngân hàng Chính sách xã hội','hoặc tổ tiết kiệm và vay vốn nơi cư trú'],[g('k_e4'),'Chỉ vay đúng nhu cầu','Ghi nhớ mốc trả nợ sau khi ra trường']])}
function sF(t){vxDisclaimer(g('out'),'Quyết định 50/2026/QĐ-TTg của Thủ tướng Chính phủ · ban hành tháng 11/2026','Hiệu lực 01/01/2027 · thay thế QĐ 157/2007/QĐ-TTg và QĐ 05/2022/QĐ-TTg',g('k_src'),SRC+'  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Quyết định 50/2026/QĐ-TTg  ·  ban hành tháng 11/2026  ·  hiệu lực 01/01/2027',
 images:{books:'img/books.jpg',grads:'img/grads.jpg',cap:'img/cap.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sN],[()=>g('s3')-.15,sS],[()=>g('s5')-.15,sT],[()=>g('s6')-.15,sC],[()=>g('s7')-.15,sL],[()=>g('s8')-.15,sR],[()=>g('s9')-.15,sK],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sF]]});
