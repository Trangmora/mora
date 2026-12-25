# QD50_2026_vay_von_sinh_vien_8_trieu – Vay vốn sinh viên tối đa 8 triệu/tháng từ 1/1/2027 (Quyết định 50/2026/QĐ-TTg)

**TRẠNG THÁI: đã dựng video (25/12/2026), chờ chủ kênh duyệt.** Lên kênh 09:00 ngày 01/01/2027 (đúng ngày hiệu lực). Video `luat/videos/QD50_2026_vay_von_sinh_vien_8_trieu_vi.mp4`, khoảng 2 phút 39 giây (lời 157,0 giây), 1080p có tiếng, không nhạc. Lời đọc 2.586 ký tự (14 đoạn). Đã tải lên R2 `luat/QD50_2026_vay_von_sinh_vien_8_trieu_vi.mp4`.

**Sửa lời trước khi thu (25/12/2026), cho đúng khi lên 01/01/2027:**
- op1: "Kể từ ngày một tháng một năm 2027 … gấp đôi mức bốn triệu đồng đang áp dụng" → "Từ hôm nay, ngày một tháng một năm 2027 … gấp đôi mức bốn triệu đồng trước đây". Nếu KHÔNG lên đúng 01/01/2027 thì phải thu lại op1 (bỏ "Từ hôm nay").
- s5: thêm "Theo quy định,"; bỏ "nhóm ba xác nhận lại hằng năm" (chỉ 1 nguồn chính thức, VietnamPlus); thêm "Hồ sơ cụ thể, hãy hỏi Ngân hàng Chính sách xã hội."
- s7: bỏ câu diễn giải "Đây là mức ưu đãi của Nhà nước." (không có nguồn riêng; cũng để giữ dưới 2.600 ký tự).
- s8: viết lại gọn: "Theo quy định, người vay bắt đầu trả gốc và lãi sau mười hai tháng kể từ khi kết thúc khóa học, và được trả trước hạn mà không bị phạt. Thời hạn trả nợ cụ thể do Ngân hàng Chính sách xã hội quyết định, hãy hỏi rõ khi làm hồ sơ."
- s1 (thu lại một lần, sau khi kiểm scribe): "Quyết định số năm mươi năm 2026" bị nghe thành "55/2026" → đổi thành "Quyết định số năm mươi của Thủ tướng Chính phủ, ban hành tháng mười một năm 2026, về tín dụng…". Ngày ký chỉ nói "tháng mười một năm 2026". Số hiệu đầy đủ 50/2026/QĐ-TTg ghi trên hình và phụ đề.
- Thu một lượt 14 đoạn, chỉ thu lại s1. scribe_v1 nghe lại khớp mọi con số, ngày tháng (8 triệu, 4 triệu, 1/1/2027, tháng 11/2026, 2007, 2022, 12 tháng, 3 nhóm); s1 bản mới nghe đúng "Quyết định số 50".

**Vì sao chọn:** khung 07–13/12/2026 không có văn bản đời thường đạt chuẩn ≥2 nguồn chính thức (xem cuối file). QĐ 50/2026/QĐ-TTg tác động trực tiếp quyền lợi (mức vay, đối tượng, thủ tục, nghĩa vụ trả nợ), có ≥6 nguồn chính thức độc lập (baochinhphu.vn, vietnamplus.vn, nhandan.vn, vov.vn, vtv.vn, cổng *.gov.vn địa phương), chưa có tập.

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out).

## Cảnh đã dựng
op1 `vxQA` + con dấu "GẤP ĐÔI"; op2 `badge` 5 ý; s1 thẻ ảnh sách + ô số hiệu 50/2026/QĐ-TTg, ban hành tháng 11/2026, hiệu lực 01/01/2027, thay thế QĐ 157/2007 và QĐ 05/2022; s2 sơ đồ ô nối mũi tên (Nhà nước → NHCSXH → học sinh, sinh viên); s3–s4 ba ô nhóm có `badge` + thẻ ảnh mũ tốt nghiệp; s5 3 bước nối mũi tên (kiểu vxSteps, ô rộng 340) + ô "Hồ sơ cụ thể: hỏi NHCSXH"; s6 `vxCompare` TRƯỚC ĐÂY 4 triệu | TỪ 01/01/2027 8 triệu; s7 thẻ ảnh + ô lãi suất + con dấu "THEO TỪNG THỜI KỲ"; s8 `vxTimeline` (Ra trường → +12 tháng → Trả sớm) + ô thời hạn do NHCSXH quyết định; s9 hai ô trước/sau nối mũi tên; s10–s11 `vxTodo` 4 ý; out `vxDisclaimer`. Dòng nguồn mỗi cảnh; s5 và s8 ghi rõ "Hồ sơ cụ thể / Thời hạn cụ thể: Ngân hàng Chính sách xã hội".

