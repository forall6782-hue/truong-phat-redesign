# ĐẶC TẢ KỸ THUẬT CHI TIẾT XÂY DỰNG WEBSITE TRUONG-PHAT.VN TRÊN CODEIGNITER 4

**Phiên bản:** 1.0  
**Nền tảng mục tiêu:** PHP 8.2 / 8.3 + **CodeIgniter 4.5+** + MySQL 8.0 / MariaDB 10.11 + Redis (tuỳ chọn cho cache/session)  
**Ngôn ngữ hỗ trợ:** Song ngữ **Tiếng Việt (`vi`)** & **Tiếng Anh (`en`)**  
**Tiêu chuẩn tuân thủ:** SEO, AEO, AIO, GEO (`llms.txt` & JSON-LD `@graph`), WCAG 2.1 Level AA, OWASP Top 10, Core Web Vitals (LCP < 2.0s, CLS < 0.05).

---

## 1. Tổng quan Kiến trúc Hệ thống (System Architecture)

Hệ thống được xây dựng theo mô hình **Modular MVC + Service-Repository Layer** trên **CodeIgniter 4**, tách biệt hoàn toàn giao diện người dùng (Frontend), hệ quản trị nội dung (Admin CMS), tầng dữ liệu song ngữ (Translation Tables) và động cơ sinh dữ liệu có cấu trúc (SEO/AEO/GEO Engine).

```
┌──────────────────────────────────────────────────────────────────────┐
│                      CDN / Nginx Reverse Proxy                       │
│   HTTP/3 • TLS 1.3 • Gzip/Brotli • WebP/AVIF • Static Asset Cache    │
└──────────────────────────────────┬───────────────────────────────────┘
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│                   CodeIgniter 4.5+ Application                       │
│  ┌─────────────────────┐  ┌──────────────────┐  ┌─────────────────┐ │
│  │ LocaleFilter (vi/en)│  │ Security/CSRF/   │  │ Page/Fragment   │ │
│  │ + Hreflang Resolver │  │ RateLimit Filter │  │ Cache Filter    │ │
│  └──────────┬──────────┘  └────────┬─────────┘  └────────┬────────┘ │
│             ▼                      ▼                     ▼          │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │ Controllers (Frontend / Admin / API / Sitemap / LlmsTxt)       │ │
│  └─────────────────────────────┬──────────────────────────────────┘ │
│                                ▼                                    │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │ Services Layer:                                                │ │
│  │ • CatalogService  • SchemaGraphService (JSON-LD SEO/AEO/GEO)   │ │
│  │ • I18nUrlService  • MediaOptimizerService (WebP/Thumbnails)    │ │
│  │ • RfqNotificationService (Email + Zalo/Telegram Webhook)       │ │
│  └─────────────────────────────┬──────────────────────────────────┘ │
│                                ▼                                    │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │ CI4 Models & Entities (Product, Category, Project, Industry,   │ │
│  │ Solution, Post, LibraryItem, Faq, RfqLead, Job, Setting)       │ │
│  └─────────────────────────────┬──────────────────────────────────┘ │
└────────────────────────────────┼────────────────────────────────────┘
                                 ▼
              ┌─────────────────────────────────────┐
              │  MySQL 8.0 (InnoDB, utf8mb4_unicode)│
              │  + Redis Cache / File Cache         │
              └─────────────────────────────────────┘
```

---

## 2. Cấu trúc Thư mục Dự án CodeIgniter 4

