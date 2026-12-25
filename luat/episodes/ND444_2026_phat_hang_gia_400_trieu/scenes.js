// Tập: Nghị định 444/2026/NĐ-CP xử phạt trong thương mại, hàng giả, hàng cấm, bảo vệ quyền lợi người tiêu dùng (ký 17/12/2026, hiệu lực 01/02/2027).
// Nghiêm túc, khoảng 2 phút 30 giây, không nhạc. Mở đầu bằng vxBars (khác tập gần nhất mở bằng vxBig / sơ đồ ô).
// Kiểu cảnh: vxBars, sơ đồ ô + mũi tên, badge, vxTimeline, photoCard, vxQA, vxTodo, vxDisclaimer.
const SRC='Nguồn: vanban.chinhphu.vn, Báo Điện tử Chính phủ (baochinhphu.vn), VietnamPlus, VTV';
const SRC_N='Nguồn: VietnamPlus, Báo Điện tử Chính phủ; LuatVietnam, Dân trí';
const SRC_G='Nguồn: Báo Điện tử Chính phủ, VietnamPlus, VTV; Báo Tin tức';
function sA(t){title(null,'PHẠT TỐI ĐA: HÀNG GIẢ, HÀNG CẤM',.1,{sub:'Mức tiền phạt cao nhất theo nghị định mới'});
 vxBars(.4,[[g('k_cn')-.1,'Cá nhân',200,'200 triệu đồng',true],[g('k_tc')-.1,'Tổ chức',400,'400 triệu đồng',true]],400);
 txt('Mức tối đa trong nghị định xử phạt mới',640,452,{size:32,align:'center',a:P(g('k_td'),.25)});
 stamp('ÁP DỤNG TỪ 01/02/2027',640,548,P(g('k_ad'),.35),{size:34,rot:-.03});
 source(SRC,P(1,.4))}
function sM(t){const t0=g('op2');
 box(340,96,600,92,t0+.05,{lw:6},a=>txt('NGHỊ ĐỊNH 444/2026/NĐ-CP',300,60,{size:34,align:'center'}));
 const lab=[['Văn bản','nào?'],['Hàng giả,','không rõ nguồn gốc'],['Ai bị','ảnh hưởng?'],['Bạn nên','làm gì?']],ts=[g('k_m1'),g('k_m2'),g('k_m3'),g('k_m4')],ic=['paper','coin','shop','shield'];
 for(let i=0;i<4;i++){const px=60+i*300,ti=ts[i]-.25,gr=i==3;arrow(640+(i-1.5)*120,192,px+130,258,ti,.2);
  box(px,264,260,270,ti+.18,gr?{col:GREEN}:{},a=>{icon(ic[i],80,22,100,ti+.3,.5,gr?{col:GREEN}:{});
   badge(i+1,130,150,ti+.25,20,gr?GREEN:RED);txt(lab[i][0],130,204,{size:25,align:'center'});txt(lab[i][1],130,240,{size:i==1?22:25,align:'center',col:gr?GREEN:INK})})}
 source(SRC,1)}
function sP(t){const t0=g('s1');title(null,'VĂN BẢN NÀO?',t0);
 box(140,160,1000,120,g('k_so')-.1,{lw:6},a=>{txt('NGHỊ ĐỊNH SỐ',500,42,{size:20,col:GREY,align:'center',ls:3});txt('444/2026/NĐ-CP',500,96,{size:50,col:BLUE,align:'center'})});
 stamp('MỚI',1060,440,P(g('k_so')+.5,.35),{size:26,rot:.1});
 box(140,300,480,96,g('k_cp'),{},a=>{txt('CƠ QUAN BAN HÀNH',240,36,{size:18,col:GREY,align:'center',ls:3});txt('Chính phủ',240,78,{size:32,align:'center'})});
 box(660,300,480,96,g('k_ky'),{},a=>{txt('NGÀY KÝ',240,36,{size:18,col:GREY,align:'center',ls:3});txt('17/12/2026',240,78,{size:32,col:RED,align:'center'})});
 const sc=[['Thương mại',g('k_pv')+.6],['Hàng giả, hàng cấm',g('k_pv2')],['Quyền lợi người tiêu dùng',g('k_pv3')]];
 txt('XỬ PHẠT VI PHẠM HÀNH CHÍNH TRONG:',640,442,{size:20,col:GREY,align:'center',ls:3,a:P(g('k_pv'),.25)});
 sc.forEach(([s,ti],i)=>box(80+i*380,462,360,80,ti,{lw:i==1?6:4},a=>txt(s,180,52,{size:i==2?24:28,align:'center',col:i==1?RED:INK})));
 source(SRC,1)}
