# Sơ đồ bảo hành và thu cũ

**Gói và hạn → Mã máy → Đăng xuất → Lỗi → Trung tâm → Quyền lợi**

[Xem thẻ học nhanh, công thức và ví dụ](README.md) · [Cách dùng công cụ](README.md#dùng-tại-quầy)

> **Gói 24 tháng** · Qua tháng 12, VIP thay đổi quyền lợi pin và phím. Rơi vỡ vẫn sửa nếu đủ quỹ. [So sánh hai năm theo từng tình huống](README.md#mốc-12-tháng). Gói 12 tháng dừng khi hết hạn.

## 1. Nhận máy

~~~mermaid
flowchart TD
    A["Đối chiếu gói, hạn và IMEI / Serial"] --> B{"Đã xác minh?"}
    B -->|Chưa| C["Kiểm tra hồ sơ theo từng gói"]
    B -->|Rồi| D["Đăng xuất tài khoản"]
    D --> E["Ghi lỗi, ngoại hình, hộp và phụ kiện"]
    E --> F["Kiểm tra lịch sử sửa, gửi đúng trung tâm"]
    F --> G["Dựa trên kết luận để chọn quyền lợi"]
~~~

- Máy không hoạt động, không đọc được mã → VIP gửi hãng xác minh 5–7 ngày làm việc. Rơi vỡ / rơi nước từ chối khi không thể xác định mã.
- Tiêu chuẩn → theo hãng, tổng 7–14 ngày làm việc gồm vận chuyển.
- Plus → năm 1 xét VIP nếu lỗi phần cứng do hãng và chưa từng sửa do rơi/nước. Năm 2 sau bảo hành hãng xét S24+.
- S24+ → lỗi hãng thuộc phạm vi thì sửa miễn phí. Không thể sửa mới tính nhập lại theo tháng. Loại trừ pin, phím vật lý, rơi vỡ và vào nước.

## 2. 1 Đổi 1 VIP

**Xét loại lỗi trước, kiểm tra máy đổi sau.** Với gói VIP 24 tháng, các lỗi hãng khác thuộc diện đổi vẫn được xét trong cả hai năm.

~~~mermaid
flowchart TD
    A{"Loại lỗi và thời điểm?"}
    A -->|Pin, phím tháng 1–12| C["Xét điều kiện đổi 1:1"]
    A -->|Pin, phím tháng 13–24| D["Phím hết quyền đổi<br/>Pin đủ điều kiện được hỗ trợ 30%"]
    A -->|Lỗi khác cả hai năm| C
    C -->|Đủ điều kiện| E{"Có máy đổi?"}
    C -->|Không đủ| H["Xét sửa hoặc loại trừ"]
    E -->|Có| F["Đổi cùng loại hoặc lên đời 90%"]
    E -->|Chưa| G["Chờ tối đa 7 ngày làm việc"]
    G -->|Có máy| F
    G -->|Vẫn thiếu| I["Giảm 3% mỗi tháng<br/>VIP 24 tháng tính tối đa 12 tháng"]
~~~

- Riêng tivi, mọi lỗi do nhà sản xuất được trung tâm bảo hành hãng xác nhận đều xét đổi.
- Pin năm hai → iPhone dưới 80%, Android theo kết luận lỗi pin. Nếu đủ điều kiện, báo giá thay pin 1 triệu → hỗ trợ 300 nghìn, khách trả **700 nghìn**.
- Đổi cùng loại → tiếp tục thời hạn VIP còn lại.
- Lên đời khi có máy → chọn máy có giá cao hơn giá bán hiện tại của máy cũ. Giá nhập lại bằng **90% × mức thấp hơn giữa giá bán hiện tại và giá mua**.
- Hết 7 ngày làm việc vẫn thiếu máy → **giá mua × (100% − 3% × số tháng dùng)**. VIP 24 tháng từ tháng 13 đến 24 còn **64% giá mua** trước khi trừ món thiếu. Ví dụ tháng 15, máy mua 25 triệu → nhập lại **16 triệu**.
- Khi nhập lại theo VIP, mỗi hộp hoặc phụ kiện thiếu trừ 5% giá trị sản phẩm tại thời điểm bảo hành.

## 3. Rơi vỡ / rơi nước

Nếu lỗi phần cứng do hãng và chưa từng sửa hư hỏng do rơi/nước, chuyển sang xét VIP. Khách có thể yêu cầu đổi nhanh ngay trong 12 tháng đầu nếu hư hỏng thuộc phạm vi gói. **Quỹ còn = giá niêm yết lúc mua − tổng chi phí đã sửa**, thấp nhất 0 đ. Quỹ dùng chung cả hai năm. Nếu khách muốn đổi nhanh, tính theo dòng **Đổi nhanh** trong bảng dưới.

~~~mermaid
flowchart TD
    A{"Có thể sửa?"}
    A -->|Có| B{"Báo sửa vượt quỹ còn?"}
    B -->|Không| C["Cả hai năm đều trả 10% báo sửa"]
    B -->|Có| D{"Đang ở kỳ nào?"}
    D -->|Tháng 13–24| F["Chuyển sang đổi máy<br/>Không tính phí sửa"]
    D -->|Tháng 1–12| H["Khách chịu phần vượt<br/>Xác nhận phí sửa"]
    A --->|Không| E{"Có máy đổi?"}
    E -->|Có| F
    E -->|Không| G["Nhập lại 80%"]
~~~

| Tình huống | Cách xử lý |
|---|---|
| Sửa vượt quỹ từ tháng 13 của gói 24 tháng | Đổi máy → khách trả **10% giá máy đổi + phần thiếu quỹ**. Hoàn để lên đời khi có máy đổi → khấu trừ **75% giá máy đổi − phần thiếu quỹ** vào giá máy mới. |
| Sửa vượt quỹ trong tháng 1–12 | Khách chịu phần vượt. Xác nhận cách tính phí dịch vụ để tránh cộng trùng. |
| Đổi nhanh khi có máy đổi | Nhận máy cũ → **10% giá máy đổi + phần thiếu quỹ**. Hoàn để lên đời → trừ **75% giá máy đổi − phần thiếu quỹ** vào giá máy mới. Chọn một trong hai phương án. |
| Không sửa được sau nhiều lần sửa, còn máy đổi | Ví dụ học việc với quỹ còn 20 triệu và máy đổi 22 triệu → bù **4,2 triệu** để đổi hoặc nhận **14,5 triệu** để lên đời. |

**Hợp đồng trang 5** ghi phí đổi 10% giá máy đổi. Với ca đổi nhanh và sửa vượt quỹ từ tháng 13, công cụ áp dụng thêm cách tính chênh lệch và khoản khấu trừ 75% từ ví dụ học việc. Khoản này dùng để lên đời khi có máy đổi.

Phần thiếu quỹ tính theo **giá máy đổi trừ quỹ còn trước lần sửa này**, tối thiểu 0 đ. Ví dụ quỹ còn 20 triệu, báo sửa 21 triệu, máy đổi 22 triệu → dùng chênh lệch **2 triệu**. Khách bù **4,2 triệu** để đổi hoặc được trừ **14,5 triệu** khi lên đời.

- **Nhận máy cũ tương đương** → gói cũ kết thúc. CellphoneS bảo hành máy đổi 6 tháng, không đổi kèm hộp và phụ kiện.
- **Khấu trừ để lên đời** → trang 5 chưa nêu rõ gói cũ còn hiệu lực hay chuyển sang máy mới. Đối chiếu hợp đồng và hỏi quản lý trước khi cam kết với khách.

## 4. S‑BuyBack · Bán lại theo hợp đồng

~~~mermaid
flowchart TD
    A["iPhone 17 Pro Max mới, trong 15 tháng"] --> B{"Gói, mã máy và thẩm định đạt?"}
    B -->|Chưa| C["Kiểm tra điều kiện trước khi báo giá"]
    B -->|Đạt| D["Xác định mức 80%, 70% hoặc 65%"]
    D --> E["So với giá đang thu, lấy giá cao hơn"]
    E --> F["Kiểm tra hỗ trợ lên đời 2%"]
    F --> G["Tiền mặt, chuyển khoản hoặc trừ hóa đơn"]
~~~

Đúng tháng 1 hoặc 3 cần xác nhận tỷ lệ. Hỗ trợ 2% giá mua khi khách bán máy để lên đời tại CellphoneS và giá đang thu cao hơn cam kết. Nếu giá đang thu thấp hơn hoặc bằng cam kết, áp dụng mức cam kết. Nhập giá đang thu 0 đ chỉ để tra cam kết.

Với **S‑BuyBack**, thực hiện thêm thao tác **DNNC** và dùng giá mua đã gồm VAT trên hóa đơn. Xem [quy trình VAT cá nhân và công ty](README.md#quy-trình-vat) để tra các bước làm hồ sơ.

## Tra nhanh

### Nhận và chuyển máy

| Nhóm | Nơi gửi hoặc thời gian |
|---|---|
| Tiêu chuẩn | Tổng **7–14 ngày làm việc**, không tính thứ Bảy, Chủ nhật và ngày lễ. Đã gồm tiếp nhận, thẩm định và vận chuyển hai chiều. |
| Thẩm định Apple | CareS **3–5** ngày làm việc hoặc RC **5–7** ngày ở miền Nam, **5–9** ngày ở miền Bắc. |
| Thẩm định ngoài Apple | Điện thoại, máy tính bảng, laptop **3–5** ngày làm việc. Phụ kiện và tivi **7–10** ngày làm việc. |
| VIP và rơi vỡ | Apple mới → CareS. Android mới (điện thoại, máy tính bảng) và tivi VIP → hãng. Máy cũ và nhóm còn lại → Điện Thoại Vui. |
| Rơi vỡ | 12 tháng cho điện thoại và máy tính bảng đủ điều kiện. 24 tháng chỉ cho iPhone và iPad mới. Sửa **7–14 ngày** tùy linh kiện, bảo hành linh kiện thay theo hạn gói còn lại. |

### Điều kiện VIP · Hợp đồng trang 3–5

- Gói 6, 12 hoặc 24 tháng cho điện thoại, máy tính bảng, máy tính, phụ kiện cao cấp, đồng hồ thông minh và tivi đủ điều kiện. Cấn, móp, cong, nứt, gãy → không hưởng quyền lợi VIP. Không áp dụng cho hộp hay phụ kiện kèm máy.
- Xét đổi nếu TTBH xác nhận đúng lỗi nguồn, ổ cứng, camera, loa, Wi‑Fi, mic, flash hoặc lỗi tivi do hãng. Màn hình cần ít nhất 3 điểm chết hoặc điểm chết từ 1 mm. Camera cần thẩm định.
- Chân SIM, khe thẻ nhớ, chân sạc không bị người dùng tác động → **sửa**. Phím vật lý và pin có quyền lợi đổi trong 12 tháng đầu nếu đủ điều kiện và còn hạn.
- VIP 24 tháng, từ tháng thứ 13 → **hỗ trợ 30% phí thay pin** tại Điện Thoại Vui hoặc CareS (iPhone). iPhone cần pin dưới 80%. Android theo kết luận lỗi pin của TTBH. Tiêu chí chai pin là **từ 30%** theo thẩm định. Tiêu chí hao nhanh là **trên 20%/giờ** khi xem YouTube qua Wi‑Fi, âm lượng và độ sáng 50%, pin đầu 100%, hoặc theo xác nhận của TTBH.
- Có kết quả thẩm định khi tiếp nhận → xử lý trong 24 giờ. Chưa có máy đổi → chờ tối đa 7 ngày làm việc. Máy không hoạt động, không xác minh được mã tại cửa hàng → gửi hãng xác minh 5–7 ngày làm việc.
- Bảng tiêu chuẩn ghi pin iPhone cũ 6 tháng và loại trừ chân SIM, thẻ, sạc. Cần chọn đúng cột khi so với VIP.
- Ghi chú học việc chưa phân định hoàn tiền VIP 80% hay 85%. Xác nhận trước khi báo giá.
- Sau khi đổi cùng loại, tiếp tục theo hạn VIP còn lại. Hộp và phụ kiện không được đổi kèm theo quyền lợi VIP.

### S24+ và 1 Đổi 1 Plus · Hợp đồng trang 5–6

- S24+ ghi MacBook và điện thoại, tổng 24 hoặc 36 tháng gồm 12 tháng hãng. Thời gian xử lý 7–14 ngày làm việc. Riêng MacBook trong thời gian bảo hành hãng có thể cần 3 tuần đến 1 tháng. Ví dụ dùng tai nghe chỉ minh họa phép tính, cần xác nhận phạm vi. Máy giá 4,8 triệu dùng 15 tháng → 2,64 triệu nếu đủ điều kiện nhập lại.
- Plus áp dụng cho thiết bị Apple nêu trong hợp đồng, gồm cả iPhone và iPad cũ. Apple mới đến CareS, máy cũ và nhóm còn lại đến Điện Thoại Vui.
- Plus 24 tháng → năm đầu xét VIP nếu lỗi hãng và chưa từng sửa do tai nạn. Năm hai xét S24+ sau khi hết bảo hành hãng.
- S24+ không sửa được → nhập lại để đổi bù, lên đời hoặc hoàn theo hợp đồng. Cho phép chuyển nhượng sản phẩm cùng gói trong hạn.

### Điều kiện S‑BuyBack · Hợp đồng trang 2–3

- Hợp đồng mẫu dành cho iPhone 17 Pro Max mua mới. Trong 15 tháng, đối chiếu IMEI/Serial đã đăng ký hoặc máy được đổi trong combo. CellphoneS hoặc đơn vị ủy quyền thẩm định. Chấp nhận trầy xước nếu máy hoạt động bình thường, đủ điều kiện bảo hành.
- Loại trừ can thiệp trái phép, vỡ nứt, cong móp, vào nước, cháy nổ, chai pin nặng, máy cầm cố, thế chấp, tranh chấp hoặc nguồn gốc không hợp pháp.
- Combo đổi máy theo VIP → S‑BuyBack tính lại 15 tháng từ ngày đổi. Không chuyển nhượng. Khi thực hiện mua lại, S‑BuyBack và bảo hành mở rộng đi kèm hết hiệu lực. Nếu gói bảo hành đi kèm kết thúc trước hạn, S‑BuyBack cũng kết thúc.
- Máy từng sửa tại Điện Thoại Vui hoặc ASP vẫn được xét nếu đáp ứng điều kiện. Nhận tiền mặt, chuyển khoản hoặc trừ vào hóa đơn lên đời.

### Phụ kiện và nhập trả · Học việc trang 1

- Phụ kiện kèm máy Apple mới hoặc đã kích hoạt được bảo hành 12 tháng. Android và bút đi kèm Samsung 6 tháng. Phụ kiện laptop tối đa 12 tháng.
- Dây sạc đi kèm pin dự phòng hoặc tai nghe không được bảo hành. Adapter hoặc mic kèm loa có mốc 7 ngày từ ngày xuất hóa đơn. Quà hãng tặng đổi 1:1 trong 30 ngày hoặc đến khi hết quà. Quà CellphoneS tặng theo chính sách hãng.
- Phụ kiện cũ Apple, Samsung → bao test 30 ngày, bảo hành 6 tháng. Phụ kiện cũ khác → đổi 1:1 trong 30 ngày, sau đó không bảo hành. Hàng trưng bày → bao test 30 ngày, CellphoneS bảo hành 12 tháng, ghi chú nhập trả −15%.
- Apple Watch trong 30 ngày đầu ghi 20% máy mới, 15% máy cũ. Samsung Watch mới/cũ ghi 30% trong 30 ngày đầu. Đồng hồ thông minh khác ghi 30% trong 15 ngày đầu.
- Audio PK2 cần quản lý cửa hàng duyệt. Trong 30 ngày đầu ghi 40% giá mua, ngoại hình không phát sinh lỗi, đủ hộp và phụ kiện. Ngày 31–60 ghi 50% giá mua, chỉ trầy nhẹ, còn bán được, đủ phụ kiện. Cần xác nhận rõ tỷ lệ nhập trả nào là khoản trừ, khoản nào là giá khách nhận.

### Quy ước của công cụ

- Dùng ngày tiếp nhận để xét hạn. Ngày hết hạn dự tính là ngày cùng số sau thời hạn gói, hoặc ngày cuối tháng nếu thiếu. Đối chiếu hạn trên hợp đồng. Qua ngày tròn 12 tháng mới sang năm hai.
- Số tháng nhập lại tính theo tháng đổi trừ tháng mua, cộng 12 cho mỗi năm chênh lệch. Chưa nhập ngày đổi thì dùng ngày tiếp nhận. Ví dụ tháng 11/2025 → tháng 2/2026 là 3 tháng.
- S24+ và Plus mặc định hạn hãng 12 tháng. Dùng chế độ theo ngày để nhập hạn thực tế. Khi nhập tháng thủ công, năm hai bắt đầu ở tháng 13.
- Từng khoản phần trăm được làm tròn đến đồng trước khi cộng, trừ. Nhập chi phí sửa trước bằng một dòng tổng hoặc từng lần. Công cụ không tra cứu IMEI, tồn kho hoặc giá thị trường.
- Trên GitHub, liên kết HTML mở mã nguồn. Tải cùng thư mục các tệp `index.html`, `bao-hanh.html`, `bao-hanh.css`, `bao-hanh.js`, `warranty.js`. Kiểm tra bằng `node --test` và `node tests/money-input.cjs` (cần Playwright và Chromium cho phần trình duyệt).
