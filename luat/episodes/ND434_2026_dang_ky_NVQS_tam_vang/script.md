# ND434_2026_dang_ky_NVQS_tam_vang – Đăng ký nghĩa vụ quân sự tạm vắng từ 3 tháng, làm trực tuyến (Nghị định 434/2026/NĐ-CP)

**TRẠNG THÁI: đã dựng video (28/12/2026).** Lên kênh 09:00 ngày 06/01/2027 (chưa xếp vào schedule.json, chưa đăng). Video `luat/videos/ND434_2026_dang_ky_NVQS_tam_vang_vi.mp4`, 159,9 giây (khoảng nghỉ giữa đoạn 0,27 giây bằng regap.py để dưới 160 giây), 1080p có tiếng, không nhạc. Đã tải R2: luat/ND434_2026_dang_ky_NVQS_tam_vang_vi.mp4. Lời đọc 2.593 ký tự (14 đoạn), thu một lần ElevenLabs (giọng ywBZEqUhld86Jeajq94o, eleven_v3, TEMPO 1.15), kiểm scribe_v1: mọi con số, ngày tháng đúng.

**Sửa lời trước khi thu (28/12/2026):**
- s6: "Điểm mới thứ ba: tạm vắng." → "Về tạm vắng:" (chưa xác nhận mốc 3 tháng là điểm mới so với NĐ 13/2016).
- s8: "Điểm mới thứ tư:" → "Ngoài ra, theo nghị định," (không gọi là điểm mới).
- Mốc 5 ngày và 1 ngày làm việc nói kèm "theo nghị định": op1 ("Theo nghị định, khi trở về..."), s5 ("Theo nghị định, khi đến nơi mới, trong năm ngày làm việc..."), s7 ("Theo nghị định, Ban Chỉ huy..."), s8. Trên hình: ghi "theo nghị định" ở cảnh mở đầu, s4–s5, s7, s8.
- Rút gọn cho vừa 2.600 ký tự: s2 "Người đã đăng ký" → "Người đăng ký"; s5 bỏ "thời hạn"; s7 bỏ ", trực tuyến hoặc trực tiếp" ở cuối; s8 "bổ sung và cập nhật" → "bổ sung, cập nhật".
- Lời không có "hôm nay", "vừa".

**Vì sao chọn:** khung 08–14/12/2026 không có văn bản mới đời thường đạt chuẩn (NĐ 396/2026 hiệu lực 12/12 là khí nhà kính, đã loại; không thấy văn bản ban hành 08–11/12 tác động trực tiếp người dân). NĐ 434/2026 là ứng viên được nhật ký 10/12 đề xuất; nay đủ ≥2 nguồn chính thức độc lập (vietnamplus.vn, nhandan.vn, vtv.vn, phapluat.gov.vn, vov.vn, baochinhphu.vn; thêm QĐND qua Baomoi). Tác động trực tiếp: thủ tục, nghĩa vụ, thời hạn của công dân đã đăng ký nghĩa vụ quân sự. Chưa có tập, chưa có trong schedule.json.

**Ngày nên lên:** hiệu lực 04/12 đã qua, báo đưa tin 08–09/12, nên không còn là tin trong ngày. Có giọng sau 25/12 thì xếp `next-slot`. Nếu chủ kênh muốn hợp thời điểm: cuối tháng 12/2026 – tháng 1/2027, trước Tết Nguyên đán (nhiều người về quê hoặc đi làm xa), đổi chỗ một video thường. Lời không dùng "vừa", "hôm nay", nên lên ngày nào cũng đúng.

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out).

