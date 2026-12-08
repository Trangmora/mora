# LuatTTDB_2027_thue_nuoc_ngot_co_duong – Thuế nước ngọt có đường 8% từ 1/1/2027, lên 10% năm 2028 (Luật Thuế tiêu thụ đặc biệt 66/2025/QH15)

**TRẠNG THÁI: chờ giọng.** Viết lời sáng 09/12/2026. ElevenLabs hết ký tự (đặt lại 25/12/2026) nên chưa thu giọng, chưa có keys.json, subs.json, scenes.js, video. Lời đọc 2.520 ký tự (14 đoạn), dự kiến khoảng 2 phút – 2 phút 15 giây ở TEMPO 1.15.

**Vì sao chọn (khung dự phòng "có hiệu lực 01/01/2027"):** trong khung 06–12/12/2026 không có văn bản đời thường đạt chuẩn (xem cuối file). Thuế với nước giải khát có đường bắt đầu áp dụng 01/01/2027, nhiều người quan tâm, chưa có tập. **Lưu ý:** bản thân luật thông qua 14/6/2025, hiệu lực 01/01/2026; chỉ thuế suất nước ngọt bắt đầu từ 01/01/2027. `luat/research/2026-11_30_chu_de.md` (dòng 699) từng xếp đề tài này vào nhóm "không phải văn bản mới năm 2026". Chủ kênh quyết có nhận đề tài không.

**Ngày nên lên:** sau 25/12/2026, trước hoặc đúng 01/01/2027. Suất 01/01/2027 đã có tập BLHS bỏ tử hình; đề xuất xếp 30–31/12/2026 hoặc ngày trống sớm nhất đầu tháng 1/2027 (`next-slot`, video thường, không `trend`). Lời không dùng "hôm nay", "vừa", "sắp" nên đúng cả trước lẫn sau 01/01/2027 (riêng câu "chuẩn bị kê khai từ năm 2027" ở s11 hợp nhất nếu lên trước hoặc đầu năm 2027).

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out).

## Cảnh dự kiến (7 kiểu; mở đầu bằng `vxBig`, KHÁC `vxCompare` của tập ND436 mới nhất)
- op1: `vxBig` 'THUẾ NƯỚC NGỌT CÓ ĐƯỜNG', '8%', 'từ 01/01/2027'; sau đó ba ô nhỏ "Rượu · Bia · Thuốc lá" + ô đỏ "Nước ngọt" nối vào.
- op2: tiêu đề + 4 dòng `badge` (Luật nào → Nước nào bị tính → Mức thuế → Bạn nên làm gì).
- s1: `vxTimeline` (14/06/2025 Quốc hội thông qua 448/454 → 01/01/2026 luật hiệu lực → 01/01/2027 thuế 8% → 01/01/2028 thuế 10%). Thẻ "Luật số 66/2025/QH15".
- s2: sơ đồ ô nối mũi tên: Cơ sở sản xuất / nhập khẩu → nộp thuế → (có thể) vào giá bán → Người mua.
- s3: `vxQA` "Nước nào bị tính thuế?" → "Đường > 5g / 100ml", dòng phụ "nước giải khát theo TCVN".
- s4: `vxCompare` (CHỊU THUẾ: nước giải khát > 5g đường/100ml | KHÔNG THUỘC DIỆN: sữa, thực phẩm lỏng dinh dưỡng, nước khoáng thiên nhiên, nước uống đóng chai).
- s5–s6: `vxBars` ([2026, 0, 'chưa áp dụng'], [2027, 8, '8%', mới], [2028, 10, '10%', mới]), tối đa 10.
- s7: `stamp` "ĐIỀU TIẾT TIÊU DÙNG – VÌ SỨC KHỎE".
- s8: hai ô: "Giá cơ sở sản xuất / nhập khẩu" (tô vàng, có dấu tích) vs "Giá bán lẻ" (gạch đỏ); dòng "Luật không quy định giá bán lẻ".
- s9: hai ô `icon()` (Doanh nghiệp: trực tiếp / Người tiêu dùng: gián tiếp).
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Tên, số hiệu | Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15 | TVPL [11], tóm tắt tìm kiếm; báo chính thức [1][2] gọi "Luật Thuế TTĐB (sửa đổi)" | Trung bình: số hiệu 66/2025/QH15 chưa thấy trực tiếp trên nguồn chính thức (nên kiểm vbpl.vn) |
| Ngày thông qua | 14/6/2025 | [1][2] | 2 chính thức |
| Số phiếu | 448/454 đại biểu có mặt tán thành (93,72% tổng số ĐBQH) | [1][2] (qua tóm tắt tìm kiếm) | 2 chính thức, chưa đọc nguyên bài |
| Luật có hiệu lực | 01/01/2026 | [1][2], [9][11] | 2 chính thức |
| Đối tượng: nước giải khát theo TCVN, đường > 5g/100ml | 5g/100ml | [1][2][3], [9][10][11] | 2+ chính thức |
| Năm 2026 chưa áp dụng | — | [1][2] | 2 chính thức |
| Thuế suất 8% từ 01/01/2027, 10% từ 01/01/2028 | 8% / 10% | [1][2][3], [9][10][11] | 2+ chính thức |
| Không thuộc diện: sữa và SP từ sữa, thực phẩm lỏng dinh dưỡng, nước khoáng thiên nhiên, nước uống đóng chai | — | [1] (qua tóm tắt), [11] | Trung bình: chưa đọc nguyên văn khoản loại trừ |
| Thuế do cơ sở SX/NK nộp, tính trên giá của cơ sở SX hoặc giá NK | — | Kiến thức nền về Luật Thuế TTĐB | YẾU: không có nguồn trong đợt tìm này |
| Mục tiêu: điều tiết tiêu dùng, vì sức khỏe | — | [4][5][6][7] | Bối cảnh, nhiều nguồn chính thức |