function sT(t){const t0=g('s2');title(null,'KHI NÀO ÁP DỤNG?',t0);
 vxTimeline(t0+.2,[[t0+.3,'17/12/2026','Chính phủ|ký ban hành'],[g('k_hl')+1.2,'01/02/2027','Nghị định|có hiệu lực'],[g('k_r')+.4,'01/03/2027','Một số|điều khoản']]);
 txt('Một số điều khoản áp dụng muộn hơn 1 tháng',640,560,{size:26,w:600,col:GREY,align:'center',a:P(g('k_r')+1,.25)});
 source(SRC,1)}
function sH(t){const t0=g('s3');title(null,'XỬ PHẠT HÀNH CHÍNH LÀ GÌ?',t0);
 box(490,160,300,90,t0+.6,{lw:6},a=>txt('Hành vi vi phạm',150,58,{size:30,align:'center'}));
 arrow(560,256,330,318,g('k_ct')-.25,.25);arrow(720,256,950,318,g('k_ns')-.2,.25);
 box(90,324,480,210,g('k_ct'),{},a=>{txt('CHƯA ĐẾN MỨC TỘI PHẠM',240,44,{size:20,col:GREY,align:'center',ls:2});txt('Phạt hành chính',240,104,{size:36,col:RED,align:'center'});
  txt('phạt tiền + biện pháp đi kèm',240,154,{size:24,w:600,align:'center',a:P(g('k_ct')+.3,.25)})});
 box(710,324,480,210,g('k_ns'),{lw:6},a=>{txt('VI PHẠM NGHIÊM TRỌNG',240,44,{size:20,col:GREY,align:'center',ls:2});txt('Xử lý hình sự',240,104,{size:36,col:RED,align:'center',a:P(g('k_hs'),.25)});
  txt('không chỉ bị phạt tiền',240,154,{size:24,w:600,align:'center',a:P(g('k_hs')+.8,.25)})});
 source('Nguồn: quy định chung về xử phạt vi phạm hành chính; '+SRC.replace('Nguồn: ',''),1)}
function sC(t){const t0=g('s4');title(null,'HAI MỨC TRẦN PHẠT TIỀN',t0,{sub:'Mức tối đa, không phải mức áp dụng cho mọi hành vi'});
 const col=(px,ti,head,a1,a2,t1,t2,lw)=>box(px,200,500,330,ti,{lw},a=>{txt(head[0],250,50,{size:22,col:GREY,align:'center',ls:2});txt(head[1],250,82,{size:22,col:GREY,align:'center',ls:2});
  txt('Cá nhân',60,170,{size:28,a:P(t1,.2)});txt(a1,440,170,{size:40,col:RED,align:'right',a:P(t1,.2)});
  txt('Tổ chức',60,250,{size:28,a:P(t2,.2)});txt(a2,440,250,{size:40,col:RED,align:'right',a:P(t2,.2)})});
 col(80,g('k_tm'),['THƯƠNG MẠI','NÓI CHUNG'],'100 triệu','200 triệu',g('k_tm1'),g('k_tm2'),4);
 arrow(590,365,690,365,g('k_x2')-.25,.25);txt('×2',640,345,{size:34,col:RED,align:'center',a:P(g('k_x2'),.2)});
 col(700,g('s5'),['HÀNG GIẢ, HÀNG CẤM,','QUYỀN LỢI NGƯỜI TIÊU DÙNG'],'200 triệu','400 triệu',g('k_hg1'),g('k_hg2'),7);
 stamp('GẤP ĐÔI',950,578,P(g('k_x2')+.3,.35),{size:26,rot:-.04});
 source(SRC+'; Báo Tin tức',1)}