## Cảnh dự kiến ban đầu (7 kiểu; mở đầu bằng `vxQA`, KHÁC `vxBig` của tập LuatTTDB mới nhất)
- op1: `vxQA` 'Sinh viên khó khăn được vay bao nhiêu mỗi tháng?' → '8 triệu đồng', dòng phụ 'tối đa, từ 01/01/2027 (trước: 4 triệu)'.
- op2: tiêu đề + `badge` 5 dòng (Văn bản → Ai được vay → Bao nhiêu → Lãi suất, trả nợ → Bạn nên làm gì).
- s1: `vxTimeline` (6/2026 dự thảo → 11/2026 ban hành QĐ 50/2026/QĐ-TTg → 01/01/2027 hiệu lực). Thẻ "Thay thế QĐ 157/2007/QĐ-TTg, QĐ 05/2022/QĐ-TTg".
- s2: sơ đồ ô nối mũi tên: Nhà nước → Ngân hàng Chính sách xã hội → Hộ gia đình / người học → Học phí, sinh hoạt.
- s3–s4: `badge` 3 nhóm (Nhóm 1 mồ côi / cha mẹ mất khả năng lao động; Nhóm 2 hộ nghèo, cận nghèo, mức sống trung bình; Nhóm 3 khó khăn do tai nạn, bệnh tật, thiên tai, hỏa hoạn, dịch bệnh).
- s5: `vxSteps` ([Xác nhận|UBND xã (nhóm 1, 3)], [Giấy báo trúng tuyển|hoặc xác nhận trường], [Từ năm 2: trường|xác nhận hằng năm], [Nộp hồ sơ|NHCSXH]).
- s6: `vxBars` ([Trước 2027, 4, '4 triệu'], [Từ 01/01/2027, 8, '8 triệu', mới]), tối đa 8; dòng "NHCSXH quyết định mức cụ thể".
- s7: `stamp` "LÃI SUẤT = LÃI SUẤT CHO VAY HỘ NGHÈO".
- s8: `vxTimeline` (Kết thúc khóa học → +12 tháng: bắt đầu trả gốc, lãi → Trả trước hạn: không phạt).
- s9: `vxCompare` (HỢP ĐỒNG CŨ: giữ cam kết đã ký | GIẢI NGÂN TỪ 01/01/2027: áp mức mới).
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Số hiệu, tên | QĐ 50/2026/QĐ-TTg về tín dụng đối với học sinh, sinh viên | [1][2][3][5][9][10][11] | 2+ chính thức |
| Người ký | Phó Thủ tướng (Nguyễn Văn Thắng theo tóm tắt tìm kiếm) | [4][5][9]; [2] ghi "Thủ tướng ban hành" | Trung bình; lời KHÔNG nêu tên người ký |
| Ngày ký | 02/11/2026 ([10]); [12] ghi 09/11/2026; tin Chính phủ ngày 05/11 [1][9] | mâu thuẫn | YẾU: lời chỉ nói "tháng mười một năm 2026" |
| Hiệu lực | 01/01/2027 | [1][2][5][6][10][12] | 2+ chính thức |
| Thay thế QĐ 157/2007, QĐ 05/2022 | — | [2] (qua tóm tắt), [10][11] | 2 chính thức (gov.vn địa phương), chưa đọc nguyên bài |
| Mức vay tối đa | 8 triệu/tháng/người (trước: 4 triệu) | [1][2][3][4][5][6][12] | 2+ chính thức |
| NHCSXH quyết định mức cụ thể theo nhu cầu, học phí | — | [1][2], [12] | 2 chính thức |
| 3 nhóm đối tượng | như s3–s4 | [2][3], [14] | 2 chính thức (nhóm 1 diễn đạt theo [2]) |
| Học tại đại học, cao đẳng, trung cấp, cơ sở GDNN | — | [2][5] (qua tóm tắt) | Trung bình |
| UBND xã xác nhận nhóm 1, 3; nhóm 3 hằng năm | — | [2] | YẾU: 1 nguồn chính thức. Lời nói gọn "Theo quy định … UBND cấp xã xác nhận", BỎ ý "hằng năm", khuyên hỏi NHCSXH |
| Hồ sơ: giấy báo trúng tuyển / xác nhận trường; từ năm 2 xác nhận hằng năm | — | [2], [7] (chưa đọc) | Trung bình |
| Lãi suất = lãi suất cho vay hộ nghèo, Thủ tướng quyết định từng thời kỳ | — | [2][11] | 2 chính thức |
| Trả gốc, lãi sau 12 tháng kể từ khi kết thúc khóa học; NHCSXH quyết định thời hạn; trả trước không phạt | — | [1], [4] (qua tóm tắt) | Trung bình: chủ yếu [1]. Lời có "Theo quy định", nói thời hạn cụ thể do NHCSXH quyết định, khuyên hỏi rõ |
| Hợp đồng cũ giữ cam kết; mức mới cho giải ngân từ 01/01/2027 | — | [1][5] (qua tóm tắt), [11] | 2 chính thức |

