# Ý TƯỞNG THIẾT KẾ LẠI WEBSITE TRUONG-PHAT.VN
## Chuẩn Hiện Đại • SEO / AEO / AIO / GEO • Tiếp Cận (WCAG 2.1 AA) • Đa Ngôn Ngữ (VI/EN)

**Đơn vị:** Công ty Cổ phần Thương mại Đầu tư Trường Phát (**Truong Phat Investment Trading JSC**)  
**Website hiện tại:** `https://truong-phat.vn/`  
**Mục tiêu:** Chuyển đổi toàn diện từ website doanh nghiệp kiểu cũ (WordPress 2017) sang nền tảng kỹ thuật số B2B ngành Địa kỹ thuật – Chống thấm – Vật tư hạ tầng chuẩn 2026+, tối ưu chuyển đổi báo giá (RFQ), chuẩn hiển thị đa thiết bị và dẫn đầu khả năng hiển thị trên cả Google Search lẫn AI Search (Google AI Overviews, ChatGPT Search, Perplexity, Gemini).

---

## 1. Đánh giá hiện trạng website `truong-phat.vn` (Real Audit)

Qua khảo sát trực tiếp website đang vận hành, có 6 nhóm vấn đề cốt lõi cần giải quyết triệt để trong bản thiết kế mới:

| Hạng mục | Hiện trạng trên `truong-phat.vn` | Tác động tiêu cực | Giải pháp trong bản Redesign |
|---|---|---|---|
| **Giao diện & Mobile UX** | Giao diện cố định từ năm 2017 (`bicweb.vn`), slider ảnh lớn không có thông điệp (value proposition), widget Facebook nổi che nội dung trên mobile. | Khách hàng kỹ sư/chủ đầu tư xem trên điện thoại khó tìm thông số, tỷ lệ thoát cao, Core Web Vitals kém. | Thiết kế Mobile-first, Hero có định vị thương hiệu + KPI thật + CTA rõ ràng, thanh hành động nhanh (Gọi/Báo giá) gọn gàng trên mobile. |
| **Bản tiếng Anh (`/en/`)** | Chưa đồng bộ: sai chính tả (*"Investiment"*, *"temperature blood"*), chỉ có 3 sản phẩm (so với 45 bản Việt), mục Dự án & Tin tức trống, địa chỉ chi nhánh cũ (Mễ Trì Hạ thay vì Linh Đàm & Điện Biên Phủ), nút "Read more" trỏ nhầm vào file ảnh. | Mất uy tín với đối tác quốc tế, nhà thầu EPC nước ngoài (Vestas, Siemens-Gamesa, tổng thầu FDI) và bị Google phạt nội dung mỏng (thin content). | Kiến trúc song ngữ 100% đồng bộ VI/EN cho toàn bộ trang, dữ liệu sản phẩm, dự án, giải pháp, tin tức, kèm chuẩn `hreflang`. |
| **Lỗi điều hướng & Dữ liệu** | Nút "Xem thêm" ở Case Studies trỏ về `/form-tu-van/` bị redirect về trang chủ; phân trang `/du-an/page/2/` lặp lại trang 1; 3 danh mục sản phẩm & trang Tuyển dụng ghi *"Dữ liệu đang cập nhật"*; một số lỗi chính tả (*"phự hợp"*, *"sói mòn"*). | Đứt gãy trải nghiệm người dùng và làm lãng phí crawl budget của bot tìm kiếm. | Chuẩn hóa kiến trúc thông tin (IA), loại bỏ trang rỗng/link gãy, sửa toàn bộ lỗi chính tả và bổ sung bộ lọc danh mục tức thì. |
| **Khai thác năng lực thật** | Có nhiều công trình tầm cỡ quốc gia (Alumin Nhân Cơ 297.000 m² HDPE + 670.000 m² vải địa, Hầm Đèo Cả 100.000 m² PVC, 3 nhà máy Điện gió Quảng Trị 3×48MW, Nhiệt điện Mông Dương, Nghi Sơn, Vũng Áng…) nhưng bị chôn sâu trong bài viết. | Không tạo được niềm tin tức thì (Trust & Authority) ngay ở màn hình đầu tiên. | Đưa số liệu thực tế lên dải KPI trang chủ, gắn thẻ đối tác chính hãng (HUITEX, GSE, SOLMAX, FOSROC, GRACE, OVM), hiển thị năng lực rõ ràng. |
| **Chuẩn SEO / AEO / AIO / GEO** | Thiếu Schema JSON-LD (`Organization`, `Product`, `FAQPage`, `BreadcrumbList`), không có `llms.txt`, thiếu bảng thông số cấu trúc chuẩn để AI trích xuất. | Bỏ lỡ toàn bộ lưu lượng truy cập từ Google AI Overviews và các công cụ tìm kiếm AI thế hệ mới. | Tích hợp hoàn chỉnh hệ sinh thái SEO + AEO + AIO + GEO: Schema đồ thị thực thể, khối trả lời nhanh, bảng so sánh kỹ thuật, FAQ chuẩn kỹ sư và `llms.txt`. |
| **Khả năng tiếp cận (A11y)** | Thiếu skip-link, tương phản chữ màu xanh nhạt trên nền trắng yếu, thiếu nhãn ARIA cho menu/carousel/form. | Khó truy cập bằng bàn phím, trình đọc màn hình và không đạt chuẩn dự án doanh nghiệp lớn. | Đạt chuẩn **WCAG 2.1 Level AA**: độ tương phản ≥ 4.5:1, hỗ trợ bàn phím đầy đủ, `aria-label`/`aria-expanded`, `prefers-reduced-motion`. |

