# LuatDuoc2026_cam_livestream_ban_thuoc – Cấm kinh doanh thuốc qua livestream từ 01/3/2027 (Luật sửa đổi 6 luật về y tế)

**TRẠNG THÁI: chờ giọng.** Viết lời ngày 03/12/2026. ElevenLabs hết ký tự (đặt lại 25/12/2026) nên chưa thu giọng, chưa có keys.json, subs.json, scenes.js, video. Lời đọc 2.598 ký tự (14 đoạn), dự kiến khoảng 2 phút 15 – 2 phút 30 giây ở TEMPO 1.15.

**Ngày nên lên:** video thường, xếp `next-slot` khi có giọng (sau 25/12/2026), nên trước 01/3/2027 để người xem kịp biết. Lời mở đầu dùng "Từ ngày một tháng ba năm 2027 … sắp bị cấm"; nếu video lên sau 01/3/2027 thì phải sửa "sắp bị cấm" thành "đã bị cấm". Không cần `trend: true`. Không trùng tập đã có: ND248_2026 (định danh người livestream, khác văn bản, khác nội dung); TT28_2026 (BHYT).

**Lưu ý khung ngày:** luật thông qua 21/11, hiệu lực 01/3/2027 — ngoài khung 30/11–06/12. Chọn theo phương án dự phòng chủ kênh cho phép, vì trong khung chỉ có NĐ 393/2026 (lao động nước ngoài, đã loại), NĐ 391/2026 (phạt cá cược, trò chơi có thưởng, đối tượng là doanh nghiệp), NĐ 431/2026 (đài truyền thanh cơ sở, hiệu lực 15/01/2027), nghị định CSDL quốc gia an sinh xã hội (chưa rõ số hiệu).

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out).

## Cảnh dự kiến (7 kiểu; mở đầu bằng sơ đồ ô + `stamp`, KHÁC vxBig của TT28 và vxQA của ND395)
- op1: 3 ô nối mũi tên (Xem livestream → Nghe giới thiệu thuốc → Bấm đặt mua), rồi `stamp` "CẤM TỪ 01/3/2027" đóng lên ô cuối.
- op2: tiêu đề + 4 ô (Luật nào → Cấm gì → Mua online còn được? → Bạn nên làm gì).
- s1: `vxTimeline` (21/11/2026 Quốc hội thông qua → 01/3/2027 hiệu lực) + `vxBig` nhỏ "473/481" tán thành (xanh lá) — hoặc ghi trong mốc.
- s2: 6 ô tên luật, tô vàng ô "Luật Dược".
- s3: `photoCard` điện thoại livestream (không rõ mặt) hoặc `icon()` + chú thích "phát trực tiếp + chốt đơn".
- s4: danh sách `badge` 3 loại đã cấm bán lẻ qua mạng (thuốc kê đơn, kiểm soát đặc biệt, hạn chế bán lẻ).
- s5–s6: `vxCompare` (HIỆN NAY: TMĐT được, trừ 3 loại | TỪ 01/3/2027: cấm TMĐT không thuộc trường hợp được phép + cấm livestream, kể cả thuốc không kê đơn).
- s7: `vxQA` "Vì sao cấm livestream bán thuốc?" → "Thổi phồng công dụng, không kiểm soát đơn thuốc, chống chỉ định" (dòng phụ: ý kiến đại biểu Quốc hội).
- s8: `vxQA` "Sau 01/3/2027 mua thuốc online được không?" → "Được, nếu đúng trường hợp cho phép, kênh hợp pháp" (dòng phụ: còn chờ hướng dẫn).
- s9: sơ đồ ai chịu tác động + `stamp` "MỨC PHẠT: CHỜ NGHỊ ĐỊNH".
- s10–s11: `vxTodo` (4 ý). out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Tên văn bản: luật sửa đổi, bổ sung một số điều của 6 luật (Trẻ em, NKT, KBCB, Dược, NCT, BHYT) | 6 luật | VietnamPlus [1], Đại biểu Nhân dân [2], Nhân Dân [4], VOH [9] | 2+ nguồn chính thức |
| Quốc hội thông qua | sáng 21/11/2026 | VietnamPlus [1], Đại biểu Nhân dân [2], Báo Thanh Hóa [10] | 2+ nguồn chính thức |
| Số phiếu | 473/481 tán thành (98,33%) | Đại biểu Nhân dân [2], Báo Thanh Hóa [10] | 1 chính thức + 1 báo |
| Hiệu lực | 01/3/2027 (riêng khoản 12 Điều 4 từ 01/7/2027) | Đại biểu Nhân dân/VietnamPlus [1–2], VOH [9], 1thegioi [11] | 1 chính thức + 2 báo; bài [2] có đoạn lẫn "1/7/2027" của luật khác cùng bài → YẾU, cần đối chiếu |
| Cấm kinh doanh thuốc, nguyên liệu làm thuốc qua TMĐT không thuộc trường hợp được phép hoặc qua livestream | — | Đại biểu Nhân dân [2], Báo Thanh Hóa [10], VOH [9], Người Đưa Tin [12] | 1–2 chính thức + 2 báo |
| Hiện hành (Luật Dược sửa đổi 2024, hiệu lực 01/7/2025): cấm bán lẻ thuốc kê đơn, kiểm soát đặc biệt, hạn chế bán lẻ qua TMĐT | — | kết quả tìm kiếm tóm tắt từ nguồn trong nhóm [3]/[14] | YẾU: chưa rõ nguồn chính thức nào nêu; nên kiểm Luật 44/2024/QH15 |
| Lý do: thổi phồng công dụng, không kiểm soát đơn thuốc/chống chỉ định | ý kiến ĐB Nguyễn Vũ Trung | 1 nguồn | lời đọc nói "theo một đại biểu Quốc hội", không nêu tên |

