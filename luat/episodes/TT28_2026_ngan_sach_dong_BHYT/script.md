# TT28_2026_ngan_sach_dong_BHYT – Thông tư 28/2026/TT-BNV: 6 nhóm đối tượng được ngân sách nhà nước đóng bảo hiểm y tế từ 1/1/2027

**TRẠNG THÁI: chờ giọng.** Viết lời ngày 02/12/2026. ElevenLabs hết ký tự (đặt lại 25/12/2026) nên chưa thu giọng, chưa có keys.json, subs.json, scenes.js, video. Lời đọc 2.590 ký tự (14 đoạn), dự kiến khoảng 2 phút 15 – 2 phút 30 giây ở TEMPO 1.15.

**Ngày nên lên:** 01/01/2027 lúc 09:00 (đúng ngày hiệu lực, `"trend": true` hoặc giữ chỗ ngày đó, rồi `reflow --from 2027-01-01`). Nếu ngày này đã có tập khác về văn bản cùng hiệu lực 1/1/2027 (NĐ 399 lương tối thiểu, NĐ 248 livestream, Luật 05/2026 trợ giúp pháp lý, Luật Công chứng…) thì xếp `next-slot` sau 25/12; lời mở đầu viết "có hiệu lực từ ngày một tháng một năm 2027" (không dùng "từ hôm nay") nên lên trước hay sau đều đúng.

**Lưu ý khung ngày:** thông tư ký 23/10/2026, hiệu lực 01/01/2027 — ngoài khung "ban hành/hiệu lực 29/11–05/12", dùng theo phương án dự phòng "hiệu lực 01/01/2027". Trong khung chỉ thấy NĐ 427/2026 (chủ sở hữu hưởng lợi, rửa tiền, không đời thường), NĐ 432/2026 (kho tiền NHNN), NĐ 429/2026 (tổ chức Bộ Xây dựng), Chỉ thị 40/CT-TTg (kích cầu, không phải quy định cho người dân).

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out).

## Cảnh dự kiến (7 kiểu; mở đầu vxBig, khác vxQA của ND395)
- op1: `vxBig` nhãn "NGÂN SÁCH NHÀ NƯỚC ĐÓNG BHYT", số "6" nhóm (màu xanh lá), chú thích "từ 1/1/2027".
- op2: tiêu đề + 3 ô nối mũi tên (Thông tư nào → Nhóm nào → Gia đình kiểm tra gì).
- s1: `vxTimeline` (23/10/2026 ký → 01/01/2027 hiệu lực) + ô tên văn bản "Thông tư 28/2026/TT-BNV – Bộ Nội vụ".
- s2: sơ đồ ô: Ngân sách nhà nước → (trả tiền đóng) → Thẻ BHYT → Khám chữa bệnh; `icon()` thẻ.
- s3: hai ô "Xác định ai thuộc diện" | "Lập danh sách cấp thẻ" + 3 ô nhóm (người có công, tham gia kháng chiến, địa bàn đặc thù).
- s4–s5: `badge` danh sách số: 1. Người phục vụ người có công ở gia đình; … Cựu chiến binh; các dòng còn lại để "…" (chưa đủ nguồn từng nhóm — KHÔNG ghi số thứ tự "nhóm 4" cho cựu chiến binh).
- s6: sơ đồ một người → nhiều diện → mũi tên vào ô "MỨC HƯỞNG CAO NHẤT" (`stamp` "1 NGƯỜI = 1 ĐỐI TƯỢNG").
- s7: `vxSteps` (Lập danh sách → Đối chiếu CSDL dân cư → Phê duyệt → Cấp thẻ).
- s8: `vxCompare` (TT 30/2019/TT-BLĐTBXH: bãi bỏ | TT 28/2026: áp dụng; dòng phụ "danh sách cũ vẫn dùng cấp thẻ").
- s9: `stamp` "KHÔNG MẶC NHIÊN" + ô "Thân nhân người có công: xét theo điều kiện từng nhóm".
- s10–s11: `vxTodo` (4 ý). out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Số hiệu, cơ quan, tên | TT 28/2026/TT-BNV, Bộ Nội vụ, hướng dẫn xác định, lập danh sách đối tượng tham gia BHYT thuộc phạm vi quản lý của Bộ Nội vụ | Nhân Dân, thuvienphapluat, Sức khỏe & Đời sống | 1 chính thức + 2 nguồn |
| Ngày ký | 23/10/2026 | báo tổng hợp, thuvienphapluat (theo kết quả tìm) | 2 nguồn không chính thức, VỪA |
| Hiệu lực | 01/01/2027 | Nhân Dân, Sức khỏe & Đời sống, Thanh tra, thuvienphapluat | 2+ nguồn, có chính thức |
| 6 nhóm được NSNN đóng BHYT | 6 | Sức khỏe & Đời sống, Gia đình & Xã hội, Thanh tra, Người Đưa Tin | 2+ nguồn không chính thức |
| Nhóm gắn với người có công, người tham gia kháng chiến, địa bàn đặc thù | — | các bài tổng hợp | 2 nguồn, YẾU về phân loại |
| Nhóm đầu: người phục vụ người có công sống ở gia đình (Bà mẹ VNAH, thương binh, bệnh binh…) | — | 1–2 bài tổng hợp | YẾU → lời đọc nói "theo báo chí" |
| Cựu chiến binh là một nhóm | — | 2 bài tổng hợp | VỪA |
| Một người một thông tin đối tượng; nhiều diện thì theo mức hưởng cao nhất | — | Nhân Dân (bài hướng dẫn), các bài tổng hợp | 2 nguồn |
| Đối chiếu CSDL quốc gia về dân cư trước khi phê duyệt | — | Nhân Dân, các bài tổng hợp | 2 nguồn |
| Bãi bỏ TT 30/2019/TT-BLĐTBXH (26/12/2019); danh sách cũ còn giá trị cấp thẻ | — | các bài tổng hợp, thuvienphapluat | 2 nguồn |
| Thân nhân người có công không mặc nhiên được NSNN đóng | — | 1 bài tổng hợp | YẾU (lời đọc nói "mỗi nhóm có điều kiện riêng") |