---

## 2. Định hướng Ý tưởng Thiết kế (Design Concept & Design System)

### 2.1. Phong cách chủ đạo: *"Precision Engineering & Sustainable Infrastructure"*
Thay vì phong cách web giới thiệu cũ dàn trải nhiều banner, giao diện mới lấy cảm hứng từ các tập đoàn vật liệu địa kỹ thuật và hóa chất xây dựng hàng đầu thế giới (như Solmax, Sika, Fosroc, Maccaferri):
- **Tối giản có cấu trúc (Structured Minimalism):** Bố cục lưới kỹ thuật rõ ràng, khoảng trắng thoáng, nhấn mạnh vào dữ liệu kỹ thuật, tiêu chuẩn (ASTM, GRI-GM13, EN 2001, TCVN) và hình ảnh thi công công trình thực tế.
- **Kế thừa nhận diện Trường Phát:** Giữ nguyên logo hình tròn TP xanh–đỏ đặc trưng, nâng cấp bảng màu sang tông công nghiệp hiện đại và có độ tương phản cao.

### 2.2. Hệ thống màu sắc đồng bộ Logo mới Trường Phát (Đạt chuẩn WCAG 2.1 AA)
Trích xuất trực tiếp từ nhận diện logo mới **TRƯỜNG PHÁT — Together We Build A Bright Future** (biểu tượng con đường TP hình thoi màu Xanh Lục Bảo & Xanh Lá Mạ trên kiến trúc kính xanh đậm):

| Vai trò | Mã màu | Ứng dụng |
|---|---|---|
| **Deep Pine Canopy (Tối kiến trúc)** | `#071A12` & `#0C291E` | Topbar, Footer, nền khối tối, tiêu đề chính & header bảng — mô phỏng mặt kính tòa nhà kiến trúc xanh sang trọng, vững chãi. |
| **Brand Emerald Green (Màu chính Logo)** | `#0F9443` / `#0B7A37` (hover `#085E2A`) | Màu chữ TRƯỜNG PHÁT & biểu tượng TP; tinh chỉnh `#0B7A37` cho nút nền trắng đạt tương phản **5.4:1 (AA+)** và hover **7.8:1 (AAA)**. |
| **Eco Lime Accent (Điểm nhấn Logo)** | `#8CC343` (hover `#9FD458`) | Màu nhấn từ logo & slogan; làm nút CTA nổi bật trên nền tối (chữ `#061810` đạt tương phản **8.9:1 AAA**), thanh tiến trình Hero Slider và chỉ số KPI. |
| **Botanical Alabaster Canvas** | `#FFFFFF` & `#F4F8F5` | Nền nội dung chính và các dải xen kẽ ánh xanh cực nhẹ giúp hòa hợp tự nhiên với ảnh công trình & logo xanh. |
| **Forest Ink & Muted** | `#0E1F16` & `#4A6154` | Văn bản chính (tương phản > 15:1) và văn bản phụ (tương phản > 6.8:1). |

