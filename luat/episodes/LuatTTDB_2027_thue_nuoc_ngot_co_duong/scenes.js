// Tập: Thuế tiêu thụ đặc biệt với nước giải khát có đường 8% từ 01/01/2027, 10% từ 01/01/2028 (Luật Thuế TTĐB số 66/2025/QH15, thông qua 14/6/2025, hiệu lực 01/01/2026).
// Nghiêm túc, khoảng 2 phút 30 giây, không nhạc. Bố cục KHÁC tập thuốc lá cùng luật: mở đầu vxBig + dải nhóm hàng chịu thuế,
// mục lục dạng lưới 3+2, vxTimeline 4 mốc kèm ô số hiệu, sơ đồ trục tỏa (hub), vxQA, biểu đồ cột đứng bậc thang, ảnh dải ngang + con dấu,
// hai ô đối chiếu nơi nộp thuế, vòng tròn ảnh hưởng, vxTodo, vxDisclaimer.
const SRC='Nguồn: Quốc hội (Luật 66/2025/QH15), Báo Nhân Dân, Báo Chính phủ, xaydungchinhsach.chinhphu.vn';
const SRC_T='Nguồn: Báo Nhân Dân, Báo Chính phủ, VTV (Luật 66/2025/QH15)';
// Mở đầu: con số 8%, rồi dải bốn nhóm hàng, ô nước ngọt màu đỏ.
function sA(t){vxBig(.3,'THUẾ TIÊU THỤ ĐẶC BIỆT · NƯỚC GIẢI KHÁT CÓ ĐƯỜNG','8%','');
 stamp('CÒN 2 NGÀY',1080,150,P(1.2,.35),{size:30,rot:.06});
 txt('từ 01/01/2027',640,478,{size:34,col:BLUE,align:'center',a:P(g('k_tu'),.3)});
 const it=[['Nước ngọt',g('k_lan')+.2],['Rượu',g('k_ruou')],['Bia',g('k_bia')],['Thuốc lá',g('k_tl')]];
 it.forEach(([s,ti],i)=>{const nw=i==0;if(i==1)txt('cùng nhóm với',410,500,{size:18,col:GREY,align:'center',a:P(ti-.3,.2)});box(170+i*240,512,220,72,ti,nw?{lw:6,fill:'#fde3df'}:{col:GREY,lw:3},a=>{txt(s,110,47,{size:30,col:nw?RED:'#5a554d',align:'center'})})});
 source(SRC_T,P(1,.4))}
// Mục lục: lưới 3 + 2 ô nối mũi tên.
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Luật nào','quy định',g('k_m1')],['Nước nào','bị tính thuế',g('k_m2')],['Mức thuế','tăng ra sao',g('k_m3')],['Ai bị','ảnh hưởng',g('k_m4')],['Bạn nên','làm gì',g('k_m5')]];
 it.forEach(([l1,l2,ti],i)=>{const r=i<3?0:1,c=r?i-3:i,px=r?280+c*400:90+c*400,py=r?380:175,gr=i==4;
  if(i&&i!=3)arrow(px-62,py+70,px-12,py+70,ti-.2,.18);if(i==3)arrow(1000,320,760,372,ti-.25,.22);
  box(px,py,320,140,ti,gr?{col:GREEN}:{},a=>{badge(i+1,38,38,ti+.05,22,gr?GREEN:RED);txt(l1,160,68,{size:32,align:'center',col:gr?GREEN:INK});txt(l2,160,108,{size:28,align:'center',col:gr?GREEN:GREY})})});
 source(SRC,1)}
