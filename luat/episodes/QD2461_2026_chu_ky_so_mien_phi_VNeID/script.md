# QD2461_2026_chu_ky_so_mien_phi_VNeID – Chữ ký số cá nhân miễn phí trên VNeID (Quyết định 2461/QĐ-TTg)

**TRẠNG THÁI: chờ giọng.** Viết lời sáng 21/12/2026. ElevenLabs hết ký tự (đặt lại 25/12/2026) nên chưa thu giọng, chưa có keys.json, subs.json, scenes.js, video. Lời đọc 2.585 ký tự (14 đoạn), dự kiến khoảng 2 phút – 2 phút 10 giây ở TEMPO 1.15.

**Vì sao chọn:** khung 18–24/12/2026 không có văn bản mới đạt chuẩn ban hành/có hiệu lực (chỉ NĐ 401 đã có tập). QĐ 2461/QĐ-TTg ký 16/12/2026, Báo Chính phủ đưa tin 17–18/12, VietnamPlus, Dân trí đưa tin 18–19/12 (báo đang nói). Tác động trực tiếp: quyền lợi và phí (chữ ký số cá nhân miễn phí). Chưa có tập, chưa có trong schedule.json, trend_log (đã grep "2461", "chữ ký số").

**Ngày nên lên:** ngày trống sớm nhất sau 25/12/2026 (`next-slot`), không gắn ngày hiệu lực; nên trong tháng 1/2027 khi tin còn nóng. Lời không dùng "từ hôm nay", "vừa" (op1 ghi "tháng mười hai năm 2026") nên đăng muộn vẫn đúng. Cách tập VNeID/căn cước khác (ND320 31/12, TT64, ND248 21/12) ít nhất 2–3 ngày. Nếu trước ngày đăng đã có nghị định sửa NĐ 23/2025 hoặc thông báo ngày cấp miễn phí: sửa s6, s8, s11.

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out). Không nêu người ký (Phó Thủ tướng), không nêu mốc 2028, mức 70%/80% (nguồn chính thức không đủ 2).

## Cảnh dự kiến (6 kiểu; mở đầu bằng `vxCompare`, KHÁC `vxQA` của NQ63)
- op1: `vxCompare(t0, ['HIỆN NAY','In giấy, ký tay','Chụp, tải lên','Chữ ký số: tự đăng ký, có phí'], ['ĐỀ ÁN VNeID','Ký số ngay trên app','Không in giấy','Mục tiêu: miễn phí'], t_phải)`.
- op2: tiêu đề + `badge` 4 dòng (Văn bản → Chữ ký số là gì → Mục tiêu đề án → Bạn nên làm gì).
- s1: `vxTimeline` 3 mốc ([16/12/2026,'Thủ tướng|phê duyệt'], [2030,'Mục tiêu|phổ cập miễn phí'], [2035,'Tầm nhìn']); `stamp` "ĐÃ PHÊ DUYỆT".
- s2: sơ đồ ô nối mũi tên: [Văn bản] → [Ký số] → [Xác nhận người ký] / [Phát hiện bị sửa]; `photoCard` ký trên điện thoại.
- s3: `box` "HIỆN NAY" (nhà cung cấp, định danh mức 2, phí riêng).
- s4: `vxSteps` 3 bước ([Tài khoản|VNeID mức 2], [Đăng ký|chữ ký số], [Ký văn bản|dịch vụ công]).
- s5: `vxBig(t0, 'CÔNG DÂN ĐỦ ĐIỀU KIỆN', '100%', 'được cấp chữ ký số miễn phí · mục tiêu đến 2030')`.
- s6–s7: `box` "GIAO VIỆC" (sửa NĐ 23/2025; tích hợp dịch vụ công).
- s8: thẻ "LƯU Ý: mục tiêu – chưa bắt buộc – chờ hướng dẫn" (chữ xám, viền đỏ).
- s9: `badge` 3 nhóm hưởng lợi.
- s10–s11: `vxTodo` 4 ý (s11 có biểu tượng cảnh báo lừa đảo). out: `vxDisclaimer`.
Dòng nguồn mỗi cảnh: "Nguồn: Báo Chính phủ, chinhphu.vn, VietnamPlus".

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Số hiệu, tên đề án | QĐ 2461/QĐ-TTg, cấp chữ ký số tập trung trên nền tảng định danh quốc gia VNeID 2026–2030, tầm nhìn 2035 | [1][2][3][4] | 2+ chính thức |
| Ngày ký | 16/12/2026 | [1][3] tóm tắt | Khá |
| Mục tiêu 2030: 100% công dân đủ điều kiện được phổ cập, cấp miễn phí chữ ký số | — | [1][3] tóm tắt, tiêu đề [2] | Khá |
| Sửa NĐ 23/2025/NĐ-CP để người dân không trả phí đăng ký, cấp, sử dụng | — | [3] tóm tắt + [9] | Trung bình (1 nguồn chính thức) – lời nói "đề án giao rà soát, sửa" |
| Dịch vụ công có yêu cầu ký xác nhận tích hợp ký số qua nền tảng tập trung | — | [3] + [9] | Trung bình – lời không nêu tỉ lệ |
| Nền tảng gắn VNeID, dùng tài khoản định danh để đăng ký | — | [1][3] | Khá |
| Hiện nay đã đăng ký chữ ký số (VNPT SmartCA…) trên VNeID với tài khoản mức 2 | — | [6][7] | Khá (tin cũ 2024–2025, lời không nêu tên dịch vụ) |
| Chữ ký số hợp lệ có giá trị như chữ ký tay (s2) | — | kiến thức nền Luật Giao dịch điện tử 2023 | Chưa có nguồn đợt này |