function sG(t){const t0=g('s6');title(null,'HÀNG GIẢ: PHẠT THEO GIÁ TRỊ HÀNG',t0);
 box(80,190,460,170,g('k_g1')-.2,{},a=>{txt('HÀNG GIẢ TRỊ GIÁ',230,48,{size:20,col:GREY,align:'center',ls:3});txt('dưới 10 triệu',230,118,{size:44,align:'center'})});
 arrow(550,275,660,275,g('k_g2')-.25,.25);
 box(670,190,530,170,g('k_g2'),{lw:6},a=>{txt('PHẠT TIỀN',265,48,{size:20,col:GREY,align:'center',ls:3});txt('10–20 triệu đồng',265,118,{size:48,col:RED,align:'center'})});
 txt('Mức với cá nhân, theo báo chí đưa tin về nghị định',935,392,{size:20,w:600,col:GREY,align:'center',a:P(g('k_g2')+.6,.25)});
 box(180,430,920,110,g('k_g3'),{},a=>{icon('bars',40,14,80,g('k_g3')+.2,.5);txt('Giá trị hàng càng lớn → mức phạt càng cao',520,66,{size:32,align:'center'})});
 source(SRC_G,1)}
function sN(t){const t0=g('s7');title(null,'HÀNG KHÔNG RÕ NGUỒN GỐC, XUẤT XỨ',t0,{sub:'Mức phạt tính theo giá trị hàng vi phạm'});
 vxBars(g('k_n0'),[[g('k_n1'),'Dưới 3 triệu',1,'cảnh cáo hoặc 0,5–1 triệu'],[g('k_n2'),'Từ 100 triệu',50,'40–50 triệu đồng',true]],62);
 txt('Giữa hai bậc này: mức phạt tăng dần theo giá trị hàng',560,446,{size:26,w:600,col:GREY,align:'center',a:P(g('k_n2b')+1,.25)});
 photoCard('boxes',1040,440,180,120,g('k_n0')+.2,{rot:.03});
 source(SRC_N,1)}
function sW(t){const t0=g('s8');title(null,'AI BỊ ẢNH HƯỞNG?',t0);
 photoCard('stall',70,180,420,330,t0+.3,{rot:-.025});
 txt('Không chỉ nhà máy, công ty',540,200,{size:26,w:600,col:GREY,a:P(g('k_w0'),.25)});
 const it=[['Hộ kinh doanh',g('k_w1')],['Người bán nhỏ',g('k_w2')],['Người bán hàng trên mạng',g('k_w3')]];
 it.forEach(([s,ti],i)=>box(540,222+i*88,660,74,ti,{},a=>{badge(i+1,40,37,ti+.1,20);txt(s,80,48,{size:30})}));
 txt('nếu bán hàng giả, hoặc bán hàng',870,520,{size:26,col:RED,align:'center',a:P(g('k_w4'),.25)});
 txt('không chứng minh được nguồn gốc',870,556,{size:26,col:RED,align:'center',a:P(g('k_w5'),.25)});
 source(SRC+'  ·  Ảnh minh họa',1)}
function sQ(t){const t0=g('s9');vxQA(t0,'Vi phạm trước ngày 01/02/2027 thì sao?',g('k_q2')-.2,'Áp dụng quy định xử phạt hiện hành.',null);
 {const s2='Mức chi tiết: đối chiếu toàn văn trên vanban.chinhphu.vn';txt(s2,150,520,{size:30,w:600,a:P(g('k_q3'),.25)});
  underline(150+tw('Mức chi tiết: đối chiếu toàn văn trên ',30,600),530,tw('vanban.chinhphu.vn',30,600),g('k_q3')+2.2,.4)}
 source(SRC,1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Người bán: giữ hóa đơn, chứng từ nhập hàng','để chứng minh nguồn gốc'],[g('k_e2'),'Không nhận hàng trôi nổi, giá rẻ bất thường,','không rõ nơi sản xuất'],[g('k_e3'),'Người mua: giữ hóa đơn, tin nhắn','và thông tin người bán'],[g('k_e4'),'Nghi mua phải hàng giả: báo quản lý thị trường','hoặc cơ quan bảo vệ quyền lợi người tiêu dùng']])}
function sF(t){vxDisclaimer(g('out'),'Nghị định 444/2026/NĐ-CP · ký 17/12/2026 · hiệu lực 01/02/2027','Một số điều khoản hiệu lực từ 01/3/2027',g('k_src'),SRC+'  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Nghị định 444/2026/NĐ-CP  ·  ký 17/12/2026  ·  hiệu lực 01/02/2027',
 images:{stall:'img/stall.jpg',boxes:'img/boxes.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sT],[()=>g('s3')-.15,sH],[()=>g('s4')-.15,sC],[()=>g('s6')-.15,sG],[()=>g('s7')-.15,sN],[()=>g('s8')-.15,sW],[()=>g('s9')-.15,sQ],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sF]]});