// Dòng thời gian 4 mốc riêng của tập (ô hẹp hơn vxTimeline để không chồng nhau).
function tl4(t0,items){const x0=90,x1=1190,y=330;sketch([seg(x0,y,x1,y,9)],t0,.7,{lw:6});
 items.forEach(([t,d,s,s2,t2],i)=>{const cx=220+i*280;const pa=P(t,.3);if(pa<=0)return;x.save();x.globalAlpha*=pa;x.fillStyle=RED;x.beginPath();x.arc(cx,y,14,0,6.2832);x.fill();x.restore();
  txt(d,cx,y-34,{size:32,col:i>=2?RED:INK,align:'center',a:pa});box(cx-120,y+40,240,150,t+.1,{lw:i>=2?5:3},a=>{s.split('|').forEach((w,k)=>txt(w,120,46+k*32,{size:25,align:'center'}));if(s2)txt(s2,120,s.includes('|')?120:94,{size:i>=2?34:21,col:i>=2?RED:GREEN,align:'center',a:P(t2,.25)})})})}
// Văn bản: ô số hiệu + dòng thời gian 4 mốc.
function sP(t){const t0=g('s1');
 box(190,78,900,120,g('k_so')-.1,{lw:6},a=>{txt('LUẬT THUẾ TIÊU THỤ ĐẶC BIỆT',450,44,{size:22,col:GREY,align:'center',ls:3});txt('Số 66/2025/QH15',450,98,{size:50,col:BLUE,align:'center'})});
 tl4(g('k_qh')-.3,[[g('k_qh'),'14/6/2025','Quốc hội|thông qua','448/454 tán thành',g('k_pt')],[g('k_hl'),'01/01/2026','Luật có|hiệu lực','',0],[g('k_nr'),'01/01/2027','Nước ngọt','thuế 8%',g('k_nr')+.4],[g('k_lt'),'01/01/2028','Nước ngọt','thuế 10%',g('k_lt')+.4]]);
 source(SRC,1)}
// Khái niệm: sơ đồ trục tỏa từ ô giữa.
function sH(t){const t0=g('s2');title(null,'THUẾ TIÊU THỤ ĐẶC BIỆT LÀ GÌ?',t0,{sub:'Kiến thức chung'});
 box(490,300,300,110,t0+.3,{lw:7},a=>{txt('THUẾ TTĐB',150,68,{size:38,col:RED,align:'center'})});
 const sat=[[110,190,'Đánh vào hàng hóa','cần hạn chế tiêu dùng',g('k_h1'),[490,330,440,290]],[110,450,'Người nộp: cơ sở','sản xuất, nhập khẩu',g('k_h2'),[490,390,440,450]],[870,320,'Có thể được tính','vào giá bán',g('k_h3'),[790,355,862,375]]];
 sat.forEach(([px,py,l1,l2,ti,ar])=>{arrow(ar[0],ar[1],ar[2],ar[3],ti-.25,.2);box(px,py,330,120,ti,{},a=>{txt(l1,165,52,{size:27,align:'center'});txt(l2,165,90,{size:27,col:GREY,align:'center'})})});
 icon('coin',1020,470,90,g('k_h3')+.4,.5);
 source('Nguồn: diễn giải chung về thuế tiêu thụ đặc biệt; Báo Nhân Dân',1)}
// Hỏi – đáp: nước nào bị tính thuế.
function sQ(t){vxQA(g('k_q'),'Nước nào bị tính thuế?',g('k_a'),'Nước giải khát theo Tiêu chuẩn Việt Nam','có hàm lượng đường trên 5 g / 100 ml');
 underline(150,528,tw('có hàm lượng đường trên 5 g / 100 ml',30,600),g('k_a2'),.4);
 stamp('NGƯỠNG: 5 g / 100 ml',960,238,P(g('k_a2')+.3,.35),{size:26,rot:-.04});
 source(SRC,1)}
