# ND435_2026_dieu_kien_thu_phi_cao_toc – Cao tốc nào được thu phí? 4 điều kiện mới từ 1/2/2027 (Nghị định 435/2026/NĐ-CP)

**TRẠNG THÁI: chờ giọng.** Viết lời sáng 07/12/2026. ElevenLabs hết ký tự (đặt lại 25/12/2026) nên chưa thu giọng, chưa có keys.json, subs.json, scenes.js, video. Lời đọc 2.580 ký tự (14 đoạn), dự kiến khoảng 2 phút 10 – 2 phút 25 giây ở TEMPO 1.15.

**Trong khung:** nghị định ký 05/12/2026 (Báo Chính phủ đưa tin tối 05/12, Xây dựng chính sách và VTV ngày 06/12).

**Ngày nên lên:** 01/02/2027 09:00, đúng ngày hiệu lực (quy tắc "văn bản có hiệu lực vào một ngày sắp tới thì xếp at = 09:00 ngày hiệu lực"). Nếu chủ kênh muốn lên sớm khi còn là tin mới: next-slot sau 25/12/2026 (video thường, không `trend`). Lời không dùng "hôm nay", "vừa", "sắp", nên đúng cả trước lẫn sau ngày hiệu lực.

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out).

## Cảnh dự kiến (7 kiểu; mở đầu bằng `vxQA`, KHÁC `vxBig` của tập ND401 mới nhất)
- op1: `vxQA` "Cao tốc làm xong là được thu phí ngay?" → đáp "Chưa. Phải đủ 4 điều kiện", dòng phụ "từ 01/02/2027".
- op2: tiêu đề + 4 dòng `badge` (Văn bản nào → 4 điều kiện → Cao tốc làm từ trước → Tiền phí đi đâu).
- s1: `vxTimeline` (10/10/2024 NĐ 130 → 05/12/2026 ký NĐ 435 → 01/02/2027 hiệu lực). Thẻ "Nghị định 435/2026/NĐ-CP".
- s2: `vxCompare` (CAO TỐC NHÀ NƯỚC: phí sử dụng đường bộ, nộp ngân sách | TUYẾN BOT: tiền dịch vụ, nhà đầu tư thu hoàn vốn).
- s3–s6: `vxSteps` 4 ô điều kiện (Đúng quy chuẩn | Trạm dừng nghỉ xong | Nghiệm thu, bàn giao | Đề án được duyệt), hiện từng ô; s6 `stamp` "ĐỦ 4/4 MỚI THU".
- s7: sơ đồ ô nối mũi tên: "Chủ trương trước Luật Đường bộ" → "Chưa đủ chuẩn" → "Xong trạm thu phí + thiết bị" → "Mới được thu".
- s8: sơ đồ dòng tiền: Tài xế → Nhà cung cấp thanh toán → Tài khoản chờ nộp tại Kho bạc → Ngân sách; nhãn "≤ 48 giờ".
- s9: hai ô `icon()` (Tài xế ô tô / Doanh nghiệp vận tải).
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Số hiệu, tên | 435/2026/NĐ-CP, sửa đổi, bổ sung NĐ 130/2024/NĐ-CP về thu phí sử dụng đường bộ cao tốc | Xây dựng chính sách [1], Báo Chính phủ [2], VTV [3] | 2+ nguồn chính thức |
| Ngày ký, người ký | 05/12/2026, Phó Thủ tướng Thường trực Phạm Gia Túc ký thay mặt Chính phủ | [1][2], Dân trí [7] | 2 chính thức (không đưa tên người ký vào lời) |
| Hiệu lực | 01/02/2027 | [1][2][3], Báo Lào Cai [5], SK&ĐS [9] | 2+ chính thức, không mâu thuẫn |
| NĐ 130/2024 ngày 10/10/2024 | — | [1][2] | 2 chính thức |
| Phạm vi: cao tốc Nhà nước sở hữu, trực tiếp quản lý, khai thác | — | [1][2] | 2 chính thức |
| Sửa Điều 3: bốn điều kiện | 4 | [2][3][7], [5] | 2 chính thức nói "bốn điều kiện" |
| ĐK1: đúng quy chuẩn, tiêu chuẩn cao tốc | — | [2][3][5][7] | 2+ chính thức |
| ĐK2: trạm dừng nghỉ (đường ra vào, bãi đỗ, vệ sinh, chỗ nghỉ) + hạ tầng, thiết bị điều hành giao thông | — | [5], Hànộimới [6] (qua tóm tắt tìm kiếm) | YẾU: chưa thấy nguyên văn trên nguồn chính thức |
| ĐK3: nghiệm thu, bàn giao theo Luật Đường bộ, quy định xây dựng | — | tóm tắt tìm kiếm trên [1][2] | YẾU: chỉ thấy qua tóm tắt, chưa đọc nguyên văn |
| ĐK4: đề án khai thác tài sản được phê duyệt | — | [1][2] (tóm tắt), [5] | Trung bình |
| Chuyển tiếp: cao tốc có chủ trương trước Luật Đường bộ, chưa đáp ứng khoản 1 Điều 45, khoản 2 Điều 47 → chỉ thu sau khi xong trạm và thiết bị thu phí | — | [2][3][5][7] | 2+ chính thức |
| Toàn bộ phí nộp NSNN, tài khoản chờ nộp tại Kho bạc | — | [1][2], [5] | 2 chính thức |
| Thời hạn chuyển tiền ≤ 48 giờ từ chốt số liệu; nhà cung cấp chuyển trong 24 giờ | 48 giờ / 24 giờ | tóm tắt tìm kiếm trên [1][2]; [5] (24 giờ) | Trung bình: lời chỉ đọc 48 giờ |
| Sửa Điều 10 (quản lý tiền phí tuyến Bộ Xây dựng), đổi "mức phí" → "mức thu phí" ở Điều 9 | — | [1][2] | Không đưa vào lời |

