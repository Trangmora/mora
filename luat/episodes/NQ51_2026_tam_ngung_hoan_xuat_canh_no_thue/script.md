# NQ51_2026_tam_ngung_hoan_xuat_canh_no_thue – Nợ thuế dưới ngưỡng: tạm ngưng tạm hoãn xuất cảnh đến 30/6/2028 (Nghị quyết 51/2026/NQ-CP)

**TRẠNG THÁI: đã dựng (28/12/2026 sáng), chờ chủ kênh xem.** Lời đọc 2.598 ký tự, 14 đoạn. Giọng 152,4 giây (TEMPO 1.15), video `luat/videos/NQ51_2026_tam_ngung_hoan_xuat_canh_no_thue_vi.mp4` (154,6 giây, 1080p, có tiếng), đã tải R2 `luat/NQ51_2026_tam_ngung_hoan_xuat_canh_no_thue_vi.mp4`. Dự kiến đăng 19:00 tối 28/12/2026 (tin nóng). Chưa sửa schedule.json, chưa commit.

**Ngày nên lên:** tin nóng — NQ ban hành và có hiệu lực 25/12/2026, báo chính thức đưa tin 25–26/12. Nên lên càng sớm càng tốt: ngay khi có giọng thì đăng trong ngày dạng `"trend": true` (28/12 sau 9 giờ, 30 phút sau khi dựng xong) hoặc 09:00 ngày 29/12 (reflow). Muộn nhất trước 31/12/2026, trước khi tin bị VAT/1-1-2027 lấn át. Cách NQ63 (05/01/2027, cùng chủ đề thuế hộ kinh doanh) đủ xa. Lời không dùng "hôm nay"; op1 ("gần 200.000 trường hợp đã được gỡ") đúng cho mọi ngày sau 26/12, nhưng nếu Cục Thuế công bố số mới thì cập nhật.

**Vì sao chọn:** văn bản trong khung 25–28/12, tác động trực tiếp người dân (đi nước ngoài: cá nhân, hộ kinh doanh, kiều bào, người bị giả mạo thông tin). ≥8 nguồn chính thức độc lập (xaydungchinhsach toàn văn, baochinhphu, nhandan, vietnamplus, vtv, vov, daibieunhandan, gdt.gov.vn) khớp ngưỡng 50 triệu / 500 triệu, mốc 30/6/2028, 180 ngày. Khác NQ63 (xóa nợ lệ phí môn bài; NQ63 đã bỏ ý tạm hoãn xuất cảnh ở s9). Một video một vấn đề: chỉ nói tạm hoãn xuất cảnh, KHÔNG nói giảm phạt 70%/85%, chấm dứt mã số thuế tồn 10 năm (có thể làm tập riêng).

## Lời đọc
Xem `script.json`.

## Thay đổi trước khi thu (28/12/2026, phiên dựng)
- Kiểm chỗ yếu 1 bằng 2 lượt WebSearch: các bài tóm tắt (VnEconomy, VietnamPlus, HTV, Đại Đoàn Kết, CAND, Thời báo Tài chính) đều mô tả Điều 6 áp cho cá nhân kinh doanh, chủ hộ kinh doanh, chủ sở hữu hưởng lợi/người đại diện theo pháp luật của DN, HTX **thuộc diện cơ quan thuế đã (thông báo) xác định không hoạt động tại địa chỉ đã đăng ký**. Tức điều kiện áp cho cả hai nhóm, KHÔNG phải mọi người nợ dưới ngưỡng. Vẫn chưa đọc thẳng toàn văn, nên lời dùng dạng "theo nghị quyết, áp dụng với trường hợp..." và nhắc kiểm tra trên cổng thuế.
- op1: bỏ "Nếu bạn kinh doanh và còn nợ thuế dưới năm mươi triệu đồng" (dễ hiểu là mọi người nợ dưới 50 triệu) → "Nếu bạn từng kinh doanh, còn nợ thuế nhỏ và bị cơ quan thuế ghi nhận không còn hoạt động ở địa chỉ đã đăng ký".
- s6: viết lại: "Điều kiện quan trọng: theo nghị quyết, chính sách áp dụng với trường hợp cơ quan thuế đã thông báo không hoạt động tại địa chỉ đã đăng ký. Không phải ai nợ dưới ngưỡng cũng được hưởng. Ngưỡng tính trên nợ gốc. Hãy kiểm tra trên cổng thuế."
- s8 (1 nguồn): rút gọn, bỏ chi tiết "đã tố giác với cơ quan công an" → "cũng có quy định riêng để được tạm ngưng biện pháp này".
- Rút gọn để giữ ≤ 2.600 ký tự: op2, s1 (gộp ban hành + hiệu lực), s5, s9, s10 (bỏ "ngay sau khi nghị quyết có hiệu lực"), s11 ("báo với công an").
- Tiêu đề publish.json: "Hộ kinh doanh nợ thuế dưới 50 triệu, bỏ địa chỉ: tạm ngưng hoãn xuất cảnh đến 30/6/2028 | NQ 51/2026" (100 ký tự); intro và bullet điều kiện nêu rõ "cơ quan thuế đã thông báo không hoạt động tại địa chỉ đã đăng ký".
- Kiểm giọng scribe_v1: mọi con số, ngày tháng đúng (51/2026, 25/12/2026, 30/6/2028, 50 triệu, 500 triệu, 180 ngày, 200.000). Thu một lần, không thu lại.