## Cảnh đã dựng (mở đầu `vxBig` "3 tháng", khác `vxQA` của tập NQ63 ngày 05/01/2027; kiểu: vxBig, ô chọn mục, vxTimeline, sơ đồ ô nối mũi tên, vxCompare, vxSteps, thẻ ảnh, con dấu, vxTodo, vxDisclaimer)
Bản dựng thực tế khác dự kiến chút: s1 timeline 2 mốc (04/12/2026 hiệu lực → sửa NĐ 13/2016); s6 là thẻ ảnh vali + 3 ô nối mũi tên; s7 timeline 3 mốc (Khi đi → 1 ngày làm việc → 5 ngày làm việc); s8 sơ đồ ô + con dấu "TRONG 1 NGÀY LÀM VIỆC". Dự kiến ban đầu:
- op1: `vxBig` 'TẠM VẮNG TỪ' → '3 tháng', chú thích 'phải đăng ký · làm trực tuyến · về thì đăng ký lại trong 5 ngày làm việc'.
- op2: tiêu đề + `badge` 4 dòng (Văn bản → Hồ sơ lần đầu → Chuyển nơi ở, tạm vắng → Bạn nên làm gì).
- s1: `vxTimeline` (2016: NĐ 13/2016 → 2026: NĐ 434/2026/NĐ-CP sửa 6 nghị định → 04/12/2026 hiệu lực).
- s2: sơ đồ ô nối mũi tên: Công dân → Ban Chỉ huy quân sự cấp xã → Giấy chứng nhận đăng ký NVQS.
- s3: `vxCompare` (TRƯỚC: Phiếu tự khai sức khỏe + bản chụp căn cước | TỪ 04/12/2026: chỉ Phiếu tự khai sức khỏe), gạch đỏ dòng căn cước.
- s4–s5: `vxSteps` ([Chuyển đi|trực tuyến hoặc tại xã], [Bỏ giấy giới thiệu|di chuyển, xác nhận cư trú], [Đến nơi mới], [Đăng ký chuyển đến|trong 5 ngày làm việc]).
- s6–s7: `vxTimeline` (Đi khỏi ≥3 tháng: đăng ký tạm vắng → Xã xử lý: 1 ngày làm việc → Trở về: đăng ký lại trong 5 ngày làm việc).
- s8: `stamp` "ĐĂNG KÝ BỔ SUNG: 1 NGÀY LÀM VIỆC".
- s9: sơ đồ ô ví dụ (Quê → đi làm tỉnh khác 6 tháng → về quê), mỗi mũi tên ghi việc phải làm.
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Số hiệu, phạm vi | NĐ 434/2026/NĐ-CP sửa, bổ sung 6 nghị định quân sự, quốc phòng; có sửa NĐ 13/2016 | [1][2][4][14], [9] | 2+ chính thức |
| Hiệu lực | 04/12/2026 | [1][4], [13][14] | 2+ chính thức |
| Ngày ký, người ký | chưa rõ ngày; tóm tắt nói Phó Thủ tướng Phan Văn Giang ký | 1 tóm tắt | YẾU: lời KHÔNG nêu |
| Lần đầu: bỏ bản chụp căn cước, chỉ nộp Phiếu tự khai sức khỏe | — | [4][3], [1] | 2+ chính thức |
| Chuyển đi: trực tuyến hoặc trực tiếp tại BCHQS cấp xã; bỏ Giấy giới thiệu di chuyển và giấy xác nhận cư trú công an xã | — | [1][2], [10][12] | 2 chính thức (qua tóm tắt) |
| Chuyển đến: 5 ngày làm việc kể từ ngày đến nơi mới | — | [1][2], [12] | Trung bình: tóm tắt không xác nhận nguyên văn VietnamPlus |
| Tạm vắng: đi khỏi ≥3 tháng phải đăng ký, trực tuyến hoặc trực tiếp | — | [1][8], [9][14] | 2 chính thức |
| Xã làm thủ tục tạm vắng trong 1 ngày làm việc; về thì đăng ký lại trong 5 ngày làm việc | — | [1][8], [9] | Trung bình |
| Đăng ký bổ sung: xã xử lý, cập nhật trong 1 ngày làm việc | — | [1] (qua tóm tắt), [3] | Trung bình |
| Khái niệm đăng ký NVQS, Giấy chứng nhận (s2) | kiến thức nền, Luật NVQS 2015 | — | Nền, không có con số |

## Chỗ cần chủ kênh lưu ý
- **Chỗ yếu còn lại sau khi dựng:** s3, s4 vẫn gọi "Điểm mới thứ nhất / thứ hai" (bỏ giấy tờ, làm trực tuyến: báo đều nói là mới). Mốc 5 ngày, 1 ngày làm việc vẫn chỉ ở mức Trung bình (qua tóm tắt báo), đã nói "theo nghị định". Ngày ký chưa rõ: hình ghi "Chính phủ ban hành năm 2026".
- **Chưa đọc toàn văn NĐ 434/2026** (WebFetch bị chặn); mọi chi tiết lấy từ tóm tắt tìm kiếm của các bài báo. Trước khi thu giọng nên đối chiếu Điều sửa NĐ 13/2016 trên vbpl.vn hoặc congbao.chinhphu.vn, nhất là mốc 5 ngày làm việc (chuyển đến, đăng ký lại sau tạm vắng) và 1 ngày làm việc (s7, s8).
- **Ngày ký và người ký chưa rõ:** lời và hình chỉ ghi "Ban hành: 2026, hiệu lực 04/12/2026".
- **Không đưa vào:** mức phạt khi không đăng ký tạm vắng hoặc chuyển đến (chưa có nguồn gắn với NĐ 434); "lệnh gọi đăng ký trước 5 ngày làm việc" (1 tóm tắt); công dân có 5 ngày làm việc để đăng ký bổ sung (1 tóm tắt); kênh nộp trực tuyến cụ thể (Cổng Dịch vụ công hay VNeID: chưa nguồn nào nói rõ), nên s8 và s11 khuyên hỏi BCHQS cấp xã.
- **Chưa rõ điểm nào thật sự mới so với NĐ 13/2016 cũ:** mốc 3 tháng tạm vắng có thể đã có từ trước; điểm mới chắc chắn là hình thức trực tuyến và bỏ giấy tờ. Op1 nói "kể từ ngày bốn tháng mười hai năm 2026, việc này làm được trực tuyến" là an toàn; nếu toàn văn cho thấy mốc 3 tháng hay 5 ngày đã có từ trước thì s6, s7 nên bỏ chữ "Điểm mới thứ ba" thành "Về tạm vắng".
- Đề tài quốc phòng nhưng chỉ là thủ tục hành chính, không nhạy cảm chính trị; không dùng ảnh quân nhân.

## Ứng viên đã xem (08–14/12/2026), không chọn
- TT 92/2026/TT-BGDĐT (công nhận chứng chỉ, ký 30/10, hiệu lực 15/12; nộp trực tuyến Cổng Dịch vụ công, xử lý 40 ngày làm việc): không có nguồn chính thức trong danh sách (chỉ luatvietnam, kenh14, cafef, giaoducthoidai, lsvn, hcmus); tác động người học gián tiếp (chủ yếu tổ chức cấp chứng chỉ xin công nhận). Có thể làm nếu tìm được moet.gov.vn + 1 nguồn chính thức nữa, nên lên 15/12.
- NĐ 396/2026 (12/12, khí nhà kính): không đời thường, đã loại trước.
- NĐ 402/2026 (20/12, an toàn đập), NĐ 401/2026 (đã có tập): bỏ qua.
- Không thấy nghị định ban hành 08–11/12/2026 có tác động trực tiếp người dân trong kết quả tìm kiếm.
