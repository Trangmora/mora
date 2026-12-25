// Tập: Thuế tuyệt đối với thuốc lá từ 01/01/2027 (Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15, thông qua 14/6/2025, hiệu lực 01/01/2026).
// Nghiêm túc, khoảng 2 phút 35 giây, không nhạc. Mở đầu bằng vxBig (khác tập ND444 mới nhất mở bằng vxBars).
// Kiểu cảnh: vxBig, badge, vxTimeline, sơ đồ ô + mũi tên, vxCompare, vxBars, thẻ hỏi – đáp, photoCard, vxTodo, vxDisclaimer.
const SRC='Nguồn: Quốc hội (Luật 66/2025/QH15), xaydungchinhsach.chinhphu.vn, Báo Nhân Dân, VTV';
const SRC_L='Nguồn: Báo Nhân Dân, Thị trường 24h – VTV (Luật 66/2025/QH15)';
function sA(t){vxBig(.3,'THUẾ TUYỆT ĐỐI TỪ 01/01/2027','2.000 đồng','');
 txt('mỗi bao thuốc lá điếu, cộng thêm vào thuế hiện hành',640,500,{size:32,w:600,align:'center',a:P(g('k_big'),.3)});
 txt('Lần đầu áp dụng với thuốc lá',640,560,{size:28,col:GREY,align:'center',a:P(g('k_lan'),.25)});
 stamp('TĂNG DẦN MỖI NĂM',1040,150,P(g('k_tang')-.2,.35),{size:28,rot:.05});
 photoCard('stick',50,80,220,147,3,{rot:-.04});
 source(SRC_L,P(1,.4))}
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Văn bản nào quy định',g('k_m1')],['Thuế tuyệt đối là gì',g('k_m2')],['Lộ trình tăng đến năm 2031',g('k_m3')],['Ai bị ảnh hưởng',g('k_m4')],['Bạn nên làm gì',g('k_m5')]];
 it.forEach(([s,ti],i)=>{const gr=i==4;box(260,160+i*84,760,70,ti-.2,gr?{col:GREEN}:{},a=>{badge(i+1,44,35,ti-.1,22,gr?GREEN:RED);txt(s,90,46,{size:30,col:gr?GREEN:INK})})});
 source(SRC,1)}
function sP(t){const t0=g('s1');title(null,'VĂN BẢN NÀO?',t0);
 box(140,160,1000,130,g('k_so')-.1,{lw:6},a=>{txt('LUẬT THUẾ TIÊU THỤ ĐẶC BIỆT',500,46,{size:22,col:GREY,align:'center',ls:3});txt('Số 66/2025/QH15',500,104,{size:52,col:BLUE,align:'center'})});
 box(140,320,480,130,g('k_qh'),{},a=>{txt('QUỐC HỘI THÔNG QUA',240,42,{size:18,col:GREY,align:'center',ls:3});txt('14/6/2025',240,98,{size:42,col:RED,align:'center'})});
 box(660,320,480,130,g('k_pt'),{},a=>{txt('ĐẠI BIỂU TÁN THÀNH',240,42,{size:18,col:GREY,align:'center',ls:3});txt('448/454',240,98,{size:42,col:GREEN,align:'center'})});
 icon('paper',590,480,90,g('k_so')+.3,.5);
 source(SRC,1)}
function sT(t){const t0=g('s2');title(null,'KHI NÀO ÁP DỤNG?',t0);
 vxTimeline(t0+.1,[[t0+.2,'14/6/2025','Quốc hội|thông qua'],[g('k_hl')+.5,'01/01/2026','Luật có|hiệu lực'],[g('k_lt')+1.4,'01/01/2027','Thuế tuyệt đối|bắt đầu']]);
 txt('Mức thuế tuyệt đối tăng dần theo lộ trình đến năm 2031',640,525,{size:26,col:GREY,align:'center',a:P(g('k_27'),.25)});
 stamp('MỐC THAY ĐỔI: 01/01/2027',640,588,P(g('k_vv')+.3,.35),{size:26,rot:-.02});
 source(SRC,1)}
function sH(t){const t0=g('s3');title(null,'THUẾ TIÊU THỤ ĐẶC BIỆT LÀ GÌ?',t0);
 box(240,160,800,100,g('k_dn'),{lw:5},a=>{txt('Thuế đánh vào hàng hóa cần hạn chế tiêu dùng',400,44,{size:28,align:'center'});txt('thuốc lá · rượu · bia',400,82,{size:26,col:RED,align:'center',a:P(g('k_hh'),.25)})});
 const st=[['Cơ sở sản xuất,','nhập khẩu',g('k_cs')],['Nộp thuế','tiêu thụ đặc biệt',g('k_np')],['Tính vào','giá bán',g('k_gb')],['Người mua','trả giá đó',g('k_gb')+.9]];
 st.forEach(([l1,l2,ti],i)=>{const px=60+i*300;if(i)arrow(px-50,420,px-8,420,ti-.25,.2);
  box(px,330,250,180,ti,i==3?{lw:6}:{},a=>{txt(l1,125,80,{size:28,align:'center'});txt(l2,125,120,{size:26,col:i==1?RED:GREY,align:'center'})})});
 source('Nguồn: Luật 66/2025/QH15; diễn giải chung, Báo Nhân Dân',1)}