### 2.3. Hệ thống chữ (Typography)
- **Font chính:** `Be Vietnam Pro` — Bộ chữ thiết kế tối ưu riêng cho dấu tiếng Việt, cực kỳ sắc nét cả tiếng Việt lẫn tiếng Anh, có hệ thống Fallback an toàn (`system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`).
- **Font thông số kỹ thuật:** `JetBrains Mono` — Dùng cho mã tiêu chuẩn (`GRI-GM13`, `ASTM D5199`, `>120 MPa`), khối lượng công trình (`297,000 m²`), hotline và mã sản phẩm (SKU).
- **Fluid Scale:** Dùng `clamp()` CSS để cỡ chữ tự co giãn mượt mà từ màn hình 360px đến 1920px mà không gãy dòng.

### 2.4. Responsive đa thiết bị (Mobile-First Breakpoints)
- **Mobile (`360px – 639px`):** 1 cột, menu dạng Off-canvas Drawer tích hợp sẵn chuyển ngôn ngữ VI/EN và ô tìm kiếm, bảng thông số có thanh cuộn ngang chống tràn, **Mobile Quick-Action Bar** cố định đáy màn hình (Gọi Hotline • Gửi Báo Giá • Danh mục).
- **Tablet (`640px – 1023px`):** Lưới 2 cột cho Sản phẩm / Dự án / Tin tức, lọc danh mục dạng chip cuộn ngang chạm mượt.
- **Desktop (`1024px – 1440px+`):** Container tối đa `1280px`, Mega-menu trực quan cho 8 nhóm sản phẩm & 11 ngành ứng dụng, bố cục 2 cột (nội dung + thanh điều hướng/RFQ sticky) ở các trang chi tiết.

---

## 3. Kiến trúc Thông tin (Sitemap đầy đủ các trang con — Song ngữ VI/EN)

Tất cả 13 trang/mẫu trang dưới đây đều được dựng hoàn chỉnh trong bản Demo HTML/CSS/JS kèm bộ dữ liệu thật:

