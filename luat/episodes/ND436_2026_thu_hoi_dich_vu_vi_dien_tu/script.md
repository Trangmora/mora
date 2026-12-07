# ND436_2026_thu_hoi_dich_vu_vi_dien_tu – Ví điện tử làm sai có thể bị thu hồi dịch vụ từ 1/3/2027 (Nghị định 436/2026/NĐ-CP)

**TRẠNG THÁI: chờ giọng.** Viết lời sáng 08/12/2026. ElevenLabs hết ký tự (đặt lại 25/12/2026) nên chưa thu giọng, chưa có keys.json, subs.json, scenes.js, video. Lời đọc 2.599 ký tự (14 đoạn), dự kiến khoảng 2 phút 10 – 2 phút 25 giây ở TEMPO 1.15.

**Trong khung:** nghị định được đưa tin ngày 07/12/2026 (VOV, Báo Tin tức, Thời báo Ngân hàng, báo địa phương). Ngày ký chưa thấy nguồn nào ghi rõ (khả năng 05–07/12/2026).

**Ngày nên lên:** 01/03/2027 09:00, đúng ngày hiệu lực (quy tắc "văn bản có hiệu lực vào một ngày sắp tới thì xếp at = 09:00 ngày hiệu lực"). Lưu ý 01/03/2027 là ngày hiệu lực của nhiều luật khác (BLHS, Hộ tịch, Hòa giải…) nên nếu suất đó đã có tập thì xếp next-slot sau 25/12/2026 (video thường, không `trend`). Lời không dùng "hôm nay", "vừa", "sắp".

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out).

## Cảnh dự kiến (7 kiểu; mở đầu bằng `vxCompare`, KHÁC `vxQA` của tập ND435 mới nhất)
- op1: `vxCompare` (TRƯỚC: xử lý cả giấy phép | TỪ 01/03/2027: thu hồi riêng 1 hoặc vài dịch vụ, ví dụ dịch vụ ví điện tử). Dòng phụ "Nghị định 436/2026/NĐ-CP".
- op2: tiêu đề + 4 dòng `badge` (Văn bản nào → 2 trường hợp → Thủ tục → Bạn nên làm gì).
- s1: `vxTimeline` (2024 NĐ 52 → 07/12/2026 công bố NĐ 436 → 01/03/2027 hiệu lực). Thẻ "Nghị định 436/2026/NĐ-CP".
- s2–s3: sơ đồ ô nối mũi tên: Ngân hàng Nhà nước → Giấy phép → [Dịch vụ A] [Ví điện tử] [Dịch vụ C]; s3 gạch đỏ riêng ô "Ví điện tử", `stamp` "ĐIỀU 27a".
- s4–s5: sơ đồ dòng tiền: Người dùng nạp tiền → Ví điện tử → Tài khoản đảm bảo thanh toán tại ngân hàng; nhãn "số dư phải đủ"; ô thứ hai "Xác minh khách hàng".
- s6: `stamp` "BÁO CÁO KHÔNG TRUNG THỰC – NHIỀU LẦN".
- s7–s8: `vxSteps` (Thông báo → 20 ngày làm việc giải trình → Quyết định thu hồi → Dừng ngay dịch vụ → Chờ ≥ 3 năm xin lại).
- s9: hai ô `icon()` (Tổ chức cung ứng: trực tiếp / Người dùng ví: gián tiếp).
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Số hiệu, tên | 436/2026/NĐ-CP sửa đổi, bổ sung NĐ 52/2024/NĐ-CP về thanh toán không dùng tiền mặt | VOV [1], Báo Tin tức [2], TB Ngân hàng [3], [4][5][6] | 1 chính thức + 2 độc lập |
| Người ký | Phó Thủ tướng Nguyễn Văn Thắng | [3][7], tóm tắt [2][4] | Không đưa vào lời |
| Ngày ký | chưa rõ; đưa tin 07/12/2026 | [6][7] (ngày đăng) | YẾU: lời chỉ nói "công bố đầu tháng mười hai" |
| Hiệu lực | 01/03/2027 | [1][2][3][7] | 2+ nguồn, không mâu thuẫn |
| Bổ sung Điều 27a: thu hồi một hoặc một số dịch vụ trung gian thanh toán | — | [1][2][3][4][5] | 2+ nguồn |
| Trường hợp 1 (điểm b.1): ví điện tử không xác minh khách hàng đúng quy định, không duy trì đủ số dư tài khoản đảm bảo thanh toán | — | [2][4] (tóm tắt tìm kiếm) | Trung bình: chưa đọc nguyên văn, chưa chắc VOV nêu chi tiết này |
| Trường hợp 2: nhiều lần báo cáo không trung thực | — | [3][2] | 2 nguồn (không có nguồn trong danh sách chính thức xác nhận riêng) |
| Thủ tục theo điểm b khoản 2 Điều 27; 20 ngày làm việc giải trình; mẫu 16a | 20 ngày | [2][4] | Trung bình; mẫu 16a không đưa vào lời |
| Dừng ngay dịch vụ khi nhận quyết định | — | [7] | YẾU: chỉ trang đăng lại |
| Chờ ≥ 3 năm mới xin cấp phép lại, sau khi hoàn thành nghĩa vụ | 3 năm | [7] | YẾU: chỉ trang đăng lại, cần đối chiếu toàn văn |
| s2, s5: khái niệm dịch vụ trung gian, tài khoản đảm bảo thanh toán | — | kiến thức nền theo NĐ 52/2024 | Không phải điểm mới của NĐ 436 |

