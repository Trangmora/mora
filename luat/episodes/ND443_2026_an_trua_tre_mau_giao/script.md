# ND443_2026_an_trua_tre_mau_giao – Tiền ăn trưa trẻ mẫu giáo tăng lên 360.000 đồng/tháng từ 01/02/2027 (Nghị định 443/2026/NĐ-CP)

**TRẠNG THÁI: chờ giọng.** Viết lời sáng 18/12/2026. ElevenLabs hết ký tự (đặt lại 25/12/2026) nên chưa thu giọng, chưa có keys.json, subs.json, scenes.js, video. Lời đọc 2.574 ký tự (14 đoạn), dự kiến khoảng 2 phút – 2 phút 15 giây ở TEMPO 1.15.

**Vì sao chọn:** văn bản ký 15/12/2026, báo chính thức đưa tin 17–18/12/2026 (trong cửa sổ 15–18/12). Tác động trực tiếp: tiền hỗ trợ trả cho gia đình có trẻ mẫu giáo thuộc diện khó khăn, kèm thủ tục danh sách, cách nhận tiền. Chưa có tập, chưa có trong schedule.json, trend_log.

**Ngày nên lên:** 09:00 ngày 01/02/2027 (ngày hiệu lực, đúng quy tắc STYLE). Nếu chủ kênh muốn bắt tin: ngày trống sớm nhất sau 25/12 (`next-slot`) – khi đó op1 "sắp tăng" vẫn đúng. Đăng sau 01/02/2027: op1 sửa "sắp tăng" thành "đã tăng", "áp dụng từ" giữ nguyên.

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out). Không dùng "từ hôm nay". Không nêu tên người ký.

## Cảnh dự kiến (6 kiểu; mở đầu bằng `vxBig`, KHÁC `vxCompare` của ND351)
- op1: `vxBig(t0, 'TIỀN ĂN TRƯA TRẺ MẪU GIÁO', '360.000đ', 'mỗi trẻ / tháng · từ 01/02/2027')`; số cũ "160.000đ" gạch đỏ bên cạnh.
- op2: tiêu đề + `badge` 4 dòng (Văn bản → Ai được hỗ trợ → Nhận tiền thế nào → Bạn nên làm gì).
- s1: `vxTimeline` 3 mốc ([2020, 'NĐ 105|chính sách mầm non'], [15/12/2026, 'Ký|NĐ 443'], [01/02/2027, 'Có|hiệu lực']); `stamp` "ĐÃ BAN HÀNH".
- s2–s3: sơ đồ ô nối mũi tên: [Trẻ mẫu giáo] → [Thuộc diện NĐ 105?] → [Thôn, xã đặc biệt khó khăn] / [Hộ nghèo, cận nghèo] / […xem văn bản gốc]; `photoCard` lớp mẫu giáo (không rõ mặt trẻ).
- s4–s5: `vxBars` 3 cột (NĐ 105 hiện nay 160.000; NĐ 277 phổ cập 3–5 tuổi 360.000; NĐ 105 từ 01/02/2027 360.000 mới), chữ xanh "+200.000đ".
- s6–s7: `vxQA('Mỗi năm học được tối đa bao nhiêu?', t, '3.240.000đ', '360.000đ × tối đa 9 tháng · không cộng dồn chính sách')`.
- s8–s9: `vxSteps` 4 bước ([Trường rà soát|CSDL giáo dục], [Công khai|danh sách], [UBND xã|phê duyệt], [Chi cuối|mỗi học kỳ]).
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.
Dòng nguồn mỗi cảnh: "Nguồn: Báo Chính phủ, Báo Đại biểu Nhân dân, chinhphu.vn".

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Số hiệu, sửa đổi NĐ 105/2020 về chính sách phát triển giáo dục mầm non | NĐ 443/2026/NĐ-CP | [1][2] (+[7][8]) | 2 chính thức |
| Ngày ký | 15/12/2026 | [1][2] qua tóm tắt tìm kiếm | Khá |
| Hiệu lực | 01/02/2027 | [1][2] qua tóm tắt (+[7]) | Khá – một lượt tìm chỉ thấy Dân trí nêu; lượt lọc trang chính thức nói "các nguồn đều xác nhận" |
| 160.000 → 360.000 đ/trẻ/tháng | +200.000đ | [1][2][3] | 2+ chính thức |
| Thống nhất với mức 360.000đ của NĐ 277/2025 (phổ cập 3–5 tuổi) | — | [3][5] + [2] tóm tắt | Trung bình–khá |
| Tối đa 9 tháng/năm học, theo tháng học thực tế | — | [1][2] | Khá (một lượt tìm nói chưa rõ có giữ không) |
| 3.240.000đ/năm học | tự tính 360.000 × 9 | — | Tự tính |
| Thuộc nhiều chính sách: hưởng một mức cao nhất | — | [8] + tóm tắt [1] | Trung bình |
| Thủ tục: trường rà soát theo CSDL quốc gia về giáo dục, lập danh sách, công khai; UBND cấp xã thẩm định, phê duyệt | — | [1][2] tóm tắt | Khá |
| Chi 2 lần cuối mỗi học kỳ, tiền mặt hoặc chuyển khoản cho cha mẹ, người giám hộ | — | [1][2] | Khá |
| Sửa chính sách con công nhân ở trường dân lập, tư thục (Điều 8) | — | [1] + [7] | Trung bình; lời không nêu mức |
| Ví dụ đối tượng: trẻ ở thôn, xã đặc biệt khó khăn; trẻ hộ nghèo, cận nghèo | khoản 1 Điều 7 NĐ 105 | [1] tóm tắt + kiến thức NĐ 105/2020 | Trung bình – lời nói "ví dụ" và "cần xem văn bản gốc" |