## Chỗ cần chủ kênh lưu ý
- **Đề tài không phải văn bản mới:** luật năm 2025, chỉ mốc thuế 01/01/2027 là mới. Trái với nguyên tắc "chỉ làm luật mới nhất" nếu hiểu chặt; research ngày 30/11 từng loại vì lý do này.
- **Chưa đọc toàn văn Luật 66/2025/QH15** (Điều 2, Điều 8 biểu thuế, khoản loại trừ). Trước khi thu giọng phải đối chiếu trên vbpl.vn: số hiệu, ngưỡng 5g/100ml, danh sách loại trừ (s4), mốc 8%/10%. Chưa kiểm được có văn bản năm 2026 nào sửa lộ trình này hay không (đợt tìm không thấy).
- **Nước trái cây tự nhiên, nước dừa:** một số bài nói không chịu thuế nhưng không rõ nguồn; lời cố ý không nhắc ("các trường hợp khác cần đối chiếu văn bản hướng dẫn").
- **s2, s8 (cơ chế nộp thuế, giá tính thuế)** là kiến thức nền về thuế TTĐB, không phải điều khoản mới; nên kiểm Điều 6 (giá tính thuế) của luật. Lời không đưa con số tăng giá cụ thể.
- **Không gộp rượu, bia:** cùng luật cũng tăng thuế rượu, bia lên 70% từ 2027 (rượu dưới 20 độ 40%) nhưng nguồn chính thức cho mức rượu chưa đủ; để thành tập riêng nếu chủ kênh muốn (một video một vấn đề).

## Ứng viên đã xem (06–12/12/2026), không chọn
- NĐ 437/2026/NĐ-CP (ký 08/12, quá cảnh hải quan ASEAN – tài khoản ACTS): hẹp, doanh nghiệp, 1 nguồn (baochinhphu.vn).
- CT 41/CT-TTg (07/12, cấp nước sạch nông thôn), QĐ 2385/QĐ-TTg (hội đồng thẩm định quy hoạch khoáng sản), QĐ quy hoạch KKT Ninh Cơ: không tạo nghĩa vụ, quyền lợi trực tiếp; nguồn chỉ vietnam.vn.
- NĐ 394/2026 (hiệu lực 08/12, tài chính DN xổ số), NĐ 396/2026 (12/12, phát thải khí nhà kính): đã loại trước (hẹp).
- Không thấy văn bản nào có hiệu lực 10–11/12/2026; chưa có thông cáo "Chỉ đạo, điều hành" ngày 08/12 khi tìm.
- QĐ dùng dữ liệu hộ nghèo, cận nghèo thay hồ sơ thủ tục (hiệu lực 15/12/2026): ngoài khung, chưa rõ số hiệu.
- QĐ 50/2026/QĐ-TTg tín dụng học sinh, sinh viên (hiệu lực 01/01/2027): đời thường, nhưng chỉ 1 nguồn tổng hợp, chưa có chi tiết (mức vay) – nên tìm tiếp cho ngày mai.
- NĐ 423/2026 (người học dân tộc rất ít người, 12/01/2027), NĐ 424/2026 (mức đóng quỹ TNLĐ-BNN, 01/02/2027): đã loại trước.