## Chỗ cần chủ kênh lưu ý
- **Đề án, không phải quy định bắt buộc:** chưa có ngày miễn phí cụ thể; s8 nói rõ "còn chờ sửa nghị định, hướng dẫn". Tiêu đề dùng "đề án" để không gây hiểu nhầm là đã miễn phí.
- **Chưa đọc toàn văn** (WebFetch bị chặn); chi tiết qua tóm tắt tìm kiếm. Toàn văn đăng lại ở [11].
- Mốc **2028** (tài khoản mức 2 được cấp miễn phí) chỉ có nguồn không chính thức [10] → không đưa vào. Nếu đọc toàn văn thấy có, nên thêm vào s5 vì là mốc hấp dẫn hơn.
- Bộ Công an chủ trì vận hành nền tảng: chỉ nguồn không chính thức → không nêu.
- s2 (giá trị pháp lý như chữ ký tay) là kiến thức nền, chưa có nguồn trong đợt này.
- Ngày ký 16/12 nằm ngoài khung 18–21/12; chọn vì báo đưa tin 17–19/12.

## Ứng viên đã xem (21/12/2026), không chọn
- NĐ 401/2026 (hiệu lực 22/12): đã có tập.
- NĐ 393/2026 lao động nước ngoài (5/12 hoặc 22/12, mâu thuẫn): hẹp, đã loại trước.
- QĐ 56/2026/QĐ-TTg (phân loại doanh nghiệp nhà nước), QĐ 2459/QĐ-TTg (phòng chống tham nhũng, nhạy cảm), QĐ 2462/QĐ-TTg (xúc tiến du lịch), NĐ 440, 441/2026: không tác động trực tiếp.
- Pháp lệnh 05/2026/UBTVQH16 (trợ cấp người phục vụ cán bộ lão thành cách mạng, 1/1/2027): hẹp, chưa đủ nguồn.
- Ba luật đầu tư, doanh nghiệp hiệu lực 1/1/2027: nghiêng doanh nghiệp, chưa rõ điểm đời thường.
- Hết giảm 2% thuế GTGT: chưa có văn bản gia hạn, chưa có nguồn chính thức xác nhận hết hạn (xem trend_log 20/12).