1. **Trang chủ (`index.html` | `/vi/` & `/en/`):** Hero định vị & ảnh thi công thật → Thanh KPI năng lực → 8 Danh mục sản phẩm → Sản phẩm tiêu biểu có lọc nhanh → 11 Ngành ứng dụng → Dự án trọng điểm quốc gia → Giải pháp kỹ thuật → Bảng so sánh vật liệu (AIO/GEO) → Đối tác & Khách hàng (EVN, Vinacomin, CC1, HUITEX, GSE, FOSROC, GRACE) → FAQ kỹ thuật (AEO) → Tin tức mới → Khối CTA nhận báo giá.
2. **Giới thiệu (`gioi-thieu.html`):** Hồ sơ năng lực, triết lý "Bền vững", sứ mệnh – tầm nhìn, 7 mảng kinh doanh cốt lõi, hệ sinh thái đối tác sản xuất quốc tế, cam kết chất lượng & tiêu chuẩn.
3. **Sản phẩm (`san-pham.html`):** Toàn bộ danh mục sản phẩm thật (được tổ chức khoa học theo 8 nhóm, hỗ trợ tìm kiếm tức thì theo tên/ứng dụng/thương hiệu, lọc theo nhóm, sắp xếp).
4. **Chi tiết sản phẩm (`chi-tiet-san-pham.html?slug=...`):** Hỗ trợ hiển thị động cho mọi sản phẩm trong danh mục — gồm: Breadcrumb, ảnh sản phẩm, **Tóm tắt nhanh cho AI/Kỹ sư (Quick Spec Capsule)**, bảng thông số kỹ thuật chuẩn (ASTM/GRI/EN), ứng dụng, ưu điểm, hướng dẫn thi công, nút tải Catalogue/TDS, FAQ riêng theo sản phẩm, sản phẩm liên quan và nút **Yêu cầu báo giá sản phẩm này** tự động điền tên sản phẩm vào form.
5. **Ứng dụng theo ngành (`ung-dung.html`):** Đầy đủ 11 lĩnh vực từ website gốc (Giao thông, Môi trường, Năng lượng/Điện lực & Điện gió, Thủy lợi, Xây dựng dân dụng, Xử lý nước, Xăng dầu, Hóa chất, Hàng không, Đường sắt, Công nghiệp) kèm sơ đồ vật liệu khuyến nghị cho từng ngành.
6. **Giải pháp kỹ thuật (`giai-phap.html`):** 8 giải pháp chuyên sâu (Chống thấm môi trường & dân dụng, Địa kỹ thuật gia cường nền yếu, Vật tư cầu đường, Vữa & Neo cường độ cao, Sửa chữa bê tông, Sàn công nghiệp, Phụ gia bê tông, Keo dán kết cấu) + Quy trình 5 bước triển khai EPC/cung ứng.
7. **Dự án tiêu biểu (`du-an.html`):** Bộ sưu tập các dự án thật tiêu biểu của Trường Phát, có bộ lọc theo lĩnh vực (Năng lượng & Điện gió, Môi trường & Bãi rác, Giao thông & Hầm, Khai khoáng & Công nghiệp, Đô thị & Dân dụng).
8. **Chi tiết dự án (`chi-tiet-du-an.html?slug=...`):** Hồ sơ Case Study chuẩn kỹ thuật: Chủ đầu tư, địa điểm, quy mô/khối lượng vật tư, thời gian hoàn thành, Thách thức – Giải pháp – Kết quả (Challenge / Solution / Result), vật liệu đã cung cấp (liên kết trực tiếp sang trang sản phẩm).
9. **Tin tức & Kiến thức (`tin-tuc.html`):** Phân loại theo 4 chuyên mục thật (Tin công ty, Tin chuyên ngành, Tin tổng hợp, Tin cổ đông) + Kiến thức kỹ thuật chuẩn SEO.
10. **Chi tiết bài viết (`chi-tiet-tin-tuc.html?slug=...`):** Mục lục tự động (TOC), hộp "Điểm chính cần nắm" (Key Takeaways cho AIO/GEO), thông tin tác giả chuyên gia (E-E-A-T), bài viết liên quan.
11. **Thư viện kỹ thuật (`thu-vien.html`):** 3 tab chuẩn từ trang cũ được nâng cấp: Tài liệu kỹ thuật (TDS/Biện pháp thi công bơm keo PU, xử lý nứt bê tông), Thư viện hình ảnh công trình (có Lightbox phóng to), Thư viện Video thi công.
12. **Tuyển dụng (`tuyen-dung.html`):** Thay thế trang "Đang cập nhật" bằng trang Tuyển dụng chuyên nghiệp: Văn hóa kỹ sư Trường Phát, các vị trí thường tuyển (Kỹ sư Địa kỹ thuật, Kỹ sư Kinh doanh B2B, Kỹ sư Thi công hàn HDPE) kèm modal nộp hồ sơ nhanh.
13. **Liên hệ & Yêu cầu báo giá (`lien-he.html`):** Thông tin chính xác 2 chi nhánh **Hà Nội (Bán đảo Linh Đàm)** và **TP. Hồ Chí Minh (692 Điện Biên Phủ)**, hotline kỹ thuật, bản đồ, biểu mẫu yêu cầu báo giá (RFQ) có phân loại nhu cầu/khối lượng/khu vực.

---

## 4. Chiến lược Tối ưu Chuẩn SEO / AEO / AIO / GEO

### 4.1. Technical SEO & International SEO (Song ngữ)
- **URL ngữ nghĩa & Song ngữ rõ ràng:** `/vi/san-pham/mang-chong-tham-hdpe` ↔ `/en/products/hdpe-geomembrane` (trong CI4 cấu hình route đầy đủ, kèm thẻ `<link rel="alternate" hreflang="vi" ...>`, `hreflang="en"`, `hreflang="x-default"` và `<link rel="canonical">`).
- **Semantic HTML5 chuẩn mực:** Mỗi trang chỉ có đúng 1 thẻ `<h1>`, cấu trúc `<h2> → <h3>` mạch lạc, sử dụng đúng thẻ `<main>`, `<nav>`, `<article>`, `<section>`, `<aside>`, `<time>`, `<figure>/<figcaption>`.
- **Core Web Vitals Target:** LCP < 2.0s, INP < 100ms, CLS < 0.05 (kích thước ảnh rõ ràng, lazy loading, CSS tối ưu không chặn render).