## Chỗ cần chủ kênh lưu ý
- **Chưa đọc toàn văn** NĐ 443/2026 (WebFetch bị chặn); mọi chi tiết qua tóm tắt tìm kiếm của baochinhphu.vn và daibieunhandan.vn. Chưa thấy trên vbpl/vanban.chinhphu.vn trong đợt tìm.
- **Đối tượng 360.000đ chưa rõ tuyệt đối:** các tóm tắt nói sửa khoản 2, 4, 5 Điều 7 NĐ 105 (mức, cách thực hiện, chi trả), không sửa khoản 1 (đối tượng). Một bài dự thảo cũ (baochinhphu 2024) nói nhóm 3–5 tuổi vùng khó khăn – đó là chính sách khác (NĐ 277). Lời s3 chỉ nêu ví dụ, có câu "danh sách chính xác cần xem văn bản gốc".
- **Hiệu lực 01/02/2027:** kiểm chứng khá, không chắc chắn tuyệt đối; nên đối chiếu khi có toàn văn.
- **"Một mức cao nhất"** (s7) chủ yếu nguồn không chính thức; có thể bỏ s7 nếu muốn chặt (lời còn ~2.480 ký tự).
- Chính sách con công nhân (s9 câu cuối): Dân trí nói "tối thiểu 160.000đ, mức cụ thể do UBND tỉnh quyết" – chỉ nguồn không chính thức nên lời không nêu số.
- Không nêu ngân sách (548,8 tỷ đồng/năm là số dự thảo), không nêu người ký.

## Ứng viên đã xem (18/12/2026), không chọn
- NĐ 442/2026 (đại học quốc gia, hiệu lực 30/01/2027): nội bộ.
- NĐ 441/2026 (sửa NĐ 320/2025 thuế TNDN): doanh nghiệp, hiệu lực mâu thuẫn (14/12?).
- QĐ 2462/QĐ-TTg (xúc tiến du lịch 2026–2035, ký 16/12): chương trình, không tác động trực tiếp.
- NĐ 402/2026 (an toàn đập, hiệu lực 20/12), TT 181/2026/TT-BQP (20/12): đã loại trước.
- NĐ 401/2026 (phạt công nghệ số, 22/12): đã có tập.
