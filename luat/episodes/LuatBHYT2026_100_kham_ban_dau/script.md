# LuatBHYT2026_100_kham_ban_dau – BHYT thanh toán 100% chi phí khám, chữa bệnh ở cấp khám, chữa bệnh ban đầu (Luật sửa đổi 6 luật y tế)

**TRẠNG THÁI: chờ giọng.** Viết lời sáng 05/12/2026. ElevenLabs hết ký tự (đặt lại 25/12/2026) nên chưa thu giọng, chưa có keys.json, subs.json, scenes.js, video. Lời đọc 2.394 ký tự (14 đoạn), dự kiến khoảng 2 phút 5 – 2 phút 20 giây ở TEMPO 1.15.

**Đây là tập dự phòng:** trong khung 02–08/12/2026 không có văn bản đời thường đạt chuẩn (xem cuối file).

**Ngày nên lên:** video thường, xếp `next-slot` khi có giọng (sau 25/12/2026), trước 01/3/2027; tốt nhất tháng 01–02/2027. Cùng văn bản với tập `LuatDuoc2026_cam_livestream_ban_thuoc` → khi xếp lịch cần `--allow-same-law` và để cách tập đó ít nhất 5–7 ngày. Lời không dùng "hôm nay", "vừa"; còn đúng sau ngày hiệu lực. Không cần `trend: true`.

## Lời đọc
Xem `script.json` (op1, op2, s1–s11, out).

## Cảnh dự kiến (6 kiểu; mở đầu bằng `vxQA`, KHÁC `photoCard` + `vxBig` của QD2368)
- op1: `vxQA` "Khám ở trạm y tế gần nhà, có thẻ BHYT, phải trả bao nhiêu?" → đáp "Quỹ BHYT trả 100%" (xanh lá) dòng phụ "tại cấp khám, chữa bệnh ban đầu".
- op2: tiêu đề + 5 dòng `badge` (Văn bản nào → Cấp ban đầu là gì → Ai được hưởng → Khác gì hiện nay → Bạn nên làm gì).
- s1: `vxTimeline` (21/11/2026 Quốc hội thông qua → 01/3/2027 hiệu lực → 01/7/2027 một số quy định). Thẻ tên luật + "Số hiệu: chờ công bố chính thức".
- s2–s3: sơ đồ ô nối mũi tên: ô "Cấp ban đầu" → 4 ô `icon()` (Trạm y tế / Y học gia đình / Phòng khám quân dân y / Cơ sở khác theo quy định).
- s4: `vxBig` "100%" (xanh lá) chú thích "chi phí trong phạm vi được hưởng".
- s5: `vxSteps` điều kiện: Thẻ BHYT còn hạn → Đúng thủ tục → Cơ sở cấp ban đầu có hợp đồng BHYT.
- s6: `stamp` "TRONG PHẠM VI ĐƯỢC HƯỞNG" + gạch đỏ "miễn phí mọi khoản".
- s7–s8: `vxCompare` (HIỆN NAY: thông thường 80%, cùng chi trả 20%; trạm y tế xã 100% | LUẬT MỚI: 100% cả cấp ban đầu, thêm y học gia đình, quân dân y…). Có thể `vxBars` 80% / 100%.
- s9: sơ đồ 3 ô (Khám gần nhà → Giảm tiền tự trả → Giảm quá tải tuyến trên).
- s10–s11: `vxTodo` 4 ý. out: `vxDisclaimer`.