## Chỗ cần chủ kênh lưu ý
- **Danh sách bốn điều kiện chưa đọc nguyên văn.** Các tóm tắt không thống nhất: một bản ghi điều kiện "thiết bị điểm thu phí kết nối hệ thống điều hành và trung tâm dữ liệu thanh toán của Bộ Xây dựng" (không có trong lời), bản khác ghi trạm dừng nghỉ. Trước khi thu giọng phải đọc Điều 1 NĐ 435 (khoản sửa Điều 3) trên xaydungchinhsach.chinhphu.vn / vbpl.vn và sửa s4–s5 cho đúng thứ tự, nội dung. Không kiểm được thì nói chung "quy chuẩn kỹ thuật, trạm dừng nghỉ và thiết bị, thủ tục bàn giao, đề án khai thác tài sản".
- **Chưa rõ cái gì là MỚI so với NĐ 130/2024.** Lời cố ý không nói "trước đây không cần"; chỉ nói "nghị định viết lại điều về điều kiện thu phí". Nếu chủ kênh muốn có cảnh so sánh trước/sau thì cần đối chiếu Điều 3 NĐ 130/2024.
- **Không có mức phí, mức phạt.** Tập thiên về điều kiện; con số chính chỉ là 4 điều kiện, ngày hiệu lực, 48 giờ. Mức thu (900 / 1.300 đồng/km) chỉ là đề xuất năm 2024, KHÔNG đưa vào.
- s2 (phân biệt phí cao tốc Nhà nước với tiền dịch vụ BOT) là kiến thức nền, không phải điều khoản NĐ 435.
- s10–s11 là lời khuyên chung; "phản ánh với cơ quan quản lý đường bộ" không phải quyền mới do nghị định tạo ra.

## Ứng viên đã xem (04–10/12/2026), không chọn
- NĐ 393/2026 (lao động nước ngoài, hiệu lực 05/12), NĐ 391/2026 (phạt cá cược, 05/12), NĐ 394/2026 (tài chính DN xổ số, 08/12): đã loại trước (hẹp/doanh nghiệp).
- TT 91/2026/TT-BGDĐT (bồi dưỡng nghiệp vụ sư phạm, 08/12): hẹp, chỉ 1 nguồn không chính thức.
- NĐ 396/2026 (giảm phát thải khí nhà kính, 12/12): ngoài khung, không đời thường.
- Bộ Xây dựng cơ cấu tổ chức mới (10/12): tổ chức bộ máy.
- Chỉ đạo, điều hành ngày 04–07/12: không tìm thấy bài theo ngày trên baochinhphu.vn; tổng hợp tuần 28/11–04/12 chỉ có QĐ 2360, 2366, 2368/QĐ-TTg (đã loại hoặc đã làm).
