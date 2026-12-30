# Sơ đồ bảo hành và thu cũ

[Mẹo học thuộc](Meo-hoc-thuoc-bao-hanh.md) · [Công thức](README.md) · [Hai năm bảo hành](README.md#mốc-12-tháng) · [Tra từng cặp](#tra-từng-cặp-gói) · [Nguồn và ngoại lệ](#đối-chiếu-nguồn)

## Tra từng cặp gói

**Một máy, hai gói đăng ký riêng** · Tra giao điểm hàng và cột. Ưu đãi theo số món trong đơn chưa chứng minh hai gói cùng áp dụng trên một IMEI/Serial.

| Gói | S‑BuyBack | 1 Đổi 1 VIP | RV‑RN | S24+ |
|---|---|---|---|---|
| **1 Đổi 1 VIP** | [Có combo][vip] | — | — | — |
| **Rơi vỡ / rơi nước (RV‑RN)** | [Có điều khoản][sb] | Cần tra | — | — |
| **S24+** | Cần tra | Cần tra | Cần tra | — |
| **1 Đổi 1 Plus** | Cần tra | Cần tra | Cần tra | Cần tra |

- **Có combo** → bán chung cho iPhone 17 Pro Max. Kiểm tra hạn từng gói.
- **Có điều khoản** → có hướng dẫn nếu mua kèm. Tra đúng máy và ngày bán để biết có bán chung hay không.
- **Cần tra** → chưa rõ được mua chung hay bị cấm. Xem trang 1 hợp đồng, đơn hàng và gói đã kích hoạt. Có mâu thuẫn → hỏi quản lý. **—** là ô trùng hoặc cùng một gói.

### Một gói, nhiều quyền lợi

| Trên hồ sơ | Kỹ thuật viên xét gì? |
|---|---|
| RV‑RN | Lỗi do rơi/nước → xét quỹ. Lỗi phần cứng do hãng, chưa từng sửa do rơi/nước → xét VIP theo [mục II][bh]. |
| 1 Đổi 1 Plus | Năm đầu xét VIP với cùng điều kiện lỗi hãng và lịch sử sửa. Năm hai sau khi hết bảo hành hãng → S24+ (hợp đồng trang 6). |
| Bảo hành hãng và S24+ | Hạn S24+ gồm cả 12 tháng hãng. Quyền lợi gia hạn bắt đầu sau khi hết hạn hãng và qua năm đầu. |

**Ví dụ** · Máy có RV‑RN và S‑BuyBack, tháng 4 lỗi camera do hãng, chưa sửa do rơi/nước → xét quyền lợi VIP. Cần xác nhận riêng hạn S‑BuyBack vì hợp đồng không ghi combo VIP.

### Sau khi đổi hoặc bán lại

~~~mermaid
flowchart TD
    A{"Có S‑BuyBack đi kèm.<br/>Khách chọn gì?"}
    A -->|Đổi ngang theo combo VIP| B["VIP giữ hạn còn lại<br/>S‑BuyBack tính lại từ ngày đổi"]
    A -->|Nhận máy cũ theo RV‑RN| C["RV‑RN kết thúc<br/>Máy đổi được bảo hành 6 tháng"]
    C -->|RV‑RN kết thúc trước hạn| D["S‑BuyBack đi kèm kết thúc"]
    A -->|Bán theo S‑BuyBack| E["S‑BuyBack và bảo hành<br/>mở rộng đi kèm kết thúc"]
~~~

**Hết đúng hạn khác với kết thúc sớm.** Nếu hai gói cùng bắt đầu và chưa đổi máy, VIP hết đúng 12 tháng thì S‑BuyBack 15 tháng còn 3 tháng theo lịch. Vẫn phải thẩm định. Nếu VIP kết thúc **trước hạn**, [S‑BuyBack dừng theo][sb].

**Lên đời bằng khấu trừ RV‑RN** → trang 5 chưa nêu hiệu lực gói cũ. Hỏi quản lý trước khi hứa chuyển gói hoặc bảo hành 6 tháng.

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
- Tra [nơi gửi và thời gian](#tra-nhanh) theo loại máy. Phân biệt thời gian thẩm định với tổng thời gian xử lý.

## 2. 1 Đổi 1 VIP

Đối chiếu [điều kiện đổi](#điều-kiện-vip) trong thời hạn gói.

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

- **Đổi ngang** → giữ hạn VIP còn lại. Pin năm hai đủ điều kiện, báo giá 1 triệu → khách trả **700 nghìn**.
- **Lên đời khi có máy** → 90% mức thấp hơn giữa giá mua và giá hiện tại. Máy mới phải đắt hơn giá hiện tại.
- **Hết hạn chờ vẫn thiếu máy** → giá mua × (100% − 3% × số tháng). VIP 24 tháng, dùng 15 tháng, mua 25 triệu → 25 × 64% = **16 triệu**.
- **Khi nhập lại** → mỗi hộp hoặc phụ kiện thiếu trừ 5% giá máy tại thời điểm bảo hành.

## 3. Rơi vỡ / rơi nước

**Quỹ còn** = giá niêm yết lúc mua − tổng chi phí đã sửa, thấp nhất 0 đ. Dùng chung cả hai năm. **Đổi nhanh** được xét ngay năm đầu nếu hư hỏng thuộc gói.

~~~mermaid
flowchart TD
    A{"Khách yêu cầu gì?"}
    A -->|Đổi nhanh| B["Kiểm tra máy đổi"]
    A -->|Sửa| C{"Sửa được?"}
    C -->|Có| D{"Báo sửa vượt quỹ?"}
    D -->|Không| E["Trả 10% báo sửa"]
    D -->|Vượt trong năm đầu| F["Khách chịu phần vượt<br/>Xác nhận phí để tránh cộng trùng"]
    D -->|Vượt từ tháng 13| B
    C -->|Không| B
    B -->|Có máy| G["Chọn nhận máy cũ hoặc lên đời"]
    B -->|Hết máy| H{"Đã xác nhận không sửa được?"}
    H -->|Có| I["Nhập lại 80% giá máy cũ để đổi bù"]
    H -->|Chưa| J["Xác nhận phương án với quản lý"]
~~~

**Có máy đổi** → phần thiếu = giá máy đổi − quỹ trước lần sửa này, tối thiểu 0 đ. Chuyển sang đổi thì bỏ phí sửa lần này.

| Chọn một phương án | Công thức | Quỹ 20 triệu, báo sửa 21 triệu ở tháng 15, máy đổi 22 triệu |
|---|---|---|
| Nhận máy cũ tương đương | 10% giá máy đổi + phần thiếu | Thiếu 22 − 20 = 2 triệu. Trả **4,2 triệu**, chỉ đổi máy, không kèm hộp và phụ kiện. |
| Khấu trừ để lên đời | 75% giá máy đổi − phần thiếu | Được trừ **14,5 triệu** vào máy mới. Không cộng phí đổi 10%. |

Hợp đồng trang 5 nêu phí đổi 10%. Chênh quỹ và mức 75% lấy từ ví dụ học việc. Tool áp dụng cả khi đổi nhanh hoặc sửa vượt quỹ từ tháng 13 có máy đổi. Chưa có căn cứ chi tiền mặt.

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

Giá mua gồm VAT. Đúng mốc 1 hoặc 3 tháng → xác nhận tỷ lệ. Chỉ cộng **2% giá mua** khi giá đang thu cao hơn cam kết và khách lên đời tại CellphoneS. Nhập giá đang thu 0 đ để chỉ tra cam kết. Hồ sơ cần [DNNC](README.md#quy-trình-vat).

## Tra nhanh

### Nhận và chuyển máy

| Nhóm | Nơi gửi hoặc thời gian |
|---|---|
| Tiêu chuẩn | **7–14 ngày làm việc** gồm tiếp nhận, thẩm định và vận chuyển hai chiều. Trừ cuối tuần, lễ. |
| Thẩm định Apple | CareS **3–5** ngày làm việc. RC miền Nam **5–7**, miền Bắc **5–9** ngày. |
| Thẩm định ngoài Apple | Điện thoại, tablet, laptop **3–5** ngày làm việc. Phụ kiện, tivi **7–10** ngày làm việc. |
| VIP và RV‑RN | Apple mới → CareS. Điện thoại, tablet Android mới và tivi VIP → hãng. Máy cũ và nhóm khác → Điện Thoại Vui. |
| RV‑RN | Điện thoại, tablet đủ điều kiện. Sửa **7–14 ngày** tùy linh kiện. Linh kiện thay bảo hành theo hạn gói còn lại. |

### Điều kiện VIP

Hợp đồng trang 3–5 · **6, 12 hoặc 24 tháng** cho điện thoại, tablet, máy tính, phụ kiện cao cấp, đồng hồ thông minh và tivi đủ điều kiện. Loại trừ cấn, móp, cong, nứt, gãy. Không đổi kèm hộp và phụ kiện.

| Kiểm tra | Xử lý |
|---|---|
| Lỗi hãng được xác nhận | Xét đổi máy khi lỗi nguồn, ổ cứng, camera, loa, Wi‑Fi, mic hoặc flash. Tivi xét mọi lỗi hãng. Màn hình cảm ứng cần ≥ 3 điểm chết hoặc 1 điểm ≥ 1 mm. |
| Chân SIM, khe thẻ, chân sạc | VIP xét sửa nếu không do người dùng. Tiêu chuẩn loại trừ. |
| Pin từ tháng 13 | Hỗ trợ 30% phí thay pin tại Điện Thoại Vui hoặc CareS (iPhone). iPhone dưới 80%, Android theo thẩm định. Pin iPhone cũ theo tiêu chuẩn chỉ 6 tháng. |
| Thẩm định pin | Chai ≥ 30%, hoặc hao > 20%/giờ khi xem YouTube qua Wi‑Fi, âm lượng và độ sáng 50%, pin đầu 100%, hoặc theo xác nhận của trung tâm bảo hành. |
| Có kết quả thẩm định lúc nhận | Xử lý trong 24 giờ. |
| Hoàn tiền VIP | Ghi chú học việc chưa rõ 80% hay 85%. Xác nhận trước khi báo. |

### S24+ và 1 Đổi 1 Plus

- **S24+** · MacBook và điện thoại, 24 hoặc 36 tháng. Loại trừ pin, phím vật lý, rơi và nước. Xử lý 7–14 ngày làm việc. MacBook trong hạn hãng có thể cần 3 tuần đến 1 tháng. Cho phép chuyển nhượng máy cùng gói trong hạn.
- **Nhập lại** → đổi bù, lên đời hoặc hoàn theo hợp đồng. Ví dụ trang 6 dùng tai nghe minh họa phép tính 4,8 triệu × 55% = 2,64 triệu sau 15 tháng. Cần xác nhận phạm vi tai nghe.
- **Plus 24 tháng** · Thiết bị Apple theo trang 6, gồm cả iPhone và iPad cũ. Apple mới → CareS. Còn lại → Điện Thoại Vui.

### Điều kiện S‑BuyBack

- Trang 2–3 · Không chuyển nhượng. Đối chiếu IMEI/Serial đã đăng ký hoặc máy đổi theo combo VIP.
- CellphoneS hoặc đơn vị ủy quyền thẩm định. Máy từng sửa tại Điện Thoại Vui hoặc ASP vẫn được xét nếu đủ điều kiện.
- Loại trừ can thiệp trái phép, vỡ nứt, cong móp, vào nước, cháy nổ, chai pin nặng, cầm cố, thế chấp, tranh chấp hoặc nguồn gốc bất hợp pháp.

### Phụ kiện và nhập trả

| Học việc trang 1 | Mốc tra |
|---|---|
| Phụ kiện kèm máy | Apple mới hoặc đã kích hoạt 12 tháng. Android và bút Samsung 6 tháng. Laptop tối đa 12 tháng. |
| Kèm phụ kiện | Cáp của pin dự phòng, tai nghe không bảo hành. Sạc hoặc mic kèm loa 7 ngày từ hóa đơn loa. |
| Quà tặng | Hãng tặng → đổi 1:1 trong 30 ngày hoặc đến khi hết quà. CellphoneS tặng → theo hãng. |
| Hàng cũ | Phụ kiện Apple, Samsung bao test 30 ngày, bảo hành 6 tháng. Phụ kiện cũ khác đổi 1:1 trong 30 ngày rồi hết hạn. |
| Trưng bày | Bao test 30 ngày, CellphoneS bảo hành 12 tháng. Ghi chú nhập trả −15%. |
| Đồng hồ | 30 ngày đầu → Apple Watch mới 20%, cũ 15%. Samsung Watch mới/cũ 30%. Đồng hồ khác 30% trong 15 ngày đầu. |
| Audio PK2 | QL duyệt. Ngày 1–30 ghi 40% giá mua, ngoại hình nguyên vẹn, đủ hộp và phụ kiện. Ngày 31–60 ghi 50%, chỉ trầy nhẹ, còn bán được, đủ phụ kiện. |

Xác nhận giá cơ sở và tỷ lệ là khoản trừ hay giá nhận trước khi báo tiền.

## Đối chiếu nguồn

Đối chiếu ngày **30/12/2026** với hợp đồng mẫu trang 1–6 và tài liệu học việc. Khi có khác biệt, tra phiên bản khách đã ký, đúng dòng máy, ngày mua và kết quả thẩm định.

| Nguồn CellphoneS | Điểm cần phân biệt |
|---|---|
| [Gói S‑BuyBack][sb] và [combo VIP][vip] | Điều khoản nêu VIP và RV‑RN khi bảo hành đi kèm kết thúc sớm. Bài giới thiệu combo cho thấy có thể mua S‑BuyBack hoặc VIP riêng. |
| [iPhone 17 Pro Max][ip17] và [iPhone 18 Pro/Pro Max][ip18] | Tool theo mẫu 17 Pro Max 15 tháng. Dòng 18 có cả kỳ 24 tháng. Đổi theo VIP thì tính lại theo kỳ đã đăng ký. Kiểm tra riêng yêu cầu ngoại hình, mức trầy xước và mốc tính giá. |
| [Bảo hành mở rộng, mục II–IV][bh] | Bảng theo hãng liệt kê gói phù hợp từng sản phẩm. Trang này nêu RV‑RN 12 tháng. Hợp đồng mẫu trang 5 còn có 24 tháng cho iPhone và iPad mới. |
| [S24+ mục III.4.5][bh] | Trang công khai xét đổi máy cũ tương đương trước khi nhập lại. Hợp đồng mẫu trang 6 nêu công thức nhập lại, ví dụ có nhánh đổi máy. Kiểm tra phiên bản hợp đồng và tồn máy trước khi báo tiền. |

[sb]: https://cellphones.com.vn/goi-cam-ket-gia-thu-s-buyback
[vip]: https://cellphones.com.vn/sforum/s-buyback-khac-gi-bao-hanh-mo-rong
[bh]: https://cellphones.com.vn/bieu-phi-bao-hanh-mo-rong
[ip17]: https://cellphones.com.vn/sforum/cellphones-tung-goi-s-buyback-cho-iphone-17-pro-max
[ip18]: https://cellphones.com.vn/sforum/goi-s-buyback-cho-iphone-18-pro-series

### Quy ước của công cụ

- Hạn tạm tính đến ngày cùng số hoặc cuối tháng nếu thiếu. Qua ngày tròn 12 tháng mới sang năm hai. S24+ và Plus mặc định hãng 12 tháng, có thể nhập hạn thực tế.
- Chênh tháng tính cả năm, dùng ngày tiếp nhận nếu chưa có ngày đổi. Tháng 11/2025 → 2/2026 là 3 tháng.
- Làm tròn từng khoản đến đồng. Nhập tổng chi phí cũ hoặc từng lần. Tool không tra IMEI, tồn kho hay giá thị trường.
- Để chạy ngoại tuyến, tải chung thư mục `index.html`, `bao-hanh.html`, `bao-hanh.css`, `bao-hanh.js` và `warranty.js`. Kiểm tra bằng `node --test`. Các bài thử trình duyệt trong `tests/*.cjs` cần Playwright và Chromium.