function sC(t){const t0=g('s4');title(null,'HIỆN NAY VÀ TỪ 01/01/2027',t0);
 vxCompare(t0+1.5,['ĐẾN HẾT 2026','Thuế tỷ lệ','75%','% giá tính thuế','bao rẻ → thuế ít'],['TỪ 01/01/2027','Vẫn 75%','+ thuế tuyệt đối','số tiền cố định/bao','= THUẾ HỖN HỢP'],g('k_moi'));
 underline(110,478,300,g('k_re'),.35);
 underline(760,422,380,g('k_td')+.3,.35);
 stamp('THUẾ HỖN HỢP',950,578,P(g('k_hop'),.35),{size:28,rot:-.03});
 source(SRC_L,1)}
function sB(t){const t0=g('s6');title(null,'LỘ TRÌNH THUẾ TUYỆT ĐỐI 2027–2031',t0,{sub:'Mức cộng thêm trên mỗi bao thuốc lá điếu'});
 vxBars(g('k_lt5'),[[g('k_b27')-.1,'Năm 2027',2000,'2.000 đồng/bao',true],[g('k_sau'),'2028–2030',0,'tăng dần mỗi năm'],[g('k_b31')-.1,'Từ 2031',10000,'10.000 đồng/bao',true]],12500);
 txt('Thêm vào thuế suất 75%, không thay thế',640,500,{size:26,col:GREY,align:'center',a:P(g('k_b31')+1.2,.25)});
 source(SRC_L,1)}
function sW(t){const t0=g('s8');
 box(110,130,1060,110,t0,{col:BLUE,lw:4},a=>{txt('HỎI',40,48,{size:24,col:BLUE,ls:4});txt('Ai bị ảnh hưởng? Giá thuốc lá có tăng không?',40,90,{size:32})});
 arrow(640,246,640,282,g('k_w1')-.2,.18);
 box(110,290,1060,280,g('k_w1'),{lw:6},a=>{txt('ĐÁP',40,52,{size:24,col:RED,ls:4});
  txt('Người nộp thuế: cơ sở sản xuất, nhập khẩu',40,104,{size:32});
  txt('Thuế tính vào giá →',40,156,{size:30,a:P(g('k_w15'),.25)});txt('người hút thuốc có thể trả nhiều hơn',40+tw('Thuế tính vào giá → ',30),156,{size:30,a:P(g('k_w2'),.25)});
  txt('Luật không quy định giá bán lẻ',40,208,{size:32,col:RED,a:P(g('k_w3'),.25)});
  txt('Giá cụ thể do doanh nghiệp và thị trường quyết định',40,250,{size:24,w:600,col:GREY,a:P(g('k_w4'),.25)})});
 source(SRC,1)}
function sR(t){const t0=g('s9');title(null,'VÌ SAO TĂNG THUẾ?',t0);
 photoCard('table',70,170,440,300,t0+.3,{rot:-.025});
 box(560,170,640,140,g('k_mt')-.1,{col:GREEN},a=>{txt('MỤC TIÊU',320,40,{size:20,col:GREEN,align:'center',ls:3});txt('Hạn chế sử dụng thuốc lá',320,84,{size:30,align:'center'});txt('giảm gánh nặng bệnh tật',320,120,{size:26,col:GREY,align:'center',a:P(g('k_bt'),.25)})});
 box(560,340,640,140,g('k_lau'),{lw:6},a=>{txt('LƯU Ý',320,40,{size:20,col:RED,align:'center',ls:3});txt('Nguy cơ thuốc lá lậu tăng',320,84,{size:30,col:RED,align:'center',a:P(g('k_lau2'),.25)});txt('khi giá thuốc lá hợp pháp tăng',320,120,{size:26,col:GREY,align:'center',a:P(g('k_lau3')-.6,.25)})});
 source('Nguồn: Báo Nhân Dân, VietnamPlus  ·  Ảnh minh họa',1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Người hút thuốc: tính trước chi phí','cho năm 2027 và những năm sau'],[g('k_e2'),'Cân nhắc bỏ thuốc: hỏi cơ sở y tế gần nhất','về tư vấn cai nghiện thuốc lá'],[g('k_e3'),'Không mua thuốc lá nhập lậu,','không rõ nguồn gốc'],[g('k_e4'),'Người bán lẻ: giữ hóa đơn, chứng từ','nguồn hàng khi nhập hàng']])}
function sF(t){vxDisclaimer(g('out'),'Luật Thuế TTĐB số 66/2025/QH15 · thông qua 14/6/2025 · hiệu lực 01/01/2026','Thuế tuyệt đối với thuốc lá áp dụng từ 01/01/2027',g('k_src'),SRC+'  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15  ·  thông qua 14/6/2025  ·  hiệu lực 01/01/2026',
 images:{stick:'img/stick.jpg',table:'img/table.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sT],[()=>g('s3')-.15,sH],[()=>g('s4')-.15,sC],[()=>g('s6')-.15,sB],[()=>g('s8')-.15,sW],[()=>g('s9')-.15,sR],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sF]]});
