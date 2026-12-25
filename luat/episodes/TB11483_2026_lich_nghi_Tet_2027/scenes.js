// Tập: Lịch nghỉ Tết Nguyên đán Đinh Mùi 2027 (Thông báo 11483/TB-BNV của Bộ Nội vụ, ban hành 09/10/2026; Bộ luật Lao động 2019).
// Nghiêm túc, khoảng 2 phút 32 giây, không nhạc. Mở đầu bằng vxQA (khác tập thuốc lá mở bằng vxBig).
// Kiểu cảnh: vxQA, badge, thẻ ảnh + con dấu, sơ đồ ô + mũi tên, lưới lịch 7 ngày, vxCompare, cột ô phương án, vxBig, vxTodo, vxDisclaimer.
const SRC='Nguồn: Bộ Nội vụ (moha.gov.vn), Báo Nhân Dân, VTV, QĐND, VOV';
const SRC_DN='Nguồn: Bộ Nội vụ, VietnamPlus, VOV (Thông báo 11483/TB-BNV)';
const SRC_BL='Nguồn: Bộ luật Lao động số 45/2019/QH14 (vbpl.vn)';
function sA(t){vxQA(.3,'Tết Đinh Mùi 2027 được nghỉ mấy ngày?',g('k_ans'),'Công chức, viên chức: 7 ngày liên tục','Thứ Năm 04/02 – hết thứ Tư 10/02/2027');
 stamp('DOANH NGHIỆP: TÍNH KHÁC',950,418,P(g('k_dn0'),.35),{size:22,rot:-.04});
 source(SRC,P(1,.4))}
function sM(t){const t0=g('op2');title(null,'VIDEO NÀY GIẢI THÍCH',t0);
 const it=[['Văn bản nào quy định',g('k_m1')],['7 ngày gồm những ngày nào',g('k_m2')],['Doanh nghiệp cho nghỉ ra sao',g('k_m3')],['Bạn nên làm gì',g('k_m4')]];
 it.forEach(([s,ti],i)=>{const gr=i==3;box(260,170+i*96,760,76,ti-.2,gr?{col:GREEN}:{},a=>{badge(i+1,44,38,ti-.1,22,gr?GREEN:RED);txt(s,90,50,{size:30,col:gr?GREEN:INK})})});
 source(SRC,1)}
function sP(t){const t0=g('s1');title(null,'VĂN BẢN NÀO?',t0);
 photoCard('dao',70,190,400,225,t0+.3,{rot:-.03});
 box(540,160,660,140,g('k_tb')-.1,{lw:6},a=>{txt('THÔNG BÁO CỦA BỘ NỘI VỤ',330,46,{size:22,col:GREY,align:'center',ls:3});txt('Số 11483/TB-BNV',330,108,{size:50,col:BLUE,align:'center'})});
 box(540,320,320,120,g('k_ngay'),{},a=>{txt('BAN HÀNH',160,40,{size:18,col:GREY,align:'center',ls:3});txt('09/10/2026',160,92,{size:38,col:RED,align:'center'})});
 box(880,320,320,120,g('k_ve'),{},a=>{txt('VỀ VIỆC NGHỈ',160,40,{size:18,col:GREY,align:'center',ls:3});txt('Tết Âm lịch',160,78,{size:28,align:'center'});txt('và Quốc khánh 2027',160,108,{size:22,col:GREY,align:'center'})});
 stamp('ĐÃ BAN HÀNH',870,520,P(g('k_ve')+1.2,.35),{size:34,rot:-.05});
 source(SRC+'  ·  Ảnh minh họa',1)}
function sN(t){const t0=g('s2');title(null,'NỀN TẢNG PHÁP LÝ',t0);
 box(60,190,360,240,g('k_bl')-.1,{lw:6},a=>{txt('BỘ LUẬT LAO ĐỘNG 2019',180,46,{size:20,col:GREY,align:'center',ls:2});txt('Điều 112',180,104,{size:40,col:BLUE,align:'center',a:P(g('k_112'),.25)});
  txt('Tết Âm lịch',180,156,{size:28,align:'center',a:P(g('k_5'),.25)});txt('5 ngày',180,204,{size:40,col:RED,align:'center',a:P(g('k_5'),.25)})});
 underline(130,410,220,g('k_5')+.8,.3);
 arrow(428,310,488,310,g('k_ttg')-.25,.2);
 box(500,230,300,160,g('k_ttg'),{},a=>{txt('Thủ tướng',150,70,{size:32,align:'center'});txt('quyết định',150,112,{size:28,col:GREY,align:'center'});txt('ngày nghỉ cụ thể',150,142,{size:20,col:GREY,align:'center'})});
 arrow(808,310,868,310,g('k_tbn')-.25,.2);
 box(880,230,340,160,g('k_tbn'),{},a=>{txt('Bộ Nội vụ',170,70,{size:32,align:'center'});txt('thông báo',170,112,{size:28,col:GREY,align:'center'});txt('TB 11483/TB-BNV',170,142,{size:20,col:BLUE,align:'center'})});
 txt('Hưởng nguyên lương',240,490,{size:28,col:GREEN,align:'center',a:P(g('k_5')+.6,.25)});
 source(SRC_BL+'; Bộ Nội vụ',1)}
