# Sơ đồ học nhanh: bảo hành và thu cũ

Tóm tắt từ ảnh hợp đồng và ảnh ghi chú trong thư mục `Bảo hành`. Dùng sơ đồ để nhớ luồng; khi xử lý ca thật, đối chiếu đúng gói và hợp đồng của máy.

## 1. Luồng tiếp nhận bảo hành

~~~mermaid
flowchart TD
    A[Nhận yêu cầu / nhận máy] --> B[Kiểm tra gói và thời hạn]
    B --> C[Đối chiếu IMEI/Serial với đăng ký]
    C --> D[Đăng xuất iCloud, Samsung Account, MiCloud...]
    D --> E[Ghi nhận lỗi, ngoại hình, hộp và phụ kiện]
    E --> F{Máy thuộc gói nào?}
    F -->|Bảo hành tiêu chuẩn| G[Chuyển TTBH hãng theo chính sách hãng]
    F -->|1 Đổi 1 VIP| H[TTBH xác nhận lỗi nhà sản xuất]
    F -->|Rơi vỡ / vào nước| I{Có hư hỏng do rơi / nước?}
    F -->|S24+| J[Hết bảo hành hãng và lỗi nhà sản xuất?]
    F -->|1 Đổi 1 Plus| K{Đang ở năm nào?}
    I -->|Không| H
    I -->|Có| L[Sửa / thay linh kiện; tính phí và hạn mức gói]
    J -->|Có| M[Chuyển trung tâm thẩm định / sửa chữa]
    J -->|Không| N[Không thuộc phạm vi S24+]
    K -->|Năm 1| H
    K -->|Năm 2| M
    G --> O[Nhận kết quả và báo khách]
    H --> P{Đủ điều kiện 1:1?}
    P -->|Có máy đổi| Q[Đổi máy theo điều khoản gói]
    P -->|Chưa có máy đổi| R[Theo dõi tối đa 7 ngày làm việc]
    R -->|Có máy| Q
    R -->|Vẫn không có| S[Tính phương án nhập lại theo hợp đồng]
    L --> T{Sửa được?}
    T -->|Có| O
    T -->|Không / khách chọn đổi nhanh| U[Đổi máy cũ tương đương hoặc tính phương án nhập lại]
    M --> V{Sửa được?}
    V -->|Có| O
    V -->|Không| W[Tính giá trị nhập lại theo công thức S24+]
    Q --> O
    S --> O
    U --> O
    W --> O
~~~

### Câu nhớ 6 bước

**Gói → Mã → Tài khoản → Lỗi → Trung tâm → Quyền lợi.**

1. Xác nhận đúng gói bảo hành và còn hạn.
2. Khớp IMEI/Serial với máy đã đăng ký.
3. Yêu cầu đăng xuất các tài khoản khỏi máy.
4. Ghi nhận lỗi, ngoại hình, hộp và phụ kiện trước khi nhận.
5. Xác định đúng trung tâm thẩm định và chờ kết quả.
6. Báo rõ phương án, chi phí, hạn mức và lựa chọn của khách theo đúng hợp đồng.

## 2. Nhớ nhanh từng nhánh

| Gói | Nhánh xử lý chính | Mốc / công thức cần nhớ |
|---|---|---|
| Bảo hành tiêu chuẩn | Theo quyền lợi và thời hạn của hãng; chuyển TTBH để thẩm định | Tổng thời gian xử lý ghi trong hợp đồng: **7–14 ngày làm việc**, không tính lễ, thứ Bảy, Chủ nhật. Điện thoại/tablet/laptop trừ Apple: 3–5 ngày thẩm định; phụ kiện/Tivi: 7–10 ngày. |
| 1 Đổi 1 VIP | Lỗi nhà sản xuất được TTBH xác nhận thì áp dụng quyền lợi 1 đổi 1 theo bảng lỗi. Apple mới: CareS; Android/Tivi: trung tâm hãng; sản phẩm còn lại và máy cũ: Điện Thoại Vui. | Khi đã có kết quả TTBH: xử lý trong 24 giờ. Chưa có máy đổi: tối đa 7 ngày làm việc. Nhập lại khi không có máy: **giá mua × (100% − 3% × số tháng dùng)**; gói 24 tháng chặn số tháng tính ở 12. Thiếu hộp/phụ kiện: trừ 5% mỗi món. Ngoại hình cấn/móp/cong/nứt/gãy: không hưởng quyền lợi VIP theo lưu ý trong hợp đồng. |
| Rơi vỡ / rơi nước | Chưa từng rơi/vào nước: dùng quyền lợi 1 Đổi 1 nếu đủ điều kiện. Có rơi/vào nước: sửa hoặc thay linh kiện | Khách chịu 10% chi phí sửa/thay. Tổng chi phí bị giới hạn theo giá niêm yết lúc mua; phần vượt do khách chịu. Với gói 24 tháng, từ tháng 13 nếu vượt hạn mức thì đổi máy cũ tương đương, khách chịu 10% giá trị máy đổi. Nếu đổi nhanh/không sửa được: phí 10% giá trị máy cũ tương đương. Không có máy tương đương và không sửa được: hợp đồng nêu giá hiện tại máy cũ tương đương × 80%. |
| S24+ | Sau khi hết bảo hành hãng, chỉ áp dụng lỗi nhà sản xuất; loại trừ rơi/vào nước, pin và phím vật lý theo tài liệu | Xử lý thường 7–14 ngày làm việc; MacBook trong thời gian bảo hành hãng có thể 3 tuần–1 tháng. Không sửa được: **giá mua × (100% − 3% × số tháng dùng)**. |
| 1 Đổi 1 Plus | Tách theo năm sử dụng | **Năm 1: 1 Đổi 1 VIP. Năm 2: S24+.** |