## Cảnh đã dựng
op1 vxBig "gần 200.000" + 3 ô điều kiện · op2 badge 4 ý · s1 ô văn bản (số hiệu, ban hành 25/12/2026, hiệu lực từ ngày ký) · s2 sơ đồ ô + mũi tên + photoCard hộ chiếu · s3 photoCard bảng giờ bay + stamp "NQ 51 THÁO GỠ" · s4–s5 vxBars 50/500 triệu + ô 30/6/2028 · s6 ô điều kiện + stamp "KHÔNG PHẢI AI NỢ DƯỚI NGƯỠNG CŨNG ĐƯỢC" · s7 vxTimeline (25/12/2026 · 180 ngày · 30/6/2028) · s8 sơ đồ ô · s9 vxQA · s10 vxSteps · s11 vxTodo · out vxDisclaimer.

## Cảnh dự kiến ban đầu (≥4 kiểu; mở đầu vxBig, khác vxCompare của NQ204 và vxQA của NQ63)
- op1: `vxBig` ('ĐÃ ĐƯỢC GỠ TẠM HOÃN XUẤT CẢNH', 'gần 200.000', 'trường hợp · theo Cục Thuế, 26/12/2026'), rồi thẻ đỏ "Nợ thuế gốc dưới 50 triệu".
- op2: `badge` 4 dòng (Ai được? → Ngưỡng nợ → Đến khi nào → Ai không được).
- s1: ô văn bản "Nghị quyết 51/2026/NQ-CP · Ban hành 25/12/2026 · Hiệu lực từ ngày ký".
- s2: sơ đồ ô + mũi tên: Cơ quan thuế → Cơ quan xuất nhập cảnh → "Tạm thời không được xuất cảnh" (icon hộ chiếu/máy bay).
- s3: `photoCard` sân bay (không rõ mặt) hoặc icon cửa hàng đóng cửa.
- s4–s5: `vxBars` hai cột ngưỡng (Cá nhân, hộ KD: < 50 triệu | Doanh nghiệp, HTX: < 500 triệu), tối đa 500.
- s6: ô viền đỏ "ĐIỀU KIỆN: không hoạt động tại địa chỉ đã đăng ký · tính trên NỢ GỐC", underline.
- s4+s7: `vxTimeline` (25/12/2026 hiệu lực | 23/6/2027 hết 180 ngày kiều bào* | 30/6/2028 hết tạm ngưng). *ngày tự tính, ghi "khoảng"/"180 ngày" thay cho ngày cụ thể nếu chưa chắc.
- s8: ô "Bị giả mạo thông tin → tố giác công an → tạm ngưng".
- s9: `vxQA` ('Tạm ngưng có phải xóa nợ?', 'KHÔNG', 'Tiền thuế nợ vẫn phải nộp; trốn thuế, gian lận thuế không được hưởng') + stamp "KHÔNG ÁP DỤNG".
- s10: `vxSteps` (Hệ thống tự gỡ → Gửi thông báo hủy → Cơ quan xuất nhập cảnh + người nộp thuế).
- s11: `vxTodo` 4 ý. out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| NQ 51/2026/NQ-CP ban hành | 25/12/2026 | [1][3][4][10] | 2+ chính thức |
| Hiệu lực | từ ngày ký 25/12/2026 | [1][4][7], tóm tắt tìm kiếm | 2+ chính thức (VOH ghi 26/12 là ngày đưa tin) |
| Tạm ngưng đến hết | 30/6/2028 | [2][4][7][3] | 2+ chính thức |
| Cá nhân KD, chủ hộ KD: nợ gốc dưới 50 triệu | < 50.000.000đ | [2][4][8][10] | 2+ chính thức |
| DN, HTX, liên hiệp HTX: nợ gốc dưới 500 triệu; áp cho chủ sở hữu hưởng lợi, người đại diện theo pháp luật | < 500.000.000đ | [4][8][10], [18] | 2+ chính thức |
| Điều kiện "cơ quan thuế đã (thông báo) xác định không hoạt động tại địa chỉ đã đăng ký", áp cho cả cá nhân/hộ KD lẫn DN, HTX | — | [4], [10], [17], tóm tắt tìm kiếm HTV, Đại Đoàn Kết, CAND | KHÁ: nhiều nguồn cùng mô tả, chưa đọc toàn văn Điều 6 |
| Kiều bào: 180 ngày kể từ hiệu lực, kể cả nợ gốc ≥ 50 triệu, để rà soát | 180 ngày | [6][10][14] | 2+ chính thức |
| Người bị giả mạo/sử dụng trái phép thông tin cá nhân để đăng ký thuế, lập DN (đã tố giác công an) | — | [10], [3][20] tiêu đề/tóm tắt | TRUNG BÌNH: "đã tố giác" chủ yếu VietnamPlus |
| Không áp dụng trốn thuế, gian lận thuế | — | [7][10][4] | 2+ chính thức |
| Gỡ tự động gần 200.000 trường hợp | ~200.000 | [5][9][11][12] | 2+ chính thức |
| Thông báo hủy gửi cơ quan xuất nhập cảnh, người nộp thuế, công khai trên trang cơ quan thuế | — | [1], [12][16] qua tóm tắt | Khá |
| Định nghĩa tạm hoãn xuất cảnh (s2), "tạm ngưng không phải xóa nợ" (s9), lời khuyên s11 | — | kiến thức nền Luật Quản lý thuế 2019 / suy luận | Diễn giải, không có số |