```text
truongphat-ci4/
├── app/
│   ├── Config/
│   │   ├── App.php                 # supportedLocales = ['vi', 'en'], defaultLocale = 'vi'
│   │   ├── Routes.php              # Bilingual routes (/vi/..., /en/...) + Admin + SEO endpoints
│   │   ├── Filters.php             # LocaleFilter, AdminAuthFilter, ThrottleFilter, SecurityHeaders
│   │   └── Seo.php                 # Custom config: brand entity, social links, 2 branches info
│   ├── Controllers/
│   │   ├── BaseController.php      # Inject locale, navigation cache, hreflang pairs, settings
│   │   ├── Frontend/
│   │   │   ├── HomeController.php
│   │   │   ├── AboutController.php
│   │   │   ├── ProductController.php      # index, category, detail, search, downloadTds
│   │   │   ├── IndustryController.php     # 11 ngành ứng dụng
│   │   │   ├── SolutionController.php     # 8 giải pháp kỹ thuật
│   │   │   ├── ProjectController.php      # index, detail
│   │   │   ├── NewsController.php         # index, category, detail
│   │   │   ├── LibraryController.php      # documents, gallery, videos
│   │   │   ├── CareerController.php       # index, apply
│   │   │   ├── ContactController.php      # index, submitRfq
│   │   │   └── SeoController.php          # sitemapXml, llmsTxt, robotsTxt
│   │   └── Admin/
│   │       ├── AuthController.php
│   │       ├── DashboardController.php
│   │       ├── ProductAdminController.php
│   │       ├── ProjectAdminController.php
│   │       ├── PostAdminController.php
│   │       ├── FaqAdminController.php
│   │       ├── RfqAdminController.php
│   │       ├── MediaController.php
│   │       └── SettingController.php
│   ├── Database/
│   │   ├── Migrations/             # Toàn bộ bảng chuẩn hóa song ngữ + JSON specs
│   │   └── Seeds/                  # Seed toàn bộ 45 sản phẩm, dự án, tin tức thật từ truong-phat.vn
│   ├── Entities/
│   ├── Filters/
│   │   ├── LocaleFilter.php
│   │   ├── AdminAuthFilter.php
│   │   ├── ThrottleFilter.php
│   │   └── SecurityHeadersFilter.php
│   ├── Language/
│   │   ├── vi/App.php              # Toàn bộ nhãn giao diện Tiếng Việt
│   │   └── en/App.php              # Toàn bộ nhãn giao diện Tiếng Anh
│   ├── Libraries/
│   │   ├── SchemaGraphBuilder.php  # Bộ dựng JSON-LD @graph (Organization, Product, FAQPage, Project...)
│   │   ├── LlmsTxtGenerator.php    # Tự động tổng hợp /llms.txt từ DB sản phẩm & dự án thật
│   │   └── MediaProcessor.php      # Resize responsive + convert WebP tự động bằng GD/Imagick
│   ├── Models/
│   ├── Services/
│   └── Views/
│       ├── layouts/
│       │   ├── frontend.php        # Master layout: <html lang>, hreflang, JSON-LD, header, footer
│       │   └── admin.php
│       ├── partials/
│       │   ├── header.php
│       │   ├── footer.php
│       │   ├── breadcrumbs.php
│       │   ├── answer_capsule.php  # Khối AEO/AIO tái sử dụng
│       │   ├── faq_block.php
│       │   └── rfq_modal.php
│       ├── frontend/               # 13 view tương ứng 13 trang trong bản Demo
│       └── admin/
├── public/
│   ├── assets/                     # CSS/JS biên dịch (Vite hoặc thuần minified) + uploads/
│   └── index.php
├── writable/                       # cache/, logs/, session/, uploads_private/
├── composer.json
└── .env.example
```

---

## 3. Chiến lược Đa ngôn ngữ (i18n) & Định tuyến URL Song ngữ (Routing)

### 3.1. Nguyên tắc URL Chuẩn SEO Quốc tế
- Không dùng tham số `?lang=en` trên môi trường production. Sử dụng tiền tố locale rõ ràng:
  - Tiếng Việt (mặc định): `https://truong-phat.vn/vi/...` (hoặc root `/` chuyển hướng 301/canonical về `/vi/` hoặc giữ `/` làm `vi` và `/en/` làm `en` — **khuyến nghị giữ `/` làm `vi` để giữ toàn bộ SEO equity từ URL cũ của `truong-phat.vn` và dùng `/en/` cho tiếng Anh!**)
- Bảng ánh xạ URL cũ (WordPress) → URL mới (CodeIgniter 4) được cấu hình bằng bảng `url_redirects` (HTTP **301 Moved Permanently**) để **không mất 100% thứ hạng SEO cũ**.

### 3.2. Cấu hình `app/Config/Routes.php` (Mẫu triển khai)