## Bảng dữ kiện
| Dữ kiện | Giá trị | Nguồn | Mức kiểm chứng |
|---|---|---|---|
| Luật sửa 6 luật (Trẻ em, Người khuyết tật, KBCB, Dược, Người cao tuổi, BHYT) | — | VietnamPlus [1], Báo Chính phủ [3], SKĐS [9] | 2+ nguồn chính thức |
| Ngày thông qua | 21/11/2026 | VietnamPlus [1], Đại biểu Nhân dân [5], SKĐS [9] | 2+ nguồn chính thức |
| Hiệu lực | 01/3/2027, một số quy định 01/7/2027 | VietnamPlus/ĐBND [1][5], VOH [10], VnEconomy [11] | 1–2 chính thức + 2 báo; CHƯA RÕ quy định 100% thuộc mốc nào |
| 100% chi phí KCB tại cơ sở thuộc cấp KCB ban đầu | 100% | VietnamPlus [1], Hà Nội Mới [12], VOH [10] | 1 chính thức + 2 báo |
| Cấp ban đầu gồm trạm y tế, y học gia đình, phòng khám quân dân y, cơ sở khác | — | VietnamPlus [1], Hà Nội Mới [12], An ninh Thủ đô (dự thảo) [13] | 1 chính thức + 2 báo |
| "Trong phạm vi được hưởng" (ngoài danh mục tự trả) | — | Nguyên tắc Luật BHYT hiện hành [6]; [2] nói dịch vụ theo yêu cầu vẫn được trả phần thuộc phạm vi hưởng | Quy định hiện hành |
| Mức hưởng thông thường 80% (cùng chi trả 20%) | 80% | Luật 51/2024 Điều 22 [6], BHXH VN [7] | Quy định hiện hành, dẫn được điều luật |
| Khám tại trạm y tế xã hiện đã được 100% | 100% | Luật 51/2024 [6], Luật Dương Gia [14], thuvienphapluat | YẾU: chưa đọc điều khoản; cần đối chiếu Điều 22 Luật 51/2024 |

## Chỗ cần chủ kênh lưu ý
- **"Khác gì hiện nay" là chỗ yếu nhất.** Luật BHYT hiện hành (Luật 51/2024/QH15, hiệu lực 01/7/2025) đã có mức 100% khi khám ở trạm y tế xã/cấp ban đầu (theo nhiều trang pháp luật). Điểm mới của luật sửa 6 luật có thể chỉ là ghi rõ/mở rộng danh sách cơ sở cấp ban đầu (y học gia đình, quân dân y…). Nếu toàn văn cho thấy không mở rộng gì thì s8 phải viết lại và tiêu đề tránh chữ "mới"; có thể đổi trọng tâm tập sang "100% ở cấp ban đầu: ai được, trong phạm vi nào". Một số trang còn nói Luật 51/2024 đã gọi chung là "cơ sở cấp ban đầu" từ 01/01/2025 → càng cần kiểm.
- **Chưa đọc toàn văn** (WebFetch bị chặn; luật chưa có số hiệu). Trước khi thu giọng mở bản luật trên quochoi.vn / vbpl.vn: kiểm khoản sửa Điều 22 Luật BHYT, danh sách cơ sở cấp ban đầu, mốc hiệu lực của khoản này (01/3 hay 01/7/2027 — tập LuatDuoc2026 ghi "khoản 12 Điều 4 từ 01/7/2027", chưa rõ nội dung).
- **s5 (điều kiện hưởng)** là nguyên tắc chung của Luật BHYT (thẻ còn hạn, đúng thủ tục, cơ sở có hợp đồng), không phải câu chữ của luật mới. Chưa rõ người đăng ký ban đầu ở nơi khác đến khám ở cơ sở cấp ban đầu khác có được 100% không → lời đọc không nói đến.
- **s7: "nhiều nhóm mức hưởng 80%"** là quy định hiện hành; không nêu các nhóm 95%, 100% để khỏi dài. Không đưa mức 15% lương cơ sở/lần khám lên hình (không cần).
- **s9** là mục đích chính sách theo báo chí, không phải điều khoản.
- s10: VNeID/VssID xem thẻ BHYT là lời khuyên chung.
- Số phiếu 473/481 chỉ 1 nguồn chính thức (dùng ở tập LuatDuoc2026) → không đưa vào tập này.

## Ứng viên đã xem trong khung 02–08/12/2026, không chọn
- Chỉ đạo, điều hành 02–03/12: QĐ 237/QĐ-BCĐ (tổ công tác biên chế), CV 12449/VPCP-KGVX (truyền thông y tế), QĐ 2366/QĐ-TTg (chiến lược văn hóa), QĐ 2360/QĐ-TTg (điện hạt nhân): không đời thường / không có quyền lợi cụ thể. Ngày 04–05/12: chưa tìm thấy bài tổng hợp.
- NĐ 393/2026 (lao động nước ngoài, 05/12), NĐ 391/2026 (cá cược, 05/12; đối tượng doanh nghiệp), NĐ 386/2026 (thu hút chuyên gia, 05/12), NĐ 394/2026 (tài chính DN xổ số, 08/12), NĐ 395/2026 (07/12, đã có tập), QD2368 (đã có tập): đã loại hoặc trùng.
- NĐ 401/2026 phạt công nghệ số: hiệu lực 22/12 (một nguồn ghi 12/12) — ngoài khung, nguồn chưa thống nhất; để sau.