function sS(t){const t0=g('s3');title(null,'LỊCH 7 NGÀY ÁP DỤNG CHO AI?',t0);
 const gr=[['Cán bộ, công chức, viên chức',g('k_ad')],['Người lao động ở cơ quan nhà nước',g('k_cq')],['Đơn vị sự nghiệp công lập',g('k_sn')],['Tổ chức chính trị, chính trị – xã hội',g('k_tc')]];
 gr.forEach(([s,ti],i)=>{box(70,160+i*92,640,74,ti-.1,{},a=>{badge(i+1,40,37,ti,20);txt(s,80,47,{size:26})})});
 box(760,170,450,340,g('k_gom')-.1,{lw:6},a=>{txt('GỒM',225,50,{size:22,col:GREY,align:'center',ls:3});txt('5 ngày Tết',225,110,{size:44,col:RED,align:'center'});
  txt('2 ngày trước Tết',225,190,{size:30,align:'center',a:P(g('k_23'),.25)});txt('+',225,236,{size:30,col:GREY,align:'center',a:P(g('k_3s')-.2,.25)});txt('3 ngày sau Tết',225,282,{size:30,align:'center',a:P(g('k_3s'),.25)})});
 source(SRC,1)}
function sL(t){const t0=g('s4');title(null,'LỊCH NGHỈ TẾT CÔNG CHỨC, VIÊN CHỨC',t0,{sub:'7 ngày liên tục: 04/02 – 10/02/2027'});
 const D=[['Thứ Năm','04/02','28 Chạp',0],['Thứ Sáu','05/02','29 Chạp',0],['Thứ Bảy','06/02','Mùng 1',1],['Chủ nhật','07/02','Mùng 2',1],['Thứ Hai','08/02','Mùng 3',0],['Thứ Ba','09/02','Mùng 4',2],['Thứ Tư','10/02','Mùng 5',2]];
 const cw=150,gp=12,x0=640-(7*cw+6*gp)/2;
 D.forEach(([wd,dd,al,k],i)=>{const ti=k==1?g('k_m1t')+i*.15-.3:k==2?g('k_bu')+(i-5)*.25:t0+.6+i*.2;const col=k==2?GREEN:RED;
  box(x0+i*(cw+gp),200,cw,230,ti,{col,lw:k==1?6:4},a=>{txt(wd,cw/2,40,{size:22,col:GREY,align:'center'});txt(dd,cw/2,100,{size:40,col:col,align:'center'});txt(al,cw/2,148,{size:24,align:'center'});
   txt(k==2?'NGHỈ BÙ':'TẾT',cw/2,200,{size:22,col:k==2?GREEN:RED,align:'center',ls:2})})});
 const sx=x0+2*(cw+gp);txt('trùng thứ Bảy, Chủ nhật',sx+cw+gp/2,472,{size:24,col:RED,align:'center',a:P(g('k_t7'),.25)});
 const bx=x0+5*(cw+gp);txt('2 ngày nghỉ bù',bx+cw+gp/2,470,{size:24,col:GREEN,align:'center',a:P(g('k_bu'),.25)});
 stamp('TỔNG CỘNG 7 NGÀY',640,550,P(g('k_tong'),.35),{size:30,rot:-.02});
 source(SRC+'  ·  Ngày âm lịch đối chiếu lịch vạn niên',1)}
function sC(t){const t0=g('s5');title(null,'ĐỀ XUẤT VÀ PHƯƠNG ÁN ĐÃ CHỐT',t0);
 vxCompare(g('k_pa'),['ĐỀ XUẤT','Phương án 7 ngày','Phương án 10 ngày','(hoán đổi 1 ngày','làm việc)'],['ĐÃ CHỐT','7 ngày liên tục','Không hoán đổi','04/02 – 10/02/2027'],g('k_chot'));
 const p=P(g('k_chot')+.6,.35);if(p>0){x.save();x.strokeStyle=RED;x.lineWidth=5;x.beginPath();x.moveTo(140,348);x.lineTo(140+240*ease(p),348);x.stroke();x.restore()}
 source(SRC+', VietnamPlus',1)}
