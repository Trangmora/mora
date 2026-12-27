# NQ63_2026_xoa_no_le_phi_mon_bai – Xóa nợ lệ phí môn bài cho 2,5 triệu người nộp thuế đã nghỉ kinh doanh (Nghị quyết 63/2026/QH16)

**TRẠNG THÁI: đã dựng (27/12/2026).** Video `luat/videos/NQ63_2026_xoa_no_le_phi_mon_bai_vi.mp4`, 1080p có tiếng, không nhạc. Lên kênh 09:00 ngày 05/01/2027 (chưa sửa schedule.json, chưa đăng). Giọng `ywBZEqUhld86Jeajq94o`, eleven_v3, TEMPO 1.15, thu một lần, scribe_v1 kiểm khớp mọi số và ngày, không phải thu lại.

**Sửa lời trước khi thu (27/12/2026):** 2.513 → 2.303 ký tự (13 đoạn).
- Bỏ đoạn s9 (tạm hoãn xuất cảnh vì nợ thuế, nguồn yếu nhất, chỉ là chỉ đạo nghiên cứu). publish.json cũng bỏ ý này khỏi bullets.
- op1, s4: "hơn hai triệu năm trăm nghìn" → "hơn hai triệu rưỡi".
- s5: thêm "theo nghị quyết" trước "cơ quan thuế rà soát các khoản lệ phí môn bài phát sinh trước năm 2026" (giữ vì có ở nguồn chính thức [1] Báo Điện tử Chính phủ).
- Lời không có "hôm nay", "vừa".

**Vì sao chọn:** trong khung 16–22/12/2026 không có văn bản mới đạt chuẩn (xem cuối file). NQ 63/2026/QH16 được báo nhắc lại ngày 18/12/2026 qua Thông báo 636/TB-VPCP (tháo gỡ tạm hoãn xuất cảnh, mã số thuế tồn). **Ngoài khung ngày:** thông qua 21/11/2026, hiệu lực 21/11/2026 – 30/6/2028 (đang áp dụng). Tác động trực tiếp: xóa nợ cho hơn 2,5 triệu người nộp thuế (có hộ kinh doanh, cá nhân), có hạn chót 30/6/2028. Chưa có tập, chưa có trong schedule.json, trend_log (đã grep "môn bài", "63/2026", "xuất cảnh").

**Ngày nên lên:** ngày trống sớm nhất sau 25/12/2026 (`next-slot`), không gắn ngày hiệu lực. Nên trước Tết (trước 04/02/2027), cách tập thuế hộ kinh doanh (NQ43, 26/12) vài ngày. Lời không dùng "từ hôm nay", "vừa". s9 (tạm hoãn xuất cảnh) đã bỏ.

## Lời đọc
Xem `script.json` (op1, op2, s1–s8, s10, s11, out; không còn s9). Không nêu người ký, không nêu tổng số tiền nợ (27.805 tỷ là số giai đoạn trình, nguồn không chính thức).