// Loại trừ: hai ô.
function sX(t){const t0=g('s4');title(null,'NƯỚC NÀO KHÔNG THUỘC DIỆN?',t0);
 box(90,180,520,300,g('k_x1'),{col:GREEN,lw:5},a=>{txt('KHÔNG THUỘC DIỆN',260,56,{size:24,col:GREEN,align:'center',ls:3});txt('Một số loại như:',260,130,{size:30,align:'center'});txt('sữa, sản phẩm dinh dưỡng',260,180,{size:32,col:GREEN,align:'center'});txt('(theo luật)',260,230,{size:24,col:GREY,align:'center'})});
 box(670,180,520,300,g('k_x2'),{},a=>{txt('SẢN PHẨM CỤ THỂ',260,56,{size:24,col:RED,align:'center',ls:3});txt('Đối chiếu',260,130,{size:32,align:'center'});txt('văn bản hướng dẫn',260,176,{size:32,align:'center'})});
 icon('paper',885,375,90,g('k_x2')+.4,.5);
 source(SRC,1)}
// Lộ trình: cột đứng bậc thang 2026 → 2027 → 2028.
function sB(t){const t0=g('s5');title(null,'LỘ TRÌNH THUẾ SUẤT',t0,{sub:'Nước giải khát có đường > 5 g / 100 ml'});
 const base=530,unit=30;sketch([seg(200,base,1080,base,7)],t0+.2,.4,{lw:4,col:'#8a8276'});
 const cols=[['2026',0,'chưa áp dụng',g('k_b26')],['Từ 01/01/2027',8,'8%',g('k_b27')],['Từ 01/01/2028',10,'10%',g('k_b28')]];
 cols.forEach(([lab,v,s,ti],i)=>{const cx=340+i*300,h=v*unit*ease(P(ti,.7)),nw=v>0;const pa=P(ti,.2);if(pa<=0)return;
  x.save();x.shadowColor='rgba(40,25,10,.2)';x.shadowBlur=8;x.fillStyle=nw?RED:'#bdb4a6';x.fillRect(cx-70,base-h-(nw?0:6),140,h+(nw?0:6));x.restore();
  txt(lab,cx,base+36,{size:26,align:'center',a:pa});txt(s,cx,base-h-18,{size:nw?44:26,col:nw?RED:GREY,align:'center',a:P(ti+.5,.2)})});
 box(150,190,380,90,g('k_c26'),{col:GREY,lw:3},a=>{txt('Năm 2026: luật nêu rõ',190,40,{size:24,align:'center'});txt('CHƯA ÁP DỤNG',190,74,{size:24,col:GREY,align:'center',ls:2})});
 arrow(390,480,560,300,g('k_bsum')+.5,.3);arrow(720,240,860,200,g('k_bsum')+1.6,.3);
 source(SRC_T,1)}
// Vì sao: ảnh dải ngang + con dấu.
function sR(t){const t0=g('s7');title(null,'VÌ SAO ĐÁNH THUẾ NƯỚC NGỌT?',t0);
 photoCard('cola',90,160,1100,230,t0+.3,{rot:-.008});
 stamp('ĐIỀU TIẾT TIÊU DÙNG',420,470,P(g('k_v2'),.35),{size:36,rot:-.04});
 box(720,430,460,110,g('k_v3'),{col:GREEN},a=>{txt('Bảo vệ sức khỏe',230,50,{size:32,col:GREEN,align:'center'});txt('trước đồ uống nhiều đường',230,88,{size:24,col:GREY,align:'center'})});
 txt('Mục tiêu nêu khi Quốc hội thảo luận',640,580,{size:22,col:GREY,align:'center',a:P(g('k_v1'),.25)});
 source('Nguồn: Báo Nhân Dân, Đại biểu Nhân dân, VTV  ·  Ảnh minh họa',1)}
