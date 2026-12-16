# ND351_2025_chuan_ngheo_2027 – Chuẩn hộ nghèo từ 01/01/2027: 2,2 triệu nông thôn, 2,8 triệu đô thị (Nghị định 351/2025/NĐ-CP)

**TRẠNG THÁI: chờ giọng.** Viết lời sáng 17/12/2026. ElevenLabs hết ký tự (đặt lại 25/12/2026) nên chưa thu giọng, chưa có keys.json, subs.json, scenes.js, video. Lời đọc 2.580 ký tự (14 đoạn), dự kiến khoảng 2 phút – 2 phút 15 giây ở TEMPO 1.15.

**Vì sao chọn:** tìm 17/12 không thấy văn bản ban hành/có hiệu lực 14–20/12/2026 tác động trực tiếp người dân (NĐ 440/2026 Luật HTX, NĐ 441/442/2026 đại học quốc gia, QĐ 2456/QĐ-TTg, NQ 49/2026/NQ-CP, CT 42/CT-TTg, TT 158, 165, 166/2026/TT-BTC, TT 181/2026/TT-BQP, NĐ 402/2026: nội bộ, gián tiếp hoặc đã loại). Chuyển sang mốc 01/01/2027: chuẩn nghèo đa chiều mới bắt đầu được dùng để xác định hộ nghèo, hộ cận nghèo – quyết định ai được hưởng chính sách giảm nghèo, an sinh. Chưa có tập, chưa có trong schedule.json, trend_log.

**Ngày nên lên:** 29/12/2026 – 05/01/2027, 09:00 (sát mốc 01/01/2027; sau khi có giọng 25/12). Lịch hiện kín tới 08/01/2027 và các tập chờ giọng khác cũng muốn khoảng này (QD50 01/01, TT64 26–31/12, LuatTTDB 26–27/12, TB11483 27/12–04/01), nên chủ kênh đổi chỗ một video thường, ví dụ 02/01 hoặc 05/01/2027. Đăng sau 01/01/2027 thì op1 vẫn đúng; s2 sửa "bắt đầu được dùng" thành "đã được dùng". Vẫn dùng được cả quý 1/2027.

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out). Không dùng "từ hôm nay". Không nêu tên người ký.

## Cảnh dự kiến (6 kiểu; mở đầu bằng `vxCompare`, KHÁC `vxBig` của TT94)
- op1: `vxCompare` (['CHUẨN CŨ (đến 31/12/2026)', 'Nông thôn: 1,5 triệu', 'Đô thị: 2 triệu'], ['TỪ 01/01/2027', 'Nông thôn: 2,2 triệu', 'Đô thị: 2,8 triệu']); dòng phụ "đồng/người/tháng".
- op2: tiêu đề + `badge` 4 dòng (Văn bản → Hộ nghèo, cận nghèo → Áp dụng khi nào → Bạn nên làm gì).
- s1–s2: `vxTimeline` 4 mốc ([30/12/2025, 'Ban hành|NĐ 351'], [15/02/2026, 'Có|hiệu lực'], [31/12/2026, 'Hết|chuẩn cũ'], [01/01/2027, 'Áp dụng|chuẩn mới']). `stamp` "ĐÃ BAN HÀNH".
- s3–s4: sơ đồ ô nối mũi tên: [THU NHẬP] + [THIẾU HỤT DỊCH VỤ] → [CHUẨN NGHÈO ĐA CHIỀU]; lưới 6 ô biểu tượng (việc làm, y tế, giáo dục, nhà ở, nước và vệ sinh, thông tin), nhãn "12 chỉ số".
- s5–s6: sơ đồ hai nhánh: [Thu nhập ≤ ngưỡng] → [Thiếu ≥ 3 chỉ số → HỘ NGHÈO] / [Thiếu < 3 chỉ số → HỘ CẬN NGHÈO].
- s7: `vxBars` 4 cột (Nông thôn cũ 1,5 / mới 2,2; Đô thị cũ 2,0 / mới 2,8), chữ xanh "+700.000đ", "+800.000đ".
- s8: `photoCard` hoặc ô "Hà Nội: 3 triệu / 3,5 triệu" với nhãn "Địa phương được quy định cao hơn".
- s9: `vxQA` ('Khi nào biết nhà mình có phải hộ nghèo?', t, 'Theo kết quả rà soát năm 2026', 'Căn cứ thực hiện chính sách từ 01/01/2027').
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.
Dòng nguồn mỗi cảnh: "Nguồn: vanban.chinhphu.vn, Báo Chính phủ, VietnamPlus, VTV, Bộ NN&MT".

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Số hiệu, tên văn bản | Nghị định 351/2025/NĐ-CP, chuẩn nghèo đa chiều quốc gia 2026–2030 | [1][2][5][7] | 2+ chính thức |
| Ngày ban hành | 30/12/2025 | [1][3] + tóm tắt tìm kiếm | Khá (qua tóm tắt; [3] là thông cáo 31/12/2025) |
| Hiệu lực | 15/02/2026 | [5][6][7] tóm tắt | 2+ chính thức |
| Chuẩn cũ dùng đến hết 31/12/2026; chuẩn mới áp dụng từ 01/01/2027 | — | [4][6][9][8] | 2+ chính thức |
| Hộ nghèo nông thôn ≤ 2,2 triệu + thiếu ≥ 3 chỉ số; đô thị ≤ 2,8 triệu | — | [2][5][6][7] | 2+ chính thức |
| Hộ cận nghèo: cùng ngưỡng, thiếu < 3 chỉ số | — | [5][6][7] tóm tắt | 2+ chính thức |
| 6 dịch vụ, 12 chỉ số; ví dụ BHYT, chất lượng nhà ở, nguồn nước | — | [5][7][6] | 2+ chính thức |
| Chuẩn cũ 1,5 triệu / 2 triệu; tăng 700.000 / 800.000đ | NĐ 07/2021/NĐ-CP | [18] kiến thức nền + [15] | TRUNG BÌNH: chưa thấy trang chính thức nêu thẳng trong đợt tìm; quy định hiện hành dẫn được NĐ 07/2021 |
| Số hộ nghèo, cận nghèo có thể tăng | dự báo | [15][16]; [10] qua tiêu đề | YẾU: lời đã nói "theo báo chí" |
| Địa phương được quy định cao hơn (khoản 1 Điều 3) | — | [11][12] + tóm tắt | Khá |
| Hà Nội: hộ nghèo ≤ 3 triệu nông thôn, ≤ 3,5 triệu đô thị | QĐ 149/2026/QĐ-UBND | [11] | 1 chính thức (VTV) – lời đã nói "theo quy định của Hà Nội"; nên đối chiếu hanoi.gov.vn |
| Rà soát theo chuẩn mới từ 01/9/2026, cùng đợt rà soát năm 2026; là căn cứ chính sách từ 01/01/2027 | — | [9] + tóm tắt Bộ NN&MT | Trung bình–khá |
| Cách tính thu nhập bình quân (tổng năm / số người / 12) | — | cách tính chung | YẾU: chưa đối chiếu Thông tư hướng dẫn (TT 25/2026/TT-BNNMT?); lời đã nói "ước tính" |