> Các mốc “thời gian xử lý” có thể gồm tiếp nhận, vận chuyển và thẩm định; đừng hứa ngày trả máy chỉ dựa vào số ngày thẩm định của riêng trung tâm.

## 3. Thu cũ theo gói S‑BuyBack

Đây là quyền mua lại theo gói, tách khỏi luồng bảo hành lỗi máy.

~~~mermaid
flowchart LR
    A[Khách yêu cầu bán lại trong 15 tháng] --> B[Đối chiếu IMEI/Serial đã đăng ký]
    B --> C{Máy hoạt động bình thường và đủ điều kiện?}
    C -->|Không| D[Không áp dụng theo điều khoản]
    C -->|Có| E[Thẩm định tại CellphoneS / ASP]
    E --> F[Chọn mốc thời gian từ ngày mua gói]
    F --> G[So giá cam kết với giá CellphoneS đang thu]
    G --> H[Chốt giá cao hơn theo điều khoản]
    H --> I[Trả tiền / chuyển khoản / khấu trừ hóa đơn lên đời]
~~~

- Hợp đồng trong ảnh áp dụng cho **iPhone 17 Pro Max máy mới**, thời hạn **15 tháng**.
- Mức cam kết theo bảng: **0–1 tháng: 80%; 1–3 tháng: 70%; 3–15 tháng: 65%** giá máy mua ban đầu theo hóa đơn VAT. Hợp đồng cũng nêu mức tối thiểu là 65%.
- Nếu giá CellphoneS đang thu cao hơn giá cam kết thì dùng giá đang thu. Khách lên đời tại CellphoneS được trợ giá thêm **2% giá máy mua ban đầu**.
- Máy phải đúng IMEI/Serial đã đăng ký (hoặc máy CellphoneS đổi trong combo), hoạt động bình thường và đủ điều kiện bảo hành; máy trầy xước được chấp nhận. Thẩm định tại CellphoneS hoặc ASP.
- Hợp đồng loại trừ các trường hợp như can thiệp trái phép/jailbreak/mở khóa iCloud/sửa ngoài, vỡ hoặc cong móp, vào nước/cháy nổ/chai pin nặng, cầm cố/tranh chấp hoặc nguồn gốc không hợp pháp.
- Khách có quyền chọn bán hoặc không bán. Nếu gói S‑BuyBack đi cùng 1 Đổi 1 VIP và máy được đổi theo quyền lợi VIP, thời hạn S‑BuyBack của máy đổi được kích hoạt lại 15 tháng từ ngày đổi.

## 4. Kết quả rà phần VAT cá nhân / công ty

Trong ảnh ghi chú thu cũ có tiêu đề **“III. VAT”** và mới lộ phần đầu một dòng **“VAT Cá Nhân … tại shop”** ở mép dưới ảnh. Phần còn lại bị khuất/cắt; trong các ảnh hiện có mình không thấy hướng dẫn đọc được cho **VAT công ty**, cũng không thấy công thức đầy đủ để tính giá thu cũ theo VAT cá nhân so với công ty.

**Kết luận:** bộ ảnh hiện tại chưa đủ tài liệu để xác nhận cách tính VAT cho khách cá nhân hoặc công ty. Cần ảnh rõ phần tiếp theo của mục VAT (có thể là phần cuối trang 3/trang 4) mới chốt được.