// Nộp thuế ở đâu: hai ô đối chiếu.
function sN(t){const t0=g('s8');title(null,'THUẾ NỘP Ở KHÂU NÀO?',t0);
 box(90,170,500,250,g('k_p1'),{lw:6},a=>{txt('KHÂU SẢN XUẤT,',250,70,{size:32,align:'center'});txt('NHẬP KHẨU',250,114,{size:32,align:'center'});txt('nộp thuế ở đây',250,170,{size:26,col:GREEN,align:'center'})});
 check(310,370,40,g('k_p1')+.6);
 box(690,170,500,250,g('k_p2'),{col:GREY,lw:3},a=>{txt('QUẦY BÁN LẺ',250,70,{size:32,col:'#5a554d',align:'center'});txt('không phải nơi nộp thuế',250,214,{size:26,col:GREY,align:'center'})});
 icon('shop',900,248,80,g('k_p2')+.2,.45);
 sketch([seg(720,200,1160,390,11),seg(1160,200,720,390,12)],g('k_p2')+.8,.35,{col:RED,lw:7});
 txt('Mỗi chai tăng bao nhiêu: tùy doanh nghiệp và thị trường',640,470,{size:28,align:'center',a:P(g('k_p3'),.25)});
 stamp('LUẬT KHÔNG QUY ĐỊNH GIÁ BÁN LẺ',640,550,P(g('k_p4'),.35),{size:30,rot:-.02});
 source('Nguồn: diễn giải chung; Báo Nhân Dân, Báo Chính phủ',1)}
// Ai bị ảnh hưởng: hai vòng tròn đồng tâm.
function sW(t){const t0=g('s9');title(null,'AI BỊ ẢNH HƯỞNG?',t0);
 const cx=420,cy=380;
 sketch([circ(cx,cy,215,-1.6,4.9,5)],g('k_r2')-.3,.6,{col:GREY,lw:4});
 const pi=P(g('k_r1')-.2,.3);if(pi>0){x.save();x.globalAlpha*=pi;x.fillStyle='#fde3df';x.beginPath();x.arc(cx,cy,110,0,6.2832);x.fill();x.restore()}
 sketch([circ(cx,cy,110,-1.6,4.9,6)],g('k_r1')-.2,.5,{col:RED,lw:6});
 txt('DOANH',cx,cy-6,{size:30,col:RED,align:'center',a:pi});txt('NGHIỆP',cx,cy+30,{size:30,col:RED,align:'center',a:pi});
 txt('NGƯỜI TIÊU DÙNG',cx,cy-140,{size:24,col:'#5a554d',align:'center',a:P(g('k_r2'),.3)});
 box(740,190,460,150,g('k_r1'),{lw:5},a=>{txt('TRỰC TIẾP',230,44,{size:22,col:RED,align:'center',ls:3});txt('Doanh nghiệp sản xuất,',230,90,{size:28,align:'center'});txt('nhập khẩu nước có đường',230,126,{size:26,col:GREY,align:'center'})});
 box(740,370,460,150,g('k_r2'),{col:GREY},a=>{txt('GIÁN TIẾP',230,44,{size:22,col:GREY,align:'center',ls:3});txt('Người tiêu dùng,',230,90,{size:28,align:'center'});txt('nếu thuế được tính vào giá',230,126,{size:26,col:GREY,align:'center'})});
 source(SRC,1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Đọc nhãn dinh dưỡng: xem hàm lượng','đường trên 100 ml'],[g('k_e2'),'Uống nước ngọt thường xuyên: cân nhắc','nước lọc hoặc loại ít đường'],[g('k_e3'),'Kinh doanh đồ uống: kiểm tra mức 5 g đường,','chuẩn bị kê khai từ 01/01/2027'],[g('k_e4'),'Theo dõi văn bản hướng dẫn chính thức','của Bộ Tài chính']])}
function sF(t){vxDisclaimer(g('out'),'Luật Thuế TTĐB số 66/2025/QH15 · thông qua 14/6/2025 · hiệu lực 01/01/2026','Nước giải khát có đường: 8% từ 01/01/2027, 10% từ 01/01/2028',g('k_src'),SRC+'  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15  ·  thông qua 14/6/2025  ·  hiệu lực 01/01/2026',
 images:{cola:'img/cola.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sH],[()=>g('s3')-.15,sQ],[()=>g('s4')-.15,sX],[()=>g('s5')-.15,sB],[()=>g('s7')-.15,sR],[()=>g('s8')-.15,sN],[()=>g('s9')-.15,sW],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sF]]});