## Chỗ yếu, chủ kênh cần lưu ý
1. **(ĐÃ XỬ LÝ một phần 28/12, xem "Thay đổi trước khi thu")** **Điều kiện "không hoạt động tại địa chỉ đã đăng ký"**: VTV [4] và bài Cục Thuế mô tả nhóm dưới ngưỡng gắn với điều kiện này; chưa đọc thẳng Điều 6 toàn văn [1] để chắc điều kiện áp cho cả cá nhân lẫn doanh nghiệp. Trước khi thu giọng nên mở [1] kiểm Điều 6; nếu điều kiện chỉ áp cho một nhóm thì sửa s6 và tiêu đề (tiêu đề hiện nói gọn "nợ thuế dưới 50 triệu" — có thể bị hiểu là mọi người nợ dưới 50 triệu; cân nhắc thêm "hộ kinh doanh").
2. Chưa đọc toàn văn (WebFetch bị chặn); mọi số qua tiêu đề và tóm tắt tìm kiếm.
3. **(ĐÃ RÚT GỌN s8)** s8 (người bị giả mạo, "đã tố giác với công an"): chi tiết tố giác chủ yếu 1 nguồn chính thức (VietnamPlus); mốc "3 ngày làm việc" chỉ 1 nguồn nên KHÔNG đưa vào lời.
4. Số 450.000 thông báo đã ban hành chỉ VTV → không dùng. "Gần 100.000 trường hợp đang xử lý tiếp" chỉ VTV → không dùng.
5. Ngày hết 180 ngày (~23/6/2027) tự tính, không nói trong lời; trên hình chỉ ghi "180 ngày".
6. s11 "cổng thuế điện tử" nói chung, không nêu tên ứng dụng cụ thể.
7. Không nêu người ký (chỉ báo không chính thức ghi).

8. Giọng 152 giây, dài hơn mức 145 giây trong hướng dẫn chung nhưng trong khoảng 120–160 giây được giao.
9. Một số bài tóm tắt nêu "tạm thời hủy bỏ" thay cho "tạm ngưng"; lời dùng "tạm ngưng" theo tiêu đề bài xaydungchinhsach.
