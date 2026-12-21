# BHXHTN2027_muc_dong_toi_thieu_484000 – Mức đóng BHXH tự nguyện thấp nhất 484.000 đồng từ 01/01/2027

**TRẠNG THÁI: chờ giọng.** Viết lời sáng 22/12/2026. ElevenLabs hết ký tự (đặt lại 25/12/2026) nên chưa thu giọng, chưa có keys.json, subs.json, scenes.js, video. Lời đọc 2.597 ký tự (14 đoạn), dự kiến khoảng 2 phút – 2 phút 10 giây ở TEMPO 1.15.

**Vì sao chọn:** khung 19–25/12/2026 không có văn bản mới đạt chuẩn (21/12 chỉ có CĐ 81/CĐ-TTg tai nạn Đắk Lắk, QĐ 2491/QĐ-TTg kế hoạch thi hành Luật Đấu giá tài sản, nhân sự; 25/12 chỉ NQ 46/2026/NQ-CP chia cổ tức một tổng công ty). Chuyển sang mốc 01/01/2027: mức đóng BHXH tự nguyện thấp nhất tăng vì chuẩn nghèo nông thôn mới. Tác động trực tiếp tới tiền đóng của người lao động tự do, nông dân. Chưa có tập (đã grep "tự nguyện", "BHXH tự nguyện" trong episodes/, schedule.json, trend_log, research). Tập ND351 nói chuẩn nghèo, không nói BHXH.

**Ngày nên lên:** 30/12/2026 – 03/01/2027, 09:00 (sát mốc 01/01/2027); cách tập ND351 (chuẩn nghèo, dự kiến 29/12–05/01) ít nhất 2 ngày vì cùng con số 2,2 triệu. Muộn nhất cuối tháng 1/2027 (người đóng theo quý, nửa năm). Lời nói "từ ngày một tháng một năm 2027", "đến hết năm 2026" nên đăng sau 1/1 vẫn đúng; sau 1/1 có thể đổi op1 thành "đã áp dụng". Nếu có văn bản sửa mức hỗ trợ (NĐ 159/2025) trước ngày đăng thì sửa s6–s7.

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out). Không nêu mức trần (20 lần mức tham chiếu, 50,6 triệu – chỉ nguồn không chính thức), không nêu số tiền hỗ trợ thêm của từng địa phương, không nêu trợ cấp thai sản (chưa có nguồn đợt này).