### 4.2. AEO — Answer Engine Optimization (Tối ưu công cụ trả lời)
- **Direct Answer Capsules (40–60 từ):** Ngay dưới tiêu đề H1/H2 của mỗi nhóm sản phẩm & giải pháp có đoạn định nghĩa cô đọng, trả lời thẳng câu hỏi *"Là gì? Dùng để làm gì? Tiêu chuẩn nào?"* để các bộ máy tìm kiếm trích xuất làm Featured Snippet / Voice Answer.
- **Cấu trúc câu hỏi – đáp thực tế (`FAQPage` Schema):** Biên soạn câu hỏi kỹ thuật thường gặp của chủ đầu tư & kỹ sư thiết kế (độ dày HDPE cho bãi rác/hồ nuôi tôm, quy đổi chống thấm GCL = 90cm đất sét, cường độ nén >120 MPa của vữa tuabin điện gió Conbextra VG…).

### 4.3. AIO — AI Overview Optimization (Tối ưu Google AI Overviews)
- **Bảng so sánh & Ma trận kỹ thuật chuẩn hóa:** Sử dụng thẻ `<table>` có `<thead>`, `<th scope="col">`, đơn vị đo lường rõ ràng (`mm`, `kN/m`, `MPa`, `m²`, `năm`) giúp thuật toán AI Overview dễ dàng tổng hợp bảng so sánh vật liệu (HDPE vs GCL vs PVC vs EPDM).
- **Tín hiệu E-E-A-T mạnh mẽ:** Công bố rõ nguồn gốc thương hiệu đối tác (HUITEX Đài Loan, GSE Thái Lan, SOLMAX Malaysia, FOSROC, GRACE, OVM), số liệu dự án đã nghiệm thu thực tế (EVN, Vinacomin, Đèo Cả, Nghi Sơn), địa chỉ 2 văn phòng thực tế tại Hà Nội & TP.HCM.

### 4.4. GEO — Generative Engine Optimization (Tối ưu trích dẫn AI tạo sinh: ChatGPT, Perplexity, Claude, Gemini)
- **Tệp `/llms.txt` (chuẩn mở GEO):** Cung cấp bản đồ tri thức dạng Markdown cô đọng tại thư mục gốc để các AI Agent đọc chính xác thông tin công ty, danh mục sản phẩm, năng lực dự án và thông tin liên hệ chính thức của Trường Phát JSC mà không bị nhiễu HTML.
- **Đồ thị thực thể JSON-LD liên kết (`@graph`):** Kết nối xuyên suốt `Organization` ↔ `LocalBusiness` (Hà Nội & TP.HCM) ↔ `Product` ↔ `Service` ↔ `Project` ↔ `FAQPage` ↔ `BreadcrumbList` bằng `@id` nhất quán.
- **Tối ưu cấu trúc `robots.txt`:** Cho phép rõ ràng các bot tìm kiếm & AI trích dẫn hợp lệ (`Googlebot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`) lập chỉ mục nội dung công khai, đồng thời chặn khu vực `/admin/` và URL tham số rác.

---

## 5. Checklist Khả năng Tiếp cận (Accessibility — WCAG 2.1 AA)

- [x] Liên kết **Bỏ qua đến nội dung chính (Skip to main content)** hiển thị khi nhấn `Tab`.
- [x] Độ tương phản màu chữ đạt ≥ 4.5:1 (văn bản thường) và ≥ 3:1 (chữ lớn/thành phần UI).
- [x] Vòng tiêu điểm (`:focus-visible`) rõ nét cho toàn bộ nút, liên kết, ô nhập liệu, tab và accordion.
- [x] Quản lý trạng thái ARIA đầy đủ (`aria-expanded`, `aria-controls`, `aria-current="page"`, `role="dialog"`, `aria-modal="true"`, `aria-live="polite"` cho thông báo kết quả tìm kiếm/bộ lọc/form).
- [x] Ảnh có thuộc tính `alt` mô tả chính xác ngữ cảnh công trình/sản phẩm theo đúng ngôn ngữ đang chọn (VI/EN).
- [x] Tôn trọng tùy chọn người dùng `@media (prefers-reduced-motion: reduce)` để tắt hiệu ứng chuyển động.
