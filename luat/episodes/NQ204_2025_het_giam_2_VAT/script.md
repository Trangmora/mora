# NQ204_2025_het_giam_2_VAT – Thuế GTGT trở lại 10% từ 01/01/2027: hết giảm 2%, không gia hạn (Nghị quyết 204/2025/QH15; Công văn 20931/BTC-CST)

**TRẠNG THÁI: đã dựng (27/12/2026 sáng), chờ chủ kênh duyệt.** Video `luat/videos/NQ204_2025_het_giam_2_VAT_vi.mp4` (1080p, có tiếng, không nhạc), đã tải R2 `luat/NQ204_2025_het_giam_2_VAT_vi.mp4`. Lời đọc 2.474 ký tự (14 đoạn), giọng ywBZEqUhld86Jeajq94o, eleven_v3, TEMPO 1.15, thu một lần, scribe_v1 kiểm khớp toàn bộ số (204, 20931, 22/12/2026, 108.000, 110.000, 2.000). Chưa sửa schedule.json, chưa đăng, chưa commit.

**Dự kiến đăng:** 27/12/2026 (tin nóng 26/12). Lời không dùng "hôm nay", đúng cho mọi ngày trước 01/01/2027 (op1 "Chỉ còn vài ngày nữa…"). Nếu lên sau 01/01/2027 phải sửa op1.

**Sửa lời khi dựng (27/12/2026):**
- op1: mở bằng "Chỉ còn vài ngày nữa, chính sách giảm 2%… sẽ kết thúc vào ngày 31/12/2026 và không được gia hạn. Từ ngày 1/1/2027, nhiều hàng hóa, dịch vụ sẽ trở lại mức thuế 10%." (đổi thứ tự câu cho hợp đăng trước 1/1/2027).
- s9: bỏ "giảm 20% mức tỷ lệ" (1 nguồn), dùng câu thay thế: "Còn hộ kinh doanh, cá nhân kinh doanh thì sao? Hộ kinh doanh, cá nhân kinh doanh cũng thôi được hưởng mức giảm theo nghị quyết này từ năm 2027." publish.json đổi bullet tương ứng.
- Ví dụ 108.000 → 110.000đ giữ chữ "Ví dụ"; trên hình ghi "VÍ DỤ", nguồn "Phép tính minh họa".
- Thêm ngày Quốc hội thông qua NQ 204: 17/6/2025 (Nhân Dân [7], LSVN [15], Cổng HCC Nghệ An [16]) lên hình.

**Vì sao chọn:** trend_log 20/12 ghi THEO DÕI 26–30/12 hết giảm 2% VAT. Ngày 26/12/2026 Báo Chính phủ, VTV, VietnamPlus, Nhân Dân đồng loạt đưa tin Bộ Tài chính (Công văn 20931/BTC-CST, 22/12/2026) không gia hạn. Tác động mọi người mua hàng và hộ kinh doanh. Chưa có tập, chưa có trong schedule.json (đã grep "GTGT", "VAT", "204/2025").

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out).

## Cảnh đã dựng
vxCompare (8% → 10%) + stamp KHÔNG GIA HẠN · badge 4 ý · ô văn bản NQ 204/2025/QH15 (17/6/2025, 10%→8%) · sơ đồ ô + mũi tên (10% được giảm / 5%, không chịu thuế) · lưới 6 ô nhóm loại trừ · vxQA (Công văn 20931/BTC-CST) · vxTimeline · photoCard siêu thị + 2 ô lý do · vxBars ví dụ 100.000/108.000/110.000 · vxBig +2.000đ · photoCard hóa đơn + ô hộ kinh doanh · vxTodo 4 ý · vxDisclaimer.

