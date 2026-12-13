# LuatTTDB_2027_thue_tuyet_doi_thuoc_la – Thuế tuyệt đối với thuốc lá từ 01/01/2027: thêm 2.000 đồng/bao (Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15)

**TRẠNG THÁI: chờ giọng.** Viết lời sáng 14/12/2026. ElevenLabs hết ký tự (đặt lại 25/12/2026) nên chưa thu giọng, chưa có keys.json, subs.json, scenes.js, video. Lời đọc 2.590 ký tự (14 đoạn), dự kiến khoảng 2 phút 10 – 2 phút 20 giây ở TEMPO 1.15.

**Vì sao chọn:** khung 11–17/12/2026 không có văn bản đời thường mới đạt chuẩn (chỉ NĐ 396 hiệu lực 12/12, TT 92, 158, 159/2026, TT 31/2026: đã có tập hoặc đã loại). Mốc 01/01/2027 của thuế tuyệt đối thuốc lá tác động trực tiếp người hút thuốc và người bán lẻ, có ≥2 nguồn chính thức độc lập (nhandan.vn [1][7], VTV [2], xaydungchinhsach/daibieunhandan [3][4]). Cùng luật với tập `LuatTTDB_2027_thue_nuoc_ngot_co_duong` nhưng khác vấn đề (khi xếp lịch cần `--allow-same-law`).

**Ngày nên lên:** 26–27/12/2026 09:00 (sau khi có giọng 25/12, TRƯỚC mốc 01/01/2027). Tránh sát tập nước ngọt có đường (đề xuất 30–31/12, cùng luật) và tập cấm bán thuốc lá qua mạng (lịch 30/12), TT64 lệ phí căn cước (đề xuất 26–31/12): chủ kênh chọn đổi chỗ một video thường. Nếu lên sau 01/01/2027 thì lời vẫn dùng được (không có "từ hôm nay"); chỉ đổi op1 thành "Từ ngày một tháng một năm 2027, mỗi bao… đã phải chịu thêm…".

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out).

## Cảnh dự kiến (7 kiểu; mở đầu bằng `vxBig`, KHÁC `vxCompare` của TT64)
- op1: `vxBig(t0, 'THUẾ TUYỆT ĐỐI TỪ 01/01/2027', '2.000 đồng', 'mỗi bao thuốc lá điếu')`, gạch chân đỏ.
- op2: tiêu đề + `badge` 4 dòng (Văn bản → Thuế tuyệt đối là gì → Lộ trình 2027–2031 → Bạn nên làm gì).
- s1–s2: `vxTimeline` (14/6/2025 Quốc hội|thông qua · 01/01/2026 Luật có|hiệu lực · 01/01/2027 Thuế tuyệt đối|bắt đầu · 2031 10.000đ|mỗi bao). Thẻ "Luật số 66/2025/QH15 · 448/454 đại biểu tán thành".
- s3: sơ đồ ô nối mũi tên: Cơ sở sản xuất, nhập khẩu → nộp thuế → tính vào giá bán → người mua.
- s4–s5: `vxCompare` (['ĐẾN HẾT 2026','Thuế tỷ lệ 75%'], ['TỪ 01/01/2027','75% + 2.000đ/bao','= thuế hỗn hợp']).
- s6: `vxBars` ([2027, 2.000], [2031, 10.000], mới) – CHỈ 2 cột có ≥2 nguồn chính thức; nếu chủ kênh kiểm được toàn văn Điều 8 thì thêm 2028–2030 (4.000/6.000/8.000).
- s7: `stamp` "BAO 20 ĐIẾU" + dòng "bao khác: quy đổi theo hướng dẫn của Chính phủ".
- s8: `vxQA('Giá thuốc lá có tăng không?', 'Luật không quy định giá bán lẻ', 'thuế thường được tính vào giá')`.
- s9: `photoCard` (ảnh bao thuốc không nhãn hiệu) hoặc `icon` + 2 ô: hạn chế sử dụng | nguy cơ thuốc lá lậu.
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Số hiệu luật | 66/2025/QH15 | [1][5][7] | 2+ chính thức (qua tóm tắt tìm kiếm) |
| Quốc hội thông qua | 14/6/2025, 448/454 đại biểu tán thành | [3][4] | 2 chính thức |
| Luật có hiệu lực | 01/01/2026 | [3][5][7] | 2+ chính thức |
| Thuốc lá giữ 75%, thêm thuế tuyệt đối (hỗn hợp) | — | [1][2] | 2 chính thức |
| Thuế tuyệt đối bắt đầu 01/01/2027, 2.000 đồng/bao | 2.000 | [1][2] (+[11][12]) | 2 chính thức; con số 2.000 thấy rõ ở tóm tắt [1]/[2] và nguồn khác |
| Năm 2031: 10.000 đồng/bao | 10.000 | [1][2] (+[11]) | 2 chính thức |
| Mức 2028–2030 (4.000/6.000/8.000) | — | [11][12] | YẾU: không nguồn chính thức → KHÔNG đưa vào lời |
| Bao 20 điếu; bao khác quy đổi theo hướng dẫn Chính phủ | — | [12][13] | YẾU: chỉ nguồn không chính thức (trích toàn văn) |
| Xì gà, thuốc lá khác có mức tuyệt đối riêng | — | tóm tắt tìm kiếm (xì gà 20.000đ/điếu 2027 → 100.000đ 2031) | YẾU: 1 nguồn chưa rõ; lời chỉ nói chung, không nêu số |
| Lộ trình bắt đầu 2027 do UBTVQH chỉnh lý | — | [8] | 1 chính thức; lời chỉ nói "theo lộ trình, bắt đầu từ 2027" |
| Mục tiêu giảm gánh nặng bệnh tật; nguy cơ thuốc lá lậu | — | [1][9] | 2 chính thức |
| Thuế TTĐB thường tính vào giá; luật không quy định giá bán lẻ | — | kiến thức nền | Trung bình, diễn giải chung |