## Cảnh đã dựng (scenes.js; mở đầu `vxQA`, khác `vxBig` của tập BHXHTN2027 lên 04/01/2027)
- op1: `vxQA` "Nghỉ kinh doanh lâu rồi, vẫn còn nợ lệ phí môn bài?" → "Có thể được xóa nợ, không cần làm hồ sơ"; dấu "ĐANG ÁP DỤNG".
- op2: 5 ô chọn mục. s1: ô tên văn bản (NQ 63/2026/QH16) + `vxTimeline` 21/11/2026 → 30/6/2028, dấu "ĐÃ THÔNG QUA".
- s2: `photoCard` cửa cuốn đóng (Unsplash) + sơ đồ ô (lệ phí môn bài, tiền chậm nộp → vẫn bị ghi nợ).
- s3: sơ đồ ô rẽ nhánh: hết 23/10/2026 → trạng thái 03 / 06. s4: `vxBig` 2,5 triệu (theo Bộ Tài chính).
- s5: sơ đồ cộng (lệ phí môn bài trước 2026 + tiền chậm nộp → XÓA). s6: `vxSteps` 4 bước.
- s7: 2 ô điều kiện → ô xanh "được xóa", dấu "HẠN: HẾT 30/6/2028". s8: thẻ ảnh + 4 ô loại trừ + ô "trừ khi".
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Số hiệu, tên | NQ 63/2026/QH16, chính sách đặc thù xử lý nợ lệ phí môn bài và tiền chậm nộp | [1][3][4][2] | 2+ chính thức |
| Thông qua | 21/11/2026 | [1][3] tóm tắt | Khá |
| Hiệu lực | 21/11/2026 đến hết 30/6/2028 | [1][2] tóm tắt (+[14]) | Khá |
| Trạng thái 03, 06, xác định đến hết 23/10/2026 | — | [1][2][6][8] | 2+ chính thức |
| Hơn 2,5 triệu người nộp thuế (2.518.440) | — | [10][12] + tóm tắt Bộ Tài chính | Khá (số 2,5 triệu ở 2 nguồn chính thức; số lẻ chỉ qua tóm tắt) |
| Gồm doanh nghiệp và hộ kinh doanh | — | [3]/[4] + [14] | Trung bình–khá |
| Nợ lệ phí môn bài kỳ trước năm 2026 + tiền chậm nộp tương ứng | — | [1] tóm tắt | Trung bình–khá (chủ yếu 1 nguồn chính thức nêu "trước năm 2026") |
| Không cần hồ sơ; dùng dữ liệu hệ thống; công khai trên trang điện tử, báo qua tài khoản thuế điện tử | — | [1][2][8] | 2+ chính thức |
| Tiền chậm nộp khác: nộp đủ nợ gốc (+ khoản thu khác, tiền phạt) và hồ sơ khôi phục/chấm dứt MST, chậm nhất 30/6/2028 | — | [2][5] tóm tắt | Khá |
| Loại trừ: trốn thuế, gian lận, hóa đơn không hợp pháp; vẫn kinh doanh khi ở 03/06 (trừ thanh lý tài sản, đã nộp đủ thuế) | — | [2][5] + [14] | Khá |
| Giao Bộ Tài chính nghiên cứu tạm dừng tạm hoãn xuất cảnh (TB 636/TB-VPCP, 18/12/2026) | — | [13] tóm tắt + [16][17][18] | Trung bình – ĐÃ BỎ khỏi video (s9) |

## Chỗ cần chủ kênh lưu ý
- **Ngoài khung ngày** (văn bản thông qua 21/11, đang có hiệu lực); chọn vì trong khung không có đề tài đời thường đạt chuẩn và báo đưa lại tin 18/12.
- **Chưa đọc toàn văn** (WebFetch bị chặn); mọi chi tiết qua tóm tắt tìm kiếm. Toàn văn PDF có ở [15].
- "Kỳ phát sinh trước năm 2026" (s5) chủ yếu từ [1] (chính thức, một nguồn); lời và hình đã ghi "theo nghị quyết". Nếu toàn văn ghi khác thì sửa.
- Số 2,5 triệu là số tại mốc 23/10/2026 theo Bộ Tài chính, nguồn [10] VTV là bài giai đoạn trình; [12] Báo Chính phủ cũng nêu.
- Câu "tiền chậm nộp của các khoản đó" ở s5 (tiền chậm nộp của lệ phí môn bài được xóa cùng, không cần điều kiện) dựa trên tóm tắt [1]; tóm tắt khác nói điều kiện ở s7 "không bao gồm tiền chậm nộp lệ phí môn bài" – khớp với cách hiểu này, nhưng nên kiểm Điều 3, Điều 4.
- s9 (tạm hoãn xuất cảnh) đã bỏ khỏi video (27/12/2026).
- s10 "ứng dụng thuế điện tử" không nêu tên eTax Mobile để tránh sai tên.

## Ứng viên đã xem (19/12/2026), không chọn
- NĐ 401/2026 (phạt công nghệ số, hiệu lực 22/12): đã có tập.
- NĐ 402/2026 (an toàn đập, 20/12): đã loại trước, không đời thường.
- NĐ 442/2026 (đại học quốc gia), NĐ 443/2026 (đã có tập).
- QĐ 2488/QĐ-TTg (kế hoạch triển khai Luật Thương mại sửa đổi, 18/12): kế hoạch nội bộ, không tác động trực tiếp.
- Chủ trương xây nghị định thay NĐ 75/2019 (Bộ Công Thương): chưa có văn bản.
- TT 87/2026/TT-BTC (người phụ thuộc 3 triệu): hiệu lực 01/7/2026, cũ.
- TT 154/2026/TT-BTC (thương mại biên giới, 01/01/2027): hẹp, 1 nguồn địa phương.
