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

- Pin năm hai → iPhone dưới 80%, Android theo kết luận lỗi pin. Nếu đủ điều kiện, báo giá thay pin 1 triệu → hỗ trợ 300 nghìn, khách trả **700 nghìn**.
- Đổi cùng loại → tiếp tục thời hạn VIP còn lại.
- Lên đời khi có máy → **90% × mức thấp hơn giữa giá bán hiện tại và giá mua**.
- Hết 7 ngày làm việc vẫn thiếu máy → **giá mua × (100% − 3% × số tháng dùng)**. VIP 24 tháng từ tháng 13 đến 24 còn **64% giá mua** trước khi trừ món thiếu. Ví dụ tháng 15, máy mua 25 triệu → nhập lại **16 triệu**.
- Khi nhập lại theo VIP, mỗi hộp hoặc phụ kiện thiếu trừ 5% giá trị sản phẩm tại thời điểm bảo hành.

## 3. Rơi vỡ / rơi nước

Nếu lỗi phần cứng do hãng và chưa từng sửa hư hỏng do rơi/nước, chuyển sang xét VIP. **Quỹ còn = giá niêm yết lúc mua − tổng chi phí đã sửa**, thấp nhất 0 đ. Quỹ dùng chung cả hai năm. Nếu khách muốn đổi nhanh, tính theo dòng **Đổi nhanh** trong bảng dưới.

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

Sau khi đổi máy cũ tương đương, gói cũ kết thúc. CellphoneS bảo hành máy đổi 6 tháng, không đổi kèm hộp và phụ kiện.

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

Đúng tháng 1 hoặc 3 cần xác nhận tỷ lệ. Hỗ trợ 2% giá mua khi khách bán máy để lên đời tại CellphoneS và giá đang thu cao hơn cam kết. Nếu giá đang thu thấp hơn hoặc bằng cam kết, xác nhận trước khi cộng.

Với **S‑BuyBack**, thực hiện thêm thao tác **DNNC** và dùng giá mua đã gồm VAT trên hóa đơn. Xem [quy trình VAT cá nhân và công ty](README.md#quy-trình-vat) để tra các bước làm hồ sơ.