## Chỗ cần chủ kênh lưu ý
- **Chưa đọc toàn văn** (WebFetch bị chặn). Nguồn chính thức (Nhân Dân) mới chắc chắn xác nhận số hiệu, cơ quan, hiệu lực, nội dung chung; danh sách ĐỦ 6 nhóm chưa tìm thấy ở nguồn nào trong kết quả tìm. Phải mở toàn văn trên vbpl.vn / congbao.chinhphu.vn và kiểm s3–s5, s8, s9 trước khi thu giọng; nếu có đủ 6 nhóm, nên viết lại s4–s5 kể đủ 6 nhóm (video sẽ hay hơn nhiều).
- **Ngày ký 23/10/2026** chưa thấy ở nguồn chính thức; nếu không xác minh được, sửa s1 thành "ban hành tháng mười năm 2026".
- **Có thể hiểu sai là "quyền lợi mới":** báo đưa tít "tin vui", nhưng thông tư chủ yếu hướng dẫn xác định, lập danh sách; chưa rõ có nhóm nào MỚI được NSNN đóng so với TT 30/2019 không. Lời đọc tránh nói "thêm" hay "mới được"; tiêu đề dùng "Ai được Nhà nước đóng", không dùng "tin vui".
- s3 "địa bàn đặc thù" lấy từ tóm tắt bài báo, chưa rõ cụ thể (xã đảo, đặc khu…) nên không nêu ví dụ.
- s10–s11 là lời khuyên chung (kiểm tra thẻ, thông tin khớp căn cước, hỏi UBND cấp xã), không phải nghĩa vụ trong thông tư. "UBND cấp xã" chưa xác minh là nơi lập danh sách theo thông tư — nếu toàn văn nói khác, sửa s11.
- Chủ đề người có công, cựu chiến binh: giữ giọng trung lập, không bình luận chính sách.
- Ứng viên tốt hơn nếu được nới khung: Luật sửa đổi 6 luật y tế (thông qua 21/11/2026, 473/481, hiệu lực 01/3/2027) – cấm bán thuốc qua livestream, BHYT 100% ở cơ sở khám chữa bệnh ban đầu.