```php
// SEO / AEO / GEO System Endpoints
$routes->get('sitemap.xml', 'Frontend\SeoController::sitemapIndex');
$routes->get('sitemap-(:segment).xml', 'Frontend\SeoController::sitemapSection/$1');
$routes->get('llms.txt', 'Frontend\SeoController::llmsTxt');
$routes->get('robots.txt', 'Frontend\SeoController::robotsTxt');

// ================= VIETNAMESE ROUTES (Default: vi) =================
$routes->group('', ['filter' => 'locale:vi'], static function ($routes) {
    $routes->get('/', 'Frontend\HomeController::index');
    $routes->get('gioi-thieu', 'Frontend\AboutController::index');
    $routes->get('san-pham', 'Frontend\ProductController::index');
    $routes->get('danh-muc/(:segment)', 'Frontend\ProductController::category/$1');
    $routes->get('san-pham/(:segment)', 'Frontend\ProductController::detail/$1');
    $routes->get('ung-dung', 'Frontend\IndustryController::index');
    $routes->get('ung-dung/(:segment)', 'Frontend\IndustryController::detail/$1');
    $routes->get('giai-phap', 'Frontend\SolutionController::index');
    $routes->get('giai-phap/(:segment)', 'Frontend\SolutionController::detail/$1');
    $routes->get('du-an', 'Frontend\ProjectController::index');
    $routes->get('du-an/(:segment)', 'Frontend\ProjectController::detail/$1');
    $routes->get('tin-tuc', 'Frontend\NewsController::index');
    $routes->get('tin-tuc/(:segment)', 'Frontend\NewsController::detail/$1');
    $routes->get('thu-vien', 'Frontend\LibraryController::index');
    $routes->get('tuyen-dung', 'Frontend\CareerController::index');
    $routes->post('tuyen-dung/ung-tuyen', 'Frontend\CareerController::apply', ['filter' => 'throttle:5,60']);
    $routes->get('lien-he', 'Frontend\ContactController::index');
    $routes->post('api/rfq', 'Frontend\ContactController::submitRfq', ['filter' => 'throttle:5,60']);
    $routes->get('api/search', 'Frontend\ProductController::liveSearch');
});

// ================= ENGLISH ROUTES (Locale: en) =================
$routes->group('en', ['filter' => 'locale:en'], static function ($routes) {
    $routes->get('/', 'Frontend\HomeController::index');
    $routes->get('about-us', 'Frontend\AboutController::index');
    $routes->get('products', 'Frontend\ProductController::index');
    $routes->get('category/(:segment)', 'Frontend\ProductController::category/$1');
    $routes->get('products/(:segment)', 'Frontend\ProductController::detail/$1');
    $routes->get('industries', 'Frontend\IndustryController::index');
    $routes->get('industries/(:segment)', 'Frontend\IndustryController::detail/$1');
    $routes->get('solutions', 'Frontend\SolutionController::index');
    $routes->get('solutions/(:segment)', 'Frontend\SolutionController::detail/$1');
    $routes->get('projects', 'Frontend\ProjectController::index');
    $routes->get('projects/(:segment)', 'Frontend\ProjectController::detail/$1');
    $routes->get('news', 'Frontend\NewsController::index');
    $routes->get('news/(:segment)', 'Frontend\NewsController::detail/$1');
    $routes->get('library', 'Frontend\LibraryController::index');
    $routes->get('careers', 'Frontend\CareerController::index');
    $routes->get('contact', 'Frontend\ContactController::index');
});

// ================= ADMIN CMS ROUTES =================
$routes->group('admin', ['filter' => 'adminAuth'], static function ($routes) {
    $routes->get('/', 'Admin\DashboardController::index');
    $routes->resource('products', ['controller' => 'Admin\ProductAdminController']);
    $routes->resource('projects', ['controller' => 'Admin\ProjectAdminController']);
    $routes->resource('posts', ['controller' => 'Admin\PostAdminController']);
    $routes->resource('faqs', ['controller' => 'Admin\FaqAdminController']);
    $routes->get('rfq', 'Admin\RfqAdminController::index');
    $routes->post('rfq/(:num)/status', 'Admin\RfqAdminController::updateStatus/$1');
});
```

---

## 4. Thiết kế Cơ sở Dữ liệu (Database Schema — MySQL 8.0)