## Chỗ cần chủ kênh lưu ý
- **Chưa đọc toàn văn QĐ 50/2026** (WebFetch bị chặn). Trước khi thu giọng nên đối chiếu trên vbpl.vn hoặc congbao.chinhphu.vn: mô tả nhóm 1 (s3), thủ tục xác nhận (s5), thời hạn trả nợ (s8).
- **Ngày ký mâu thuẫn** (02/11 hay 09/11/2026), người ký: lời cố ý chỉ nói "tháng mười một năm 2026", không nêu tên. Trên hình ghi "Ban hành: 11/2026" cho tới khi kiểm.
- **"Mở rộng đối tượng"** (tiêu đề bài [3]): chưa rõ mở rộng thế nào; hộ có mức sống trung bình đã có trong QĐ 157/2007. Lời KHÔNG nói "mở rộng", không nói nhóm nào là mới.
- **Không đưa lên:** lãi suất hộ nghèo cụ thể (6,24%/năm chỉ 1 nguồn địa phương, thay đổi theo thời kỳ), lãi nợ quá hạn 130% (1 nguồn địa phương), "không cần tài sản bảo đảm" (1 tóm tắt), người học đứng tên trực tiếp (1 nguồn).
- s7 câu "Đây là mức ưu đãi của Nhà nước" đã bỏ khi thu giọng.
- **Lời đọc gắn ngày 01/01/2027** ("Từ hôm nay"): nếu đổi ngày đăng phải thu lại op1.
- Ảnh s3 (lễ tốt nghiệp nhìn từ sau, không rõ mặt) và s7 (tay cầm mũ tốt nghiệp trước tòa nhà, có cờ nhỏ phía xa) là ảnh minh họa nước ngoài.
- Đề tài đã lên báo đầu tháng 11/2026 (không phải tin trong ngày); giá trị là mốc hiệu lực 01/01/2027.

## Ứng viên đã xem (07–13/12/2026), không chọn
- NĐ 434/2026/NĐ-CP (sửa 6 nghị định quốc phòng, đăng ký nghĩa vụ quân sự: chuyển nơi cư trú 5 ngày làm việc, tạm vắng từ 3 tháng, đăng ký trực tuyến): đời thường, nhưng hiệu lực 04/12 (ngoài khung), chỉ 1 nguồn chính thức (baochinhphu.vn, Chỉ đạo điều hành 8/12); còn lại baotintuc, dân trí, tiền phong, congly. Đáng làm nếu tìm thêm nguồn chính thức (qdnd.vn, mod.gov.vn).
- QĐ 4255/QĐ-BNNMT (dùng dữ liệu hộ nghèo, cận nghèo thay giấy tờ, ký 11/11, hiệu lực 15/12/2026): chỉ có vjst, baolaocai, luatvietnam, thanhtra, congly; không có nguồn chính thức trong danh sách.
- NĐ 437/2026 (hải quan, 8/12), NQ 420/NQ-CP (lập phường Lâm Đồng, địa phương): không đời thường.
- Không thấy văn bản có hiệu lực 10, 11, 13/12; NĐ 396/2026 (12/12, phát thải khí nhà kính) đã loại; NĐ 401/2026 (12/12 hay 22/12) đã có tập.
- TT 92/2026/TT-BGDĐT (công nhận chứng chỉ, hiệu lực 15/12): chưa kiểm nguồn, có thể xem tiếp.
