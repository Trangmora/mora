# TT64_2025_le_phi_can_cuoc_2027 – Lệ phí căn cước 2027: hết giảm 50% từ 1/1/2027 (Thông tư 64/2025/TT-BTC, 73/2024/TT-BTC, 117/2026/TT-BTC)

**TRẠNG THÁI: đã dựng video (đêm 25/12/2026).** `luat/videos/TT64_2025_le_phi_can_cuoc_2027_vi.mp4`, 2 phút 46 giây (166 giây), 1080p, có tiếng, không nhạc. Dự kiến lên kênh 09:00 ngày 28/12/2026 (chưa sửa schedule.json, chưa đăng). Lời đọc 2.544 ký tự (14 đoạn), thu một lần ElevenLabs eleven_v3, TEMPO 1.15; kiểm scribe_v1 một lần: mọi số, ngày khớp (chỉ "VNeID" bị chép thành "VNElD", giọng đọc đúng).

**Sửa lời trước khi thu (25/12/2026):**
- op1: thêm "Chỉ còn vài ngày nữa," và "sẽ kết thúc vào" (đúng khi lên 28/12/2026).
- s5: bỏ mức 25.000/35.000 đồng (là phép tính, không phải số của văn bản) và bỏ câu "áp dụng cả trực tiếp lẫn trực tuyến" (1 nguồn). Lời mới: "chỉ phải nộp một nửa mức gốc… từ năm 2027, nếu không thuộc diện được miễn, số tiền phải nộp sẽ gấp đôi so với năm 2026."
- s9: bỏ danh sách nhóm được miễn (1 nguồn), thay bằng "một số nhóm vẫn được miễn lệ phí theo quy định riêng"; s11 vẫn khuyên hỏi Công an cấp xã.
- Hình: vxCompare mở đầu và vxBars không có cột 25.000/35.000.

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out).

## Cảnh đã dựng (scenes.js; mở đầu `vxCompare`, khác `vxBig` của tập thuốc lá)
vxCompare (op1) · badge 4 dòng (op2) · ô văn bản TT 64/2025, ban hành 30/6/2025 (s1) · vxTimeline (s2) · sơ đồ ô cấp đổi/cấp lại (s3) · vxBars 30.000/50.000/70.000 (s4–s5) · photoCard + ô NQ → TT 117/2026 (s6) · vxSteps điều kiện (s7) · ô 15/8/2026 → 28/02/2027 + stamp (s8) · vxQA (s9) · vxTodo (s10–s11) · vxDisclaimer (out).

### Cảnh dự kiến ban đầu (13/12, đã thay bằng mục trên)
- op1: `vxCompare` (['NĂM 2026','Cấp đổi: 25.000đ','Cấp lại: 35.000đ'], ['TỪ 01/01/2027','Cấp đổi: 50.000đ','Cấp lại: 70.000đ']), gạch đỏ "−50%".
- op2: tiêu đề + `badge` 4 dòng (Văn bản → Mức gốc → Ai được miễn → Bạn nên làm gì).
- s1–s2: `vxTimeline` (01/7/2025 bắt đầu giảm 50% | 31/12/2026 hết giảm | 01/01/2027 về mức gốc TT 73/2024). Thẻ "TT 64/2025/TT-BTC → TT gốc 73/2024/TT-BTC".
- s3: sơ đồ ô nối mũi tên: CẤP ĐỔI (hết hạn, hỏng, đổi thông tin) | CẤP LẠI (mất thẻ).
- s4–s5: `vxBars` ([CCCD→căn cước 30.000], [Cấp đổi 50.000], [Cấp lại 70.000], [Cấp đổi khi giảm 25.000]), tối đa 70.000.
- s6–s7: `vxSteps` ([Định danh|mức 2], [Tích hợp giấy tờ|trên VNeID], [Nộp|trực tuyến], [Miễn|lệ phí]).
- s8: `stamp` "MIỄN ĐẾN 28/02/2027" + dòng "TT 117/2026/TT-BTC".
- s9: `badge` nhóm được miễn (trẻ em, người cao tuổi, người khuyết tật, người có công).
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| TT 64/2025 giảm 50% lệ phí cấp đổi, cấp lại thẻ căn cước | 01/7/2025 – 31/12/2026 | [1][2][3][4][5][6] | 2+ chính thức (toàn văn [1][2] qua tóm tắt tìm kiếm) |
| Từ 01/01/2027 theo thông tư gốc, sửa đổi, thay thế nếu có | — | [1][2] | 2 chính thức (trích điều khoản) |
| Giảm 50% áp dụng cả nộp trực tuyến | — | [1] | Trung bình (1 chính thức qua tóm tắt); lời nói "trực tiếp lẫn trực tuyến" |
| TT 73/2024 là thông tư gốc | — | [7][8][9] | 2+ chính thức |
| Mức gốc 30.000 (CCCD→thẻ căn cước) / 50.000 (cấp đổi) / 70.000 (cấp lại) | — | [7][8][9] | 2+ chính thức |
| Mức khi giảm 25.000 / 35.000 | phép tính 50% | suy ra từ [1]+[7] | Phép tính, KHÔNG đưa lên lời/hình (25/12: lời nói "một nửa mức gốc", "gấp đôi so với 2026") |
| Cấp đổi / cấp lại là gì | thẻ hết hạn, hỏng, đổi thông tin / mất thẻ | Luật Căn cước Điều 24 (kiến thức nền) | Trung bình, diễn giải chung |
| TT 117/2026 + NQ 66.22/2026/NQ-CP: miễn lệ phí cấp đổi, cấp lại cho công dân có định danh mức 2, tích hợp giấy tờ, nộp trực tuyến | — | [10][11][12][13][14] | 2+ chính thức |
| Thời gian miễn | 15/8/2026 – 28/02/2027; từ 01/3/2027 theo thông tư gốc | [10][11][12] | 2+ chính thức |
| Nhóm được miễn theo TT 73/2024 | — | [8] (qua tóm tắt) | YẾU: 1 nguồn → lời chỉ nói "một số nhóm vẫn được miễn theo quy định riêng", không liệt kê |
| Ngày ban hành TT 64/2025 | 30/6/2025 | [20][21] | 2 nguồn (cổng Sở VHTTDL Đồng Nai, Thư viện Pháp luật) |