## Chỗ cần chủ kênh lưu ý
- **Chưa đọc toàn văn** NĐ 351/2025 (WebFetch bị chặn); số liệu qua tóm tắt tìm kiếm của trang chính thức. Nên mở [1] đối chiếu Điều 3, phụ lục 12 chỉ số và điều khoản chuyển tiếp.
- **Văn bản không mới** (ban hành 30/12/2025); giá trị là mốc áp dụng 01/01/2027. Báo chí gọi lẫn "giai đoạn 2026–2030" và "2027–2030"; lời dùng đúng tên văn bản (2026–2030) và nói rõ áp dụng từ 2027.
- s7 mức cũ 1,5/2 triệu là quy định NĐ 07/2021, chưa có nguồn chính thức trong đợt tìm; nếu muốn chặt hơn thì bỏ câu "Mức cũ…" ở op1 và câu đầu s7 (op1 mở bằng `vxCompare` sẽ đổi thành `vxQA`).
- s8 Hà Nội chỉ một nguồn chính thức; có thể bỏ ví dụ, chỉ giữ câu "địa phương được quy định cao hơn".
- Không nêu mức hỗ trợ cụ thể (BHYT, vay vốn, học phí) vì đợt tìm không có nguồn chính thức cho mức 2027; không nêu chuẩn hộ có mức sống trung bình (vẫn theo NĐ 07/2021 đến khi có quy định khác, chưa rõ).
- s10 công thức là ước tính phổ thông, không phải phương pháp chính thức của phiếu rà soát.

## Ứng viên đã xem (17/12/2026), không chọn
- Văn bản 14–20/12/2026: NĐ 440/2026 (Luật HTX), NĐ 441/442/2026 (đại học quốc gia, số hiệu mâu thuẫn, hiệu lực 30/01/2027), QĐ 2456/QĐ-TTg (Hội đồng điều phối vùng Thủ đô), NQ 49/2026/NQ-CP (hàng hóa nhà đầu tư tại Lào), CT 42/CT-TTg (an toàn giao thông, xe hết niên hạn: chỉ thị nội bộ, không mức phạt mới), TT 158/2026 và 166/2026/TT-BTC (bãi bỏ văn bản), TT 165/2026/TT-BTC (đã loại), TT 181/2026/TT-BQP (nội bộ), NĐ 402/2026 (đã loại): gián tiếp hoặc nội bộ.
- TT 87/2026/TT-BTC (người phụ thuộc thu nhập ≤ 3 triệu): hiệu lực 01/7/2026, đợt này chỉ nguồn không chính thức (luatvietnam, thuvienphapluat, trang tư vấn); để mùa quyết toán thuế nếu tìm được nguồn chính thức.