## Cảnh dự kiến (bản viết lời, đã thay bằng "Cảnh đã dựng")
- op1: `vxCompare` (['ĐẾN 31/12/2026','Thuế GTGT 8%'], ['TỪ 01/01/2027','Thuế GTGT 10%']), stamp "KHÔNG GIA HẠN".
- op2: `badge` 4 dòng (Văn bản → Hàng nào → Giá ra sao → Bạn nên làm gì).
- s1: ô văn bản "NQ 204/2025/QH15" + `vxTimeline` (01/7/2025 giảm 10%→8% | 31/12/2026 hết | 01/01/2027 về 10%).
- s2–s3: sơ đồ ô: ĐƯỢC GIẢM (nhóm 10%) | KHÔNG GIẢM (5%, không chịu thuế; 6 nhóm loại trừ).
- s4–s6: ô "Công văn 20931/BTC-CST · 22/12/2026" → "Trở lại 10%"; dòng "Hết thời hạn, không phải tăng thuế mới".
- s7–s8: `vxBars` (108.000đ năm 2026 | 110.000đ từ 2027), chú thích "Ví dụ, giá trước thuế 100.000đ".
- s9: (đã bỏ con số 20%) ô "Từ năm 2027: thôi được hưởng mức giảm theo NQ 204/2025/QH15".
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| NQ 204/2025/QH15 giảm 2% thuế GTGT (10% → 8%) | 01/7/2025 – 31/12/2026 | [1][2][3][4][7][8] | 2+ chính thức |
| Quốc hội thông qua NQ 204/2025/QH15 | 17/6/2025 | [7][15][16] | 2+ chính thức |
| Không gia hạn sang 2027; từ 01/01/2027 trở lại 10% | — | [1][2][3][4][5] | 2+ chính thức (tin 26/12/2026) |
| Công văn 20931/BTC-CST ngày 22/12/2026 trả lời kiến nghị (EuroCham) | — | [2][11][14], [1] | 2 chính thức qua tóm tắt tìm kiếm; lời không nêu tên EuroCham |
| "Hết thời hạn Quốc hội quyết, không phải chính sách tăng thuế mới" | — | [1][3] | 2 chính thức |
| 6 nhóm không được giảm (viễn thông; tài chính–ngân hàng–chứng khoán–bảo hiểm; BĐS; kim loại; khoáng sản trừ than; TTĐB trừ xăng) | — | [3] (+ nội dung NQ 204/NĐ 174/2025) | TRUNG BÌNH: rõ ở [3]; danh sách đầy đủ trong NĐ 174/2025 có thêm chi tiết (phụ lục), lời chỉ nêu tên nhóm |
| Chỉ áp dụng cho nhóm chịu 10%; hàng 5%, không chịu thuế không thuộc diện | — | suy từ nội dung NQ 204 (10% → 8%) | Trung bình, diễn giải |
| Ví dụ 108.000 → 110.000đ, "khoảng 2.000đ mỗi 100.000đ" | phép tính | tự tính | Phép tính minh họa, lời nói rõ "ví dụ", "nếu người bán tính đủ thuế" |
| Hộ, cá nhân kinh doanh theo tỷ lệ % được giảm 20% mức tỷ lệ | năm 2026 | [9] | YẾU: 1 nguồn. ĐÃ BỎ khỏi lời và hình; s9 chỉ nói hộ, cá nhân kinh doanh thôi được hưởng mức giảm theo NQ từ 2027 |

## Chỗ yếu, chủ kênh cần lưu ý
- **Chưa đọc toàn văn** Công văn 20931/BTC-CST và NQ 204/2025 (WebFetch bị chặn); số liệu qua tóm tắt tìm kiếm của báo chính thống.
- **s9 hộ kinh doanh:** đã dùng câu thay thế (không nêu con số 20%). Câu vẫn dựa vào suy luận NQ hết hiệu lực thì mọi mức giảm theo NQ (kể cả cho hộ kinh doanh) cũng hết.
- **s11 "sát giao thời năm"**: không nêu quy tắc thời điểm xác định thuế (giao hàng hay xuất hóa đơn), chỉ khuyên hỏi cơ quan thuế, vì chưa có nguồn chính thức cho giai đoạn chuyển tiếp.
- **Xăng dầu:** báo nêu dự thảo Chính phủ kéo dài ưu đãi thuế nhập khẩu, thuế bảo vệ môi trường với xăng dầu đến 31/3/2027 và khôi phục thu GTGT với xăng dầu, nhiên liệu bay (Nhân Dân, ĐS&PL). Là DỰ THẢO, lời không nói. Nếu có nghị định chính thức trước ngày đăng, cân nhắc thêm một câu hoặc làm tập riêng.
- **Rủi ro thay đổi:** nếu trước 01/01/2027 Quốc hội/UBTVQH/Chính phủ ra văn bản gia hạn bất ngờ thì phải viết lại cả tập. Tìm đến sáng 27/12/2026: không có, Bộ Tài chính đã trả lời không gia hạn.
- Tiêu đề dùng "VAT" cho dễ tìm; lời đọc dùng "thuế giá trị gia tăng".