Sử dụng mô hình **Base Table + Translation Table (`*_translations`)** giúp mở rộng sang ngôn ngữ thứ 3 (như tiếng Nhật/Hàn/Trung cho đối tác FDI) mà không cần sửa cấu trúc bảng gốc, đồng thời đánh chỉ mục `UNIQUE(locale, slug)` để tra cứu nhanh và đảm bảo URL song ngữ không trùng lặp.

### 4.1. Danh sách các bảng chính

#### 1) `product_categories` & `product_category_translations`
```sql
CREATE TABLE product_categories (
  id              BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code            VARCHAR(50) NOT NULL UNIQUE,      -- vd: geomembrane, geosynthetics, wind-grout
  icon_key        VARCHAR(50) NULL,
  image_path      VARCHAR(255) NULL,
  sort_order      INT NOT NULL DEFAULT 0,
  is_active       TINYINT(1) NOT NULL DEFAULT 1,
  created_at      DATETIME NULL,
  updated_at      DATETIME NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE product_category_translations (
  id              BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_id     BIGINT UNSIGNED NOT NULL,
  locale          CHAR(2) NOT NULL,                 -- 'vi' | 'en'
  name            VARCHAR(180) NOT NULL,
  slug            VARCHAR(200) NOT NULL,
  short_desc      TEXT NULL,
  answer_capsule  TEXT NULL,                        -- Khối định nghĩa nhanh AEO/AIO (40-60 từ)
  meta_title      VARCHAR(180) NULL,
  meta_desc       VARCHAR(320) NULL,
  UNIQUE KEY uq_cat_locale (category_id, locale),
  UNIQUE KEY uq_cat_slug (locale, slug),
  FOREIGN KEY (category_id) REFERENCES product_categories(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### 2) `products` & `product_translations`
```sql
CREATE TABLE products (
  id                BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_id       BIGINT UNSIGNED NOT NULL,
  sku               VARCHAR(80) NOT NULL UNIQUE,
  brand             VARCHAR(120) NULL,              -- HUITEX, GSE, SOLMAX, FOSROC, GRACE, OVM, TPSEAL
  origin_country    VARCHAR(80) NULL,               -- Taiwan, Thailand, Malaysia, EU, Vietnam
  standards_json    JSON NULL,                      -- ["GRI-GM13", "ASTM D5199", "EN 2001"]
  featured_image    VARCHAR(255) NULL,
  gallery_json      JSON NULL,                      -- Danh sách ảnh thi công/sản phẩm
  tds_file_path     VARCHAR(255) NULL,              -- File PDF Technical Data Sheet
  is_featured       TINYINT(1) NOT NULL DEFAULT 0,
  status            ENUM('draft','published','archived') DEFAULT 'published',
  sort_order        INT NOT NULL DEFAULT 0,
  published_at      DATETIME NULL,
  created_at        DATETIME NULL,
  updated_at        DATETIME NULL,
  deleted_at        DATETIME NULL,
  FOREIGN KEY (category_id) REFERENCES product_categories(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE product_translations (
  id                BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  product_id        BIGINT UNSIGNED NOT NULL,
  locale            CHAR(2) NOT NULL,
  name              VARCHAR(220) NOT NULL,
  slug              VARCHAR(240) NOT NULL,
  answer_capsule    TEXT NOT NULL,                  -- Tóm tắt chuẩn AEO/GEO ngay dưới H1
  summary           TEXT NULL,
  description_html  LONGTEXT NULL,
  specs_json        JSON NULL,                      -- [{"param":"Độ dày","value":"0.5 - 2.0 mm","standard":"ASTM D5199"}]
  applications_json JSON NULL,                      -- Danh sách ứng dụng thực tế
  advantages_json   JSON NULL,                      -- Danh sách ưu điểm kỹ thuật
  image_alt         VARCHAR(255) NULL,
  meta_title        VARCHAR(180) NULL,
  meta_desc         VARCHAR(320) NULL,
  UNIQUE KEY uq_prod_locale (product_id, locale),
  UNIQUE KEY uq_prod_slug (locale, slug),
  FULLTEXT KEY ft_prod_search (name, summary, answer_capsule),
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### 3) `projects` & `project_translations` + Bảng nối `project_products`
```sql
CREATE TABLE projects (
  id                BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  sector_code       VARCHAR(50) NOT NULL,           -- energy, environment, transport, mining, urban
  client_name       VARCHAR(200) NULL,              -- Vinacomin, EVN, Đèo Cả JSC...
  location          VARCHAR(180) NULL,
  completion_year   SMALLINT NULL,
  investment_value  VARCHAR(100) NULL,              -- vd: "16,800 tỷ VND"
  key_metrics_json  JSON NULL,                      -- [{"label_vi":"Màng HDPE","value":"297,000 m²"}]
  featured_image    VARCHAR(255) NULL,
  gallery_json      JSON NULL,
  is_featured       TINYINT(1) DEFAULT 0,
  status            ENUM('draft','published') DEFAULT 'published',
  created_at        DATETIME NULL,
  updated_at        DATETIME NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE project_translations (
  id                BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  project_id        BIGINT UNSIGNED NOT NULL,
  locale            CHAR(2) NOT NULL,
  title             VARCHAR(240) NOT NULL,
  slug              VARCHAR(255) NOT NULL,
  summary           TEXT NULL,
  challenge_html    TEXT NULL,                      -- Thách thức kỹ thuật
  solution_html     TEXT NULL,                      -- Giải pháp Trường Phát cung cấp
  result_html       TEXT NULL,                      -- Kết quả nghiệm thu
  meta_title        VARCHAR(180) NULL,
  meta_desc         VARCHAR(320) NULL,
  UNIQUE KEY uq_proj_locale (project_id, locale),
  UNIQUE KEY uq_proj_slug (locale, slug),
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE project_products (
  project_id        BIGINT UNSIGNED NOT NULL,
  product_id        BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (project_id, product_id),
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB;
```

#### 4) Các bảng mở rộng cần thiết
- **`industries` & `industry_translations`**: 11 lĩnh vực ứng dụng (Giao thông, Môi trường, Xây dựng dân dụng, Xử lý nước, Ngành điện, Xăng dầu, Hóa chất, Thủy lợi, Hàng không, Đường sắt, Công nghiệp) + bảng nối `industry_products`.
- **`solutions` & `solution_translations`**: 8 giải pháp kỹ thuật (Chống thấm, Phụ gia, Sàn công nghiệp, Vữa & Neo, Keo dán, Sửa chữa bê tông, Địa kỹ thuật, Vật tư cầu).
- **`posts` & `post_translations`**: Tin tức & Bài viết kỹ thuật (có trường `author_name`, `author_title` phục vụ E-E-A-T, `key_takeaways_json` phục vụ AIO/GEO, `category_code`).
- **`faqs` & `faq_translations`**: Kho câu hỏi AEO đa ngôn ngữ, gắn đa hình (`entity_type`: `global` | `product` | `solution` | `industry`, `entity_id`) để tự động xuất `FAQPage` JSON-LD đúng từng trang.
- **`library_items` & `library_translations`**: Tài liệu PDF/TDS, Thư viện ảnh công trình, Video thi công.
- **`rfq_leads`**: Lưu yêu cầu báo giá (`full_name`, `company`, `email`, `phone`, `branch` ['HN'|'HCM'], `product_id`, `quantity_note`, `project_location`, `message`, `source_url`, `locale`, `status` ['new'|'contacted'|'quoted'|'won'|'lost'], `ip_hash`, `created_at`).
- **`url_redirects`**: Bảng chuyển hướng 301 từ các đường dẫn WordPress cũ (`old_path`, `new_path`, `status_code`, `hit_count`).
- **`users` & `audit_logs`**: Tài khoản quản trị phân quyền RBAC (`super_admin`, `editor`, `sales_rfq`) sử dụng `password_hash(..., PASSWORD_ARGON2ID)` hoặc tích hợp **CodeIgniter Shield**.

---

## 5. Thiết kế Động cơ SEO / AEO / AIO / GEO trong CodeIgniter 4

### 5.1. `SchemaGraphBuilder` (`app/Libraries/SchemaGraphBuilder.php`)
Thay vì viết cứng thẻ JSON-LD rời rạc trong từng view, xây dựng 1 thư viện tạo đồ thị `@graph` chuẩn Schema.org:
- **Mọi trang:** Tự động gắn `Organization` (`@id: https://truong-phat.vn/#organization`, logo, sameAs Facebook, 2 `department` LocalBusiness tại Hà Nội & TP.HCM), `WebSite` (`SearchAction`), và `BreadcrumbList`.
- **Trang Sản phẩm:** Tự động gắn `Product` (`name`, `sku`, `brand`, `manufacturer`, `description`, `image`, `additionalProperty` sinh từ `specs_json` để Google/AI đọc từng thông số kỹ thuật!) + `FAQPage` nếu sản phẩm có FAQ.
- **Trang Dự án:** Gắn `Project` / `Article` với thông tin chủ đầu tư, vị trí địa lý (`location`), vật liệu đã sử dụng (`mentions` trỏ về `@id` sản phẩm).
- **Trang Tin tức:** Gắn `TechArticle` / `NewsArticle` với `author` (`Person` có chức danh kỹ sư), `datePublished`, `dateModified`, `publisher`.

### 5.2. Tự động sinh `/llms.txt` (`app/Libraries/LlmsTxtGenerator.php`)
- Route `GET /llms.txt` trả về `Content-Type: text/plain; charset=utf-8`, được cache 6 giờ (xóa cache ngay khi Admin cập nhật Sản phẩm/Dự án).
- Tự động tổng hợp danh sách sản phẩm mới nhất, thông số chính, dự án trọng điểm, thông tin 2 chi nhánh và đường dẫn trang tương ứng (cả VI và EN) giúp ChatGPT, Claude, Gemini và Perplexity trích dẫn chính xác 100% số liệu của Trường Phát.

### 5.3. Tự động sinh `sitemap.xml` có `xhtml:link hreflang`
- Chia nhỏ thành `sitemap-pages.xml`, `sitemap-products.xml`, `sitemap-projects.xml`, `sitemap-news.xml`.
- Mỗi `<url>` đều kèm cặp `<xhtml:link rel="alternate" hreflang="vi" .../>`, `<xhtml:link rel="alternate" hreflang="en" .../>` và `x-default`.

---

## 6. Đặc tả Hệ quản trị Nội dung (Admin CMS)

1. **Dashboard điều hành:** Thống kê số lượng RFQ mới theo tuần/chi nhánh (Hà Nội vs TP.HCM), sản phẩm được quan tâm nhiều nhất, trạng thái hoàn thiện bản dịch EN (cảnh báo ngay nếu có bài VI chưa dịch EN — tránh lặp lại lỗi website cũ!).
2. **Trình soạn thảo Song ngữ Side-by-Side (Tab VI / EN):**
   - Nhập `Answer Capsule` (có bộ đếm 40–60 từ hỗ trợ chuẩn AEO).
   - Trình nhập **Bảng thông số kỹ thuật** dạng bảng động (Parameter / Value / Standard) lưu thành JSON thay vì gõ HTML lộn xộn.
   - Xem trước **Google SERP Preview** và kiểm tra độ dài `meta_title` / `meta_desc`.
3. **Quản lý Media thông minh:** Khi tải ảnh lên, `MediaProcessor` tự động tạo 3 kích thước responsive (`400w`, `800w`, `1400w`), nén định dạng **WebP**, và **bắt buộc nhập `alt` text** trước khi chèn bài.
4. **Quản lý Yêu cầu Báo giá (Mini-CRM RFQ):** Nhận thông báo tức thì qua Email (SMTP/SES) + Telegram/Zalo OA cho đúng chi nhánh (Miền Bắc → Hà Nội, Miền Nam → TP.HCM), theo dõi trạng thái xử lý và xuất Excel.
5. **Quản lý Redirect 301:** Cho phép SEOer kiểm tra và ánh xạ toàn bộ URL cũ của WordPress sang URL mới mà không cần sửa code.

---

## 7. Bảo mật, Hiệu năng & Triển khai (Security, Performance & DevOps)

### 7.1. Bảo mật (Security Checklist)
- **CSRF Protection:** Bật mặc định CI4 `CSRF` trên toàn bộ form (`POST`), tự động xoay token.
- **XSS Prevention:** Mọi output trong View dùng `esc($val, 'html' | 'attr' | 'url' | 'js')`; nội dung Rich Text từ CMS được lọc qua `HTMLPurifier` trước khi lưu.
- **SQL Injection:** Chỉ dùng Query Builder / Model binding của CI4, tuyệt đối không nối chuỗi SQL.
- **Rate Limiting (`ThrottleFilter`):** Giới hạn tối đa 5 yêu cầu/phút/IP cho form Liên hệ/Báo giá & đăng nhập Admin + tích hợp Honeypot ẩn chống spam bot (không làm phiền người dùng bằng CAPTCHA rườm rà trừ khi phát hiện bất thường).
- **Security Headers (`SecurityHeadersFilter`):** `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Content-Security-Policy` (CSP).
- **Upload Validation:** Chỉ cho phép `jpg/jpeg/png/webp` cho ảnh và `pdf` cho TDS/CV, đổi tên file ngẫu nhiên, lưu file CV tuyển dụng ở thư mục ngoài `public/` (`writable/uploads_private/`).

### 7.2. Hiệu năng (Performance Optimization)
- **Page & Fragment Cache:** Cache toàn trang cho khách vãng lai bằng Redis/File (TTL 30 phút), tự động invalidate theo tag khi Admin bấm Lưu.
- **Database Indexing:** Đánh index cho `(status, is_featured, sort_order)`, `(locale, slug)`, và `FULLTEXT` cho tìm kiếm sản phẩm.
- **Frontend Asset Budget:** Tổng kích thước CSS + JS < 50 KB (gzipped), không dùng jQuery/Bootstrap nặng nề, ảnh dùng `loading="lazy"` + `decoding="async"` + `fetchpriority="high"` cho ảnh Hero LCP.

### 7.3. Quy trình Chuyển đổi dữ liệu từ WordPress cũ (Migration Plan)
1. **Giai đoạn 1 (Tuần 1–2):** Khởi tạo CI4, chạy Migrations, dựng Master Layout + Design System + SEO/AEO/GEO Engine.
2. **Giai đoạn 2 (Tuần 3–4):** Xây dựng Admin CMS, viết Script CLI (`php spark migrate:wp`) bóc tách toàn bộ 45 sản phẩm, dự án, tin tức và ảnh từ WordPress hiện tại sang DB mới; rà soát lỗi chính tả và hoàn thiện 100% bản dịch tiếng Anh.
3. **Giai đoạn 3 (Tuần 5):** Nạp bảng Redirect 301 cho tất cả URL cũ, kiểm thử đa thiết bị (iOS Safari, Android Chrome, Desktop), kiểm thử Lighthouse (Performance ≥ 95, Accessibility ≥ 95, Best Practices = 100, SEO = 100) và kiểm tra Schema qua Google Rich Results Test.
4. **Giai đoạn 4 (Tuần 6):** Triển khai Production (Nginx + PHP-FPM 8.3 + MySQL 8 + SSL Let's Encrypt/Cloudflare), gửi `sitemap.xml` lên Google Search Console & Bing Webmaster Tools, xác nhận `/llms.txt` hoạt động.

---

## 8. Tiêu chí Nghiệm thu (Acceptance Criteria)

- [ ] 100% trang con hoạt động mượt mà với 2 ngôn ngữ VI/EN, không còn trang rỗng hoặc link gãy.
- [ ] Google Lighthouse đạt: **Performance ≥ 95**, **Accessibility ≥ 95**, **Best Practices = 100**, **SEO = 100** trên cả Mobile và Desktop.
- [ ] Google Rich Results Test không có lỗi cho `Organization`, `Product`, `FAQPage`, `BreadcrumbList`, `Article`.
- [ ] Kiểm thử hiển thị đạt chuẩn trên các kích thước: `360×800` (Android), `390×844` (iPhone), `768×1024` (iPad), `1280×800` & `1920×1080` (Desktop).
- [ ] Form Báo giá (RFQ) gửi email thành công trong < 3 giây, lưu DB đầy đủ và chống spam hiệu quả.
- [ ] Chân trang (Footer) hiển thị dòng chữ `Thiết kế web bởi HPSOFT.VN` dạng văn bản thuần (không gắn thẻ liên kết `<a>` trỏ về HPSOFT.VN).