## Chỗ cần chủ kênh lưu ý
- **Chưa có bài trên baochinhphu.vn / xaydungchinhsach.chinhphu.vn, chưa đọc toàn văn.** Nguồn chính thức duy nhất trong danh sách là VOV; Báo Tin tức (TTXVN) và Thời báo Ngân hàng (cơ quan của NHNN) là nguồn độc lập thứ hai, thứ ba nhưng ngoài danh sách. Trước khi thu giọng cần đọc Điều 27a trên vbpl.vn / congbao.
- **s8 (dừng ngay, chờ 3 năm) chỉ có từ vietnam.vn.** Không kiểm được thì rút s8 về: "Nhận quyết định thu hồi, tổ chức phải dừng dịch vụ đó" và bỏ mốc ba năm.
- **op1/s3 "không nhất thiết thu hồi toàn bộ giấy phép"** là cách diễn đạt của tóm tắt; chưa rõ trước NĐ 436 có cơ chế thu hồi từng dịch vụ hay chưa. Cảnh `vxCompare` mở đầu cần duyệt; nếu không chắc thì đổi sang `vxBig` "20 ngày".
- **Tập thiên về nhà cung cấp**, người dùng chỉ bị ảnh hưởng gián tiếp; không có mức phạt, không có quyền lợi mới cho người dùng. Cách hoàn trả số dư khi dịch vụ bị dừng chưa có nguồn (lời nói "cần chờ hướng dẫn").
- s10–s11 là lời khuyên chung, không phải quy định của nghị định.

## Ứng viên đã xem (05–11/12/2026), không chọn
- NĐ 435/2026 (thu phí cao tốc): đã có tập.
- NĐ 394/2026 (tài chính DN xổ số, hiệu lực 08/12), NĐ 393/2026 (lao động nước ngoài, 05/12), NĐ 391/2026 (cá cược, 05/12): đã loại trước (hẹp/doanh nghiệp).
- TT 91/2026/TT-BGDĐT (bồi dưỡng nghiệp vụ sư phạm, 08/12), TT 90/2026/TT-BGDĐT (nhân sự hỗ trợ đại học, 07–08/12, nguồn mâu thuẫn): hẹp.
- NĐ 396/2026 (khí nhà kính, 12/12): ngoài khung, không đời thường. Bộ Xây dựng 22 đơn vị (10/12): tổ chức bộ máy.
- Dự phòng 01/01/2027 xem qua: hết giảm 2% thuế GTGT (NQ 204/2025/QH15) – chưa rõ có gia hạn, nguồn CafeF; vị trí việc làm công chức – không đời thường; NQ du lịch đặc thù – không đời thường.