## Chỗ cần chủ kênh lưu ý
- **Chưa đọc toàn văn** (WebFetch bị chặn; luật chưa có số hiệu công bố). Nên mở bản luật trên quochoi.vn / vbpl.vn khi có, kiểm điều cấm (khoản 19 Điều 6 Luật Dược theo dự thảo) và ngày hiệu lực trước khi thu giọng.
- **Ngày hiệu lực:** đa số nguồn ghi 01/3/2027 (riêng khoản 12 Điều 4 từ 01/7/2027, chưa rõ khoản này nói gì — có thể liên quan BHYT, không phải Luật Dược). Nếu điều cấm livestream thuộc phần hiệu lực 01/7/2027 thì phải sửa op1, s1, s8, tiêu đề.
- **s4 (hiện hành)** dựa vào Luật Dược sửa đổi 2024 — chỉ 1 nguồn tóm tắt. Có thể rút gọn thành "Luật hiện hành đã cấm bán lẻ thuốc kê đơn qua mạng" nếu không kiểm được.
- **s6 "dù thuốc không cần kê đơn, bán qua livestream cũng bị cấm"** là suy từ câu chữ "kinh doanh thuốc … thông qua hình thức livestream" (không phân biệt loại thuốc) và bài 1thegioi nói "cấm tuyệt đối". Cần kiểm toàn văn.
- **s8:** "trường hợp được phép" mua bán thuốc qua TMĐT chưa có nguồn nêu cụ thể → lời đọc nói "còn chờ văn bản hướng dẫn".
- **s9:** chưa có mức phạt; không đưa con số phạt nào lên hình.
- Dự thảo có ý "phương tiện không bảo đảm định danh người bán và truy xuất giao dịch cũng bị cấm" — chỉ thấy ở giai đoạn dự thảo, KHÔNG dùng.
- Cùng luật còn ý BHYT trả 100% ở cơ sở khám chữa bệnh ban đầu — để tập riêng (một video một vấn đề).
- s10–s11 là lời khuyên chung, không phải điều khoản bắt buộc với người mua.
