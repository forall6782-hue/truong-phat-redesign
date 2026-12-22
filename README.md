# Thiết kế lại Website `truong-phat.vn` — Chuẩn Hiện Đại, SEO/AEO/AIO/GEO, Song ngữ VI/EN & Đặc tả CodeIgniter 4

**Đơn vị:** Công ty Cổ phần Thương mại Đầu tư Trường Phát (**Truong Phat Investment Trading JSC**)

## 1. Cấu trúc gói bàn giao

```text
truong-phat-redesign/
├── README.md                                     # Tài liệu hướng dẫn này
├── docs/
│   ├── 01-redesign-concept-seo-aeo-aio-geo.md    # Ý tưởng thiết kế lại, Audit hiện trạng, UX/UI & Chiến lược SEO/AEO/AIO/GEO + WCAG 2.1 AA
│   └── 02-codeigniter4-technical-spec.md         # Đặc tả kỹ thuật chi tiết xây dựng trên CodeIgniter 4 (Kiến trúc, DB MySQL, Routes, i18n, CMS, Bảo mật)
└── demo/                                         # Bản Demo HTML/CSS/JS đầy đủ 13 trang con + 76 ảnh thật từ truong-phat.vn
    ├── index.html                                # 1. Trang chủ
    ├── gioi-thieu.html                           # 2. Giới thiệu & Hồ sơ năng lực
    ├── san-pham.html                             # 3. Danh mục Sản phẩm (8 nhóm, lọc & tìm kiếm tức thì)
    ├── chi-tiet-san-pham.html                    # 4. Chi tiết Sản phẩm (động theo ?slug=..., bảng thông số ASTM/GRI, FAQ, JSON-LD)
    ├── ung-dung.html                             # 5. Ứng dụng theo 11 ngành hạ tầng
    ├── giai-phap.html                            # 6. 8 Giải pháp kỹ thuật & Case Studies
    ├── du-an.html                                # 7. Dự án tiêu biểu (lọc theo 5 lĩnh vực)
    ├── chi-tiet-du-an.html                       # 8. Chi tiết Dự án (động theo ?slug=..., Thách thức - Giải pháp - Kết quả)
    ├── tin-tuc.html                              # 9. Tin tức & Kiến thức chuyên ngành
    ├── chi-tiet-tin-tuc.html                     # 10. Chi tiết Bài viết (Key Takeaways AIO/GEO, E-E-A-T)
    ├── thu-vien.html                             # 11. Thư viện kỹ thuật (TDS/PDF, Ảnh Lightbox, Video)
    ├── tuyen-dung.html                           # 12. Tuyển dụng
    ├── lien-he.html                              # 13. Liên hệ 2 chi nhánh Hà Nội & TP.HCM + Form Báo giá (RFQ)
    ├── llms.txt                                  # Tệp chuẩn GEO/AIO cho AI Search (ChatGPT, Gemini, Perplexity, Claude)
    ├── robots.txt                                # Cấu hình lập chỉ mục SEO & AI Crawlers
    ├── sitemap.xml                               # Sitemap mẫu song ngữ kèm hreflang
    └── assets/
        ├── css/style.css                         # Design System Mobile-first, WCAG 2.1 AA
        ├── js/data.js                            # Toàn bộ dữ liệu thật song ngữ VI/EN từ truong-phat.vn
        ├── js/i18n.js                            # Bộ chuyển ngôn ngữ VI ↔ EN tức thì
        ├── js/app.js                             # Điều hướng, tìm kiếm, modal báo giá, lightbox, JSON-LD động
        └── images/                               # 76 hình ảnh thật tải trực tiếp từ truong-phat.vn (ưu tiên ảnh gốc độ phân giải cao)
```

## 2. Hướng dẫn xem Demo ngay lập tức

- **Cách 1 (Nhanh nhất):** Giải nén file ZIP và nhấp đúp mở tệp `demo/index.html` bằng bất kỳ trình duyệt hiện đại nào (Chrome, Edge, Safari, Firefox). Toàn bộ 13 trang, bộ lọc, tìm kiếm, modal báo giá và chuyển đổi ngôn ngữ **VI / EN** hoạt động hoàn toàn offline mà không cần cài đặt server.
- **Cách 2 (Chạy qua máy chủ nội bộ):** Mở terminal trong thư mục `demo/` và chạy `npx serve .` hoặc `python -m http.server 8080`, sau đó mở `http://localhost:8080`.
- **Kiểm thử Mobile:** Nhấn `F12` trên trình duyệt → bật chế độ thiết bị di động (`Ctrl+Shift+M`) và thử ở kích thước `390×844` (iPhone) hoặc `768×1024` (iPad) để trải nghiệm thanh hành động nhanh dưới đáy màn hình và menu trượt Off-canvas.