function sD(t){const t0=g('s6');title(null,'DOANH NGHIỆP: CHỌN 1 TRONG 3 PHƯƠNG ÁN',t0,{size:40});
 const R=[[1,4,g('k_p1')],[2,3,g('k_p2')],[3,2,g('k_p3')]];const cx0=380,cw=140,gp=10;
 txt('■ cuối năm Bính Ngọ',cx0,166,{size:20,col:GREY,a:P(g('k_ba'),.25)});txt('■ đầu năm Đinh Mùi',cx0+290,166,{size:20,col:RED,a:P(g('k_ba'),.25)});
 R.forEach(([a1,a2,ti],r)=>{const y=186+r*86;txt('Phương án '+(r+1),cx0-30,y+44,{size:28,align:'right',a:P(ti-.1,.2)});
  for(let k=0;k<5;k++){const old=k<a1;box(cx0+k*(cw+gp),y,cw,64,ti+k*.1,{col:old?GREY:RED,lw:3,fill:old?'#e3dccd':'#f6d6d0'},a=>{txt(old?'cuối năm':'đầu năm',cw/2,41,{size:20,col:old?'#5a554d':RED,align:'center'})})}
  txt(a1+' + '+a2,cx0+5*(cw+gp)+10,y+44,{size:26,col:INK,a:P(ti+.6,.2)})});
 const t7=g('s7');
 box(130,456,1020,140,t7-.1,{col:GREEN},a=>{txt('Phương án nào cũng đủ 5 ngày Tết, hưởng nguyên lương',30,42,{size:26});
  txt('Ngày nghỉ hằng tuần trùng ngày nghỉ Tết → nghỉ bù ngày làm việc kế tiếp',30,84,{size:24,a:P(g('k_nb'),.25)});
  txt('Bộ Nội vụ khuyến khích nghỉ giống lịch công chức',30,124,{size:24,col:GREEN,a:P(g('k_kk'),.25)})});
 source(SRC_DN,1)}
function sB(t){const t0=g('s8');vxBig(t0+.2,'DOANH NGHIỆP PHẢI THÔNG BÁO TRƯỚC','30 ngày','');
 txt('ít nhất, trước khi thực hiện phương án nghỉ Tết',640,486,{size:30,w:600,align:'center',a:P(g('k_30'),.3)});
 box(240,512,800,88,g('k_ky'),{lw:4},a=>{txt('Kỳ nghỉ bắt đầu đầu tháng 2 → hạn thông báo:',400,38,{size:24,align:'center'});txt('khoảng đầu tháng 1/2027',400,72,{size:28,col:RED,align:'center',a:P(g('k_han'),.25)})});
 stamp('CHỈ CÒN ÍT NGÀY',1095,300,P(g('k_con'),.35),{size:22,rot:.06});
 icon('calendar',150,180,110,t0+.6,.6);
 source(SRC_DN+'  ·  Hạn cụ thể tùy phương án, tự tính',1)}
function sW(t){const t0=g('s9');title(null,'ĐI LÀM NGÀY TẾT THÌ SAO?',t0);
 photoCard('lantern',70,180,380,250,t0+.3,{rot:.03});
 box(520,160,690,330,g('k_bl9')-.1,{lw:6},a=>{txt('THEO BỘ LUẬT LAO ĐỘNG',345,46,{size:22,col:GREY,align:'center',ls:3});txt('Làm thêm giờ vào ngày lễ, Tết',345,100,{size:30,align:'center'});
  txt('≥ 300%',345,200,{size:86,col:RED,align:'center',a:P(g('k_300'),.25)});txt('tiền lương',345,244,{size:28,align:'center',a:P(g('k_300')+.3,.25)});
  txt('chưa kể tiền lương ngày lễ, Tết (người hưởng lương ngày)',345,296,{size:22,col:GREY,align:'center',a:P(g('k_ck'),.25)})});
 source(SRC_BL+'  ·  Ảnh minh họa',1)}
function sE(t){vxTodo(g('s10'),[[g('k_e1'),'Làm ở doanh nghiệp: hỏi phòng nhân sự','công ty chọn phương án nào'],[g('k_e2'),'Tự tính ngày nghỉ bù nếu ngày nghỉ','hằng tuần trùng ngày nghỉ Tết'],[g('k_e3'),'Đặt vé về quê sớm','theo đúng lịch nghỉ của mình'],[g('k_e4'),'Phải trực Tết: hỏi rõ tiền lương làm thêm','Vướng mắc: hỏi công đoàn, cơ quan lao động']])}
function sF(t){vxDisclaimer(g('out'),'Thông báo 11483/TB-BNV của Bộ Nội vụ · ban hành 09/10/2026','Nghỉ Tết công chức, viên chức: 04/02 – 10/02/2027 · Bộ luật Lao động 2019',g('k_src'),SRC+'  ·  Ảnh minh họa: Unsplash')}
defineEpisode({header:'Thông báo 11483/TB-BNV của Bộ Nội vụ  ·  ban hành 09/10/2026  ·  nghỉ Tết 04/02 – 10/02/2027',
 images:{dao:'img/dao.jpg',lantern:'img/lantern.jpg'},
 scenes:[[0,sA],[()=>g('op2')-.15,sM],[()=>g('s1')-.15,sP],[()=>g('s2')-.15,sN],[()=>g('s3')-.15,sS],[()=>g('s4')-.15,sL],[()=>g('s5')-.15,sC],[()=>g('s6')-.15,sD],[()=>g('s8')-.15,sB],[()=>g('s9')-.15,sW],[()=>g('s10')-.15,sE],[()=>g('out')-.15,sF]]});
