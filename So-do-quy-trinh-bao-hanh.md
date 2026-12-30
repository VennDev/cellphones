# Sơ đồ bảo hành và thu cũ

**Gói và hạn → Mã máy → Đăng xuất → Lỗi → Trung tâm → Quyền lợi**

[Xem thẻ học nhanh, công thức và ví dụ](README.md) · [Cách dùng công cụ](README.md#dùng-tại-quầy)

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

## 2. VIP · Xét lỗi trước khi hỏi tồn kho

~~~mermaid
flowchart TD
    A{"Đủ điều kiện đổi 1:1?"}
    A -->|Không| B["Xét sửa, hỗ trợ pin hoặc loại trừ"]
    A -->|Có| C{"Có máy đổi?"}
    C -->|Có| D["Đổi cùng loại hoặc xét lên đời"]
    C -->|Chưa| E["Chờ tối đa 7 ngày làm việc"]
    E -->|Có máy| D
    E -->|Vẫn thiếu| F["Tính nhập lại theo tháng"]
~~~

- Lên đời khi có máy → **90% × mức thấp hơn giữa giá bán hiện tại và giá mua**.
- Hết 7 ngày làm việc vẫn thiếu máy → **giá mua × (100% − 3% × số tháng dùng)**. VIP 24 tháng tính tối đa 12 tháng. S24+ không ghi trần này.
- Khi nhập lại theo VIP, mỗi hộp hoặc phụ kiện thiếu trừ 5% giá trị sản phẩm tại thời điểm bảo hành.

## 3. Rơi vỡ / rơi nước · Phân biệt hai khoản 10%

Nếu lỗi phần cứng do hãng và chưa từng sửa hư hỏng do rơi/nước, chuyển sang xét VIP. Với hư hỏng do tai nạn, kiểm tra quỹ còn trước lần sửa này. Nếu khách muốn đổi nhanh, tính theo dòng **Đổi nhanh** trong bảng dưới.

~~~mermaid
flowchart TD
    A{"Có thể sửa?"}
    A -->|Có| B{"Đủ quỹ sửa?"}
    B -->|Đủ| C["10% báo giá sửa"]
    B -->|Thiếu| D{"Gói 24 tháng từ tháng 13?"}
    D -->|Có| F["Đổi máy hoặc hoàn để lên đời"]
    D -->|Không| H["Xét phí sửa vượt quỹ"]
    A --->|Không| E{"Có máy đổi?"}
    E -->|Có| F
    E -->|Không| G["Nhập lại 80%"]
~~~

| Tình huống | Cách xử lý |
|---|---|
| Sửa vượt quỹ từ tháng 13 của gói 24 tháng | Đổi máy → khách trả **10% giá máy đổi + phần thiếu quỹ**. Hoàn để lên đời khi có máy đổi → khấu trừ **75% giá máy đổi − phần thiếu quỹ** vào giá máy mới. |
| Sửa vượt quỹ ở kỳ khác | Khách chịu phần vượt. Xác nhận cách tính phí dịch vụ để tránh cộng trùng. |
| Đổi nhanh khi có máy đổi | Nhận máy cũ → **10% giá máy đổi + phần thiếu quỹ**. Hoàn để lên đời → trừ **75% giá máy đổi − phần thiếu quỹ** vào giá máy mới. Chọn một trong hai phương án. |
| Không sửa được sau nhiều lần sửa, còn máy đổi | Ví dụ học việc với quỹ còn 20 triệu và máy đổi 22 triệu → bù **4,2 triệu** để đổi hoặc nhận **14,5 triệu** để lên đời. |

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