## Chỗ cần chủ kênh lưu ý
- **Thời lượng 2 phút 46 giây**, dài hơn khung 120–145 giây gợi ý (lời 2.544 ký tự, trong giới hạn được giao).
- "Gấp đôi so với năm 2026" đúng với cấp đổi, cấp lại (mức giảm 50%); khoản đổi CCCD sang thẻ căn cước 30.000đ chưa rõ có trong biểu giảm TT 64, lời không nói.
- Ảnh điện thoại (Unsplash) chỉ là minh họa, không phải ứng dụng VNeID.
- **Chưa đọc toàn văn** TT 64/2025, TT 73/2024, TT 117/2026 (WebFetch bị chặn); số liệu lấy qua tóm tắt tìm kiếm của các trang chính thức. Trước khi thu giọng nên mở [1] và [10] đối chiếu: biểu giảm của TT 64 có gồm khoản "đổi CCCD sang thẻ căn cước 30.000đ" không; điều kiện "tích hợp giấy tờ" cụ thể (báo nêu 5 loại nhưng liệt kê không khớp, lời chỉ nói chung).
- **Chưa thấy văn bản gia hạn** mức giảm 50% sang 2027 (tìm đến 13/12/2026). Nếu Bộ Tài chính ban hành thông tư gia hạn trước khi đăng thì phải viết lại cả tập.
- **s9 danh sách nhóm được miễn** chỉ 1 nguồn chính thức qua tóm tắt: nếu không kiểm được, rút thành "một số nhóm theo quy định vẫn được miễn lệ phí".
- TT 117/2026 có nguồn ghi hiệu lực 25/8/2026 (khác mốc áp dụng 15/8): lời dùng mốc 15/8 theo [10][11][12].
- Không phải tin trong ngày; giá trị là mốc 01/01/2027. Mức tiền nhỏ (hai mươi lăm nghìn đến bảy mươi nghìn đồng) nên tiêu đề nhấn "hết giảm 50%" và "miễn nếu làm online".
- Lời không nói "từ hôm nay".

## Ứng viên đã xem (13/12/2026), không chọn
- TT 87/2026/TT-BTC (người phụ thuộc thu nhập bình quân ≤3 triệu/tháng vẫn được giảm trừ gia cảnh 6,2 triệu/tháng): hiệu lực 01/7/2026 (cũ, ngoài khung); nguồn tìm được chủ yếu thuvienphapluat, luatvietnam, tạp chí thuế, chưa thấy nguồn chính thức trong danh sách. Có thể làm nếu tìm được baochinhphu/mof.gov.vn, gắn mùa quyết toán thuế (3/2027).
- NĐ 438/2026/NĐ-CP (CSDL di cư, ký 8/12): không tác động trực tiếp người dân.
- NĐ 396, 437/2026: đã loại trước đây. Không thấy văn bản có hiệu lực 14–16/12 ngoài TT 31/2026/TT-BXD (đã có tập), QĐ 4255/QĐ-BNNMT (thiếu nguồn chính thức), TT 158/2026/TT-BTC (đã loại).