## Chỗ cần chủ kênh lưu ý
- **Chưa đọc toàn văn** Luật 66/2025 (WebFetch bị chặn). Trước khi thu giọng nên mở Điều 8 trên vbpl.vn hoặc [5] để kiểm: mốc 2.000đ áp dụng đúng từ 01/01/2027; đơn vị là bao 20 điếu; mức 2028–2030.
- **Chưa thấy văn bản sửa đổi, lùi lộ trình** thuế tuyệt đối thuốc lá (tìm đến 14/12/2026). Nếu Quốc hội/Chính phủ có điều chỉnh trước khi đăng thì phải viết lại.
- Bản dự thảo cũ ([10]) có mốc 10.000đ năm 2030; lời dùng mốc 2031 theo luật đã ban hành [2].
- s7 (quy đổi bao khác 20 điếu, xì gà) nguồn yếu: nếu không kiểm được thì rút còn "Mức tính theo bao hai mươi điếu" hoặc bỏ cả đoạn.
- Cùng luật với tập nước ngọt có đường: không đặt hai tập liền nhau; mô tả có thể dẫn chéo.
- Không đưa dự báo Vinataba "sản lượng giảm 30–50%" (1 nguồn).
- Lời không nói "từ hôm nay"; không nêu nhãn hiệu thuốc lá.

## Ứng viên đã xem (14/12/2026), không chọn
- Hết giảm 2% thuế GTGT từ 01/01/2027 (NQ 204/2025/QH15 hết hạn 31/12/2026): chỉ thấy nguồn không chính thức (thuvienphapluat, cafef, công ty luật); còn khả năng gia hạn → chờ.
- Thuế TTĐB bia, rượu ≥20 độ lên 70% từ 01/01/2027 (cùng Luật 66/2025): lộ trình 65→70→…→90% chỉ có nguồn không chính thức cho từng năm; thuế đánh vào giá xuất xưởng, tác động người dân gián tiếp hơn. Có thể làm tập sau nếu có nguồn chính thức.
- Lương hưu, trợ cấp BHXH 2027: chưa có văn bản ấn định mức/thời điểm (NQ 48/2026 bị loại trừ).
- Trợ cấp thất nghiệp, đóng BHXH tăng theo lương tối thiểu 01/01/2027: trùng ND 399/2026.
- Vị trí việc làm khu vực công 01/01/2027: không tác động trực tiếp người dân.
- Khung 11–17/12: NĐ 396/2026 (12/12, đã loại), TT 92, 158, 159/2026, TT 31/2026 (đã có tập hoặc đã loại), NĐ 402/2026 (20/12, an toàn đập).