## Cảnh dự kiến (6 kiểu; mở đầu bằng `vxBig`, KHÁC `vxCompare` của QD2461)
- op1: `vxBig(t0, 'MỨC ĐÓNG THẤP NHẤT TỪ 1/1/2027', '484.000đ', 'mỗi tháng · trước đây 330.000đ')` (số đỏ, gạch số cũ).
- op2: tiêu đề + `badge` 4 dòng (Vì sao tăng → Cách tính → Nhà nước hỗ trợ → Bạn nên làm gì).
- s1: sơ đồ ô nối mũi tên: [Luật BHXH 2024 · hiệu lực 01/7/2025] + [NĐ 351/2025 · chuẩn nghèo] → [Mức đóng 2027].
- s2: `photoCard` nông dân / người bán hàng + `box` "KHÔNG THUỘC DIỆN BẮT BUỘC".
- s3: sơ đồ công thức: [Thu nhập tự chọn ≥ chuẩn nghèo nông thôn] → [× 22%] → [Mức đóng tháng].
- s4–s5: `vxBars` 2 cột: ['Đến hết 2026', 330000, '330.000đ'], ['Từ 1/1/2027', 484000, '484.000đ', mới]; nhãn phụ 1,5 triệu → 2,2 triệu; `stamp` "+154.000đ".
- s6: `vxBars` hoặc `badge` 4 dòng hỗ trợ 50/40/30/20% + dòng "tối đa 10 năm".
- s7: `vxQA(t0, 'Tôi phải tự đóng ít nhất bao nhiêu?', t, 'Hộ nghèo ~242.000đ · Cận nghèo ~290.400đ', 'Người khác ~387.200đ · tạm tính, chưa gồm hỗ trợ địa phương')`.
- s8: `vxCompare` KHÔNG dùng (để mở đầu khác); dùng 2 `box` cạnh nhau: [Đang chọn < 2,2 triệu → phải nâng lên] / [Đang chọn ≥ 2,2 triệu → tiền đóng không đổi, hỗ trợ tăng].
- s9: thẻ "LƯU Ý" (đóng trước cho 2027 → hỏi cơ quan BHXH).
- s10–s11: `vxTodo` 4 ý (s11 có biểu tượng cảnh báo lừa đảo). out: `vxDisclaimer`.
Dòng nguồn mỗi cảnh: "Nguồn: Nhân Dân, BHXH Việt Nam, Chinhphu.vn".

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Mức đóng = 22% thu nhập tự chọn | Luật BHXH 2024 | [2][3][6] | Khá (2+ chính thức) |
| Thu nhập thấp nhất = chuẩn hộ nghèo nông thôn | Luật BHXH 2024 | [2][3][6] | Khá |
| Luật BHXH 2024 hiệu lực 01/7/2025 | — | [3][4] + kiến thức nền | Khá |
| Chuẩn nghèo nông thôn 1,5 triệu → 2,2 triệu từ 01/01/2027 | NĐ 351/2025 | [1][2][9] | Khá |
| Mức đóng thấp nhất 330.000 → 484.000đ, tăng 154.000đ | — | [1][2] (+[10][11][13]) | Khá (2 chính thức) |
| Hỗ trợ 50/40/30/20%, tối đa 10 năm | NĐ 159/2025/NĐ-CP | [3][4][5]; mức 2027 cho cận nghèo, DTTS ở [1] | Khá |
| Hỗ trợ tính trên mức đóng theo chuẩn nghèo nông thôn | — | [3][4] | Khá |
| Tự đóng: hộ nghèo 242.000đ, cận nghèo 290.400đ, người khác 387.200đ | — | tự tính từ 484.000đ và tỉ lệ; 193.600/145.200đ có ở [1] | Trung bình (tự tính; lời nói "khoảng", hộ cận nghèo đọc tròn "khoảng 290 nghìn") |
| Địa phương hỗ trợ thêm (TP.HCM, Hà Nội…) | — | [7][8] | Khá (số liệu theo chuẩn cũ, lời không nêu số) |
| Người chọn mức cao hơn: tiền đóng không đổi, hỗ trợ tăng | — | suy ra từ công thức [3][4] | Trung bình (suy luận) |
| Lương hưu tính trên thu nhập đã đóng (s9) | — | kiến thức nền Luật BHXH | Chưa có nguồn đợt này |

## Chỗ cần chủ kênh lưu ý
- **Không phải văn bản mới:** giá trị là mốc áp dụng 01/01/2027 (giống tập ND351, LuatTTDB). Tiêu đề không dùng "luật mới".
- **Chưa đọc toàn văn** Luật BHXH 2024 (Điều 31, 36), NĐ 159/2025 (WebFetch bị chặn); chi tiết qua tóm tắt tìm kiếm. Nguồn [2] là trang danh mục của BHXH Vĩnh Long, khi đăng nên thay bằng link bài cụ thể nếu tìm được; bài BHXH Việt Nam "Những thay đổi về mức đóng tối thiểu và mức hỗ trợ BHXH tự nguyện từ năm 2027" mới thấy tiêu đề.
- **Mức hộ nghèo 50% năm 2027** chưa thấy nguồn 2027 nêu số 242.000đ; tỉ lệ 50% là quy định hiện hành NĐ 159/2025. Người sống ở xã đảo, đặc khu cũng 50% – lời không nêu cho gọn.
- **s9 "đã đóng trước cho năm 2027"**: chưa có nguồn nói có phải đóng bù không, nên lời chỉ khuyên hỏi cơ quan BHXH. Có thể bỏ câu này nếu muốn chắc.
- **Cùng con số với tập ND351** (2,2 triệu): đặt cách nhau ≥2 ngày; hai tập bổ sung cho nhau.
