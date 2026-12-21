// src/data/projectsData.js
import { images } from "../assets";

export const projectsData = [
  {
    slug: "skill-persistent-memory-bank",
    period: "12/2026",
    exactDates: "06/12/2026",
    title: "Full Project Context — Persistent Memory Bank Skill",
    subtitle:
      "Bộ nhớ dự án dùng chung giữa các AI Coding Agent (Antigravity, Claude Code, Cursor)",
    description:
      "Bộ nhớ dự án dùng chung giữa các AI Coding Agent (Antigravity, Claude Code, Cursor). Lưu trữ kiến trúc, nghiệp vụ, quy ước code và điểm bàn giao trong 5 file `.ai-context/`, hỗ trợ cài đặt nhanh qua 1 lệnh `npx` từ GitHub.",
    tags: ["Python", "Node.js CLI", "AI Agents", "Persistent Memory", "Skill"],
    tech: "Python 3.10+ (Stdlib), Node.js 20+ CLI (npx), Markdown Rules",
    database: "Structured File-based Memory (.ai-context/)",
    host: "GitHub Package (npx github:HoaDepZay/Skill_PersistentMemoryBank)",
    status: "Hoạt động tốt",
    repos: [
      {
        label: "GitHub",
        url: "https://github.com/HoaDepZay/Skill_PersistentMemoryBank",
      },
    ],
    docs: {
      overview:
        "Khi làm việc với nhiều AI Coding Agent khác nhau (Antigravity, Claude Code, Cursor), ngữ cảnh kiến trúc, quy ước code và trạng thái bàn giao thường bị thất lạc sau mỗi phiên chat. Full Project Context giải quyết bài toán này bằng một bộ nhớ cấu trúc gồm 5 file `.ai-context/` nằm ngay trong repository, giúp mọi agent đọc trước khi làm việc và tự động đồng bộ sau mỗi lượt thay đổi.",
      architecture: [
        "`bin/full-project-context.cjs`: Node.js 20+ CLI wrapper tự động nhận diện Python 3.10+ và chuyển tiếp tham số không qua shell trung gian.",
        "`scripts/contextctl.py`: Lõi xử lý bằng Python standard library (`init`, `inventory`, `check`, `install`) xuất kết quả JSON chuẩn hóa.",
        "Bridge Rules đa nền tảng: tự động tạo liên kết chuẩn tới `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/full-project-context.mdc` (`alwaysApply`) và `.agent/rules/full-project-context.md` (`always_on`).",
        "5 file bộ nhớ chuẩn `.ai-context/`: `01-tech-and-architecture.md`, `02-business-logic.md`, `03-coding-rules-and-patterns.md`, `04-current-state.md`, `05-next-steps.md`.",
      ],
      modules: [
        {
          name: "1-Command GitHub Install",
          detail:
            "Cài đặt trực tiếp vào bất kỳ dự án nào bằng `npx --yes github:HoaDepZay/Skill_PersistentMemoryBank#v0.1.0 install` mà không làm thay đổi `package.json` của dự án đích.",
        },
        {
          name: "Conflict-Safe Plan & Merge",
          detail:
            "Cơ chế `plan_init` kiểm tra trước (preflight) toàn bộ file đích, bỏ qua file giống nhau, bảo toàn bộ nhớ cũ và dừng đối chiếu khi phát hiện xung đột quy tắc.",
        },
        {
          name: "Auto-Sync & Handoff Protocol",
          detail:
            "Chuẩn hóa vòng đời làm việc của agent: Boot → Verify Source → Work → Auto-Sync, và quy trình Handoff tạo điểm bàn giao rõ ràng trước khi kết thúc phiên.",
        },
      ],
      highlights: [
        "Zero-dependency runtime: chỉ sử dụng Node.js 20+ wrapper và Python 3.10+ thư viện chuẩn (tùy chọn cache `tiktoken/o200k_base` để ước lượng token).",
        "Kiểm thử tự động đầy đủ cho cả CLI (`tests/test_cli.cjs`) và lõi Python (`tests/test_contextctl.py`).",
      ],
      techStack: [
        { layer: "CLI Wrapper", stack: "Node.js 20+ (`bin/full-project-context.cjs`)" },
        { layer: "Core Engine", stack: "Python 3.10+ Standard Library (`contextctl.py`)" },
        { layer: "Memory Format", stack: "5 Structured Markdown Files (`.ai-context/`)" },
        { layer: "Agent Bridges", stack: "AGENTS.md, CLAUDE.md, Cursor Rules, Antigravity Rules" },
        { layer: "Testing", stack: "Node test runner (`test_cli.cjs`) & Python `unittest`" },
      ],
      sourceDocs: [
        {
          name: "README.md",
          url: "https://github.com/HoaDepZay/Skill_PersistentMemoryBank/blob/main/README.md",
        },
        {
          name: "01-tech-and-architecture.md",
          url: "https://github.com/HoaDepZay/Skill_PersistentMemoryBank/blob/main/.ai-context/01-tech-and-architecture.md",
        },
        {
          name: "02-business-logic.md",
          url: "https://github.com/HoaDepZay/Skill_PersistentMemoryBank/blob/main/.ai-context/02-business-logic.md",
        },
        {
          name: "SKILL.md",
          url: "https://github.com/HoaDepZay/Skill_PersistentMemoryBank/blob/main/full-project-context/SKILL.md",
        },
      ],
    },
  },
  {
    slug: "rms-nexustalent",
    period: "09/2026 – 12/2026",
    exactDates: "08/09/2026 – 14/12/2026",
    title: "Hệ thống Quản lý Tuyển dụng — NexusTalent (RMS)",
    subtitle:
      "Nền tảng kết nối ứng viên với doanh nghiệp và quản trị quy trình tiếp nhận hồ sơ tuyển dụng",
    description:
      "Hệ thống quản lý quy trình tuyển dụng doanh nghiệp thiết kế theo kiến trúc 4 tầng (.NET 8 ASP.NET Core MVC, EF 6.4.4, SQL Server), hỗ trợ đầy đủ luồng Candidate, Employer và Admin cùng thông báo realtime qua SignalR và đóng gói Docker.",
    tags: ["ASP.NET Core", ".NET 8", "C#", "SQL Server", "SignalR"],
    tech: "ASP.NET Core MVC (.NET 8), Entity Framework 6.4.4, SignalR, MinIO, BCrypt",
    database: "Microsoft SQL Server (T-SQL)",
    host: "Docker Compose / Containerized",
    status: "Hoạt động tốt",
    repos: [
      {
        label: "GitHub",
        url: "https://github.com/HoaDepZay/RecruitmentManagementSystem_ASP.NET_CORE",
      },
    ],
    docs: {
      overview:
        "Recruitment Management System (RMS — tên giao diện NexusTalent) là nền tảng web tập trung hóa quy trình tuyển dụng giữa ứng viên và doanh nghiệp: từ đăng tin tuyển dụng, quản lý hồ sơ/CV, ứng tuyển, theo dõi trạng thái xử lý, gửi thư mời phỏng vấn đến xác minh doanh nghiệp và kiểm duyệt vi phạm.",
      architecture: [
        "`RMS.Core`: Chứa 25 domain entities, interfaces (`IUnitOfWork`, `IGenericRepository`, `IStorageService`, `IRealtimeNotifier`) và không phụ thuộc vào project nào khác.",
        "`RMS.DAL`: Tầng truy cập dữ liệu với `AppDbContext` (Entity Framework 6.4.4), `GenericRepository` và `UnitOfWork`.",
        "`RMS.BLL`: Xử lý nghiệp vụ cho Auth, Job, Application, Member, Candidate, Review, Follow, Alerts, Notification, Email và MinIO Storage.",
        "`RMS.Web`: Entry point (.NET 8 ASP.NET Core MVC), DI, Areas riêng biệt (`Candidate`, `Employer`, `Admin`), `ViewComponents` và `SignalR Hubs`.",
      ],
      modules: [
        {
          name: "Phân hệ Ứng viên (Candidate)",
          detail:
            "Quản lý hồ sơ cá nhân, tạo/tải CV, tìm kiếm & lưu việc làm, nộp đơn ứng tuyển, theo dõi lịch sử & thư mời phỏng vấn, thiết lập Job Alert, theo dõi & đánh giá doanh nghiệp.",
        },
        {
          name: "Phân hệ Doanh nghiệp (Employer)",
          detail:
            "Quản lý thông tin công ty, đăng và quản lý tin tuyển dụng, duyệt hồ sơ ứng viên theo trạng thái, quản lý thành viên nội bộ, follower, đặt lịch phỏng vấn và nhận thông báo.",
        },
        {
          name: "Phân hệ Quản trị (Admin)",
          detail:
            "Dashboard tổng quan, xác minh và duyệt/khóa doanh nghiệp, quản lý người dùng, kiểm duyệt tin tuyển dụng và xử lý báo cáo vi phạm.",
        },
      ],
      highlights: [
        "Xác thực đa lớp: hỗ trợ Cookie Auth, Google OAuth (`ExternalCookie` chuyển đổi sang cookie chính), phát hành JWT (15 phút) / Refresh Token (7 ngày) và băm mật khẩu `BCrypt.Net-Next`.",
        "Thông báo realtime theo nhóm User/Company qua SignalR Hub, kết hợp lưu trữ tệp CV/ảnh doanh nghiệp trên MinIO.",
        "Tài liệu bàn giao & kỹ thuật chi tiết được chuẩn hóa đầy đủ trong `Docs/handover/` (10+ tài liệu kiến trúc, schema, API, runbook).",
      ],
      techStack: [
        { layer: "Backend Framework", stack: "ASP.NET Core MVC (.NET 8 / `net8.0`), Built-in DI" },
        { layer: "ORM & Database", stack: "Entity Framework 6.4.4, Microsoft SQL Server (T-SQL)" },
        { layer: "Auth & Security", stack: "Cookie Auth, Google OAuth 8.0.8, JWT 8.23.0, BCrypt 4.2.0" },
        { layer: "Realtime & Storage", stack: "ASP.NET Core SignalR, MinIO Object Storage" },
        { layer: "Containerization", stack: "Dockerfile & Docker Compose (`DOCKER_COMPOSE_GUIDE.md`)" },
      ],
      sourceDocs: [
        {
          name: "01_PROJECT_OVERVIEW.md",
          url: "https://github.com/HoaDepZay/RecruitmentManagementSystem_ASP.NET_CORE/blob/main/Docs/handover/01_PROJECT_OVERVIEW.md",
        },
        {
          name: "03_TECHNOLOGY_STACK.md",
          url: "https://github.com/HoaDepZay/RecruitmentManagementSystem_ASP.NET_CORE/blob/main/Docs/handover/03_TECHNOLOGY_STACK.md",
        },
        {
          name: "04_SYSTEM_ARCHITECTURE.md",
          url: "https://github.com/HoaDepZay/RecruitmentManagementSystem_ASP.NET_CORE/blob/main/Docs/handover/04_SYSTEM_ARCHITECTURE.md",
        },
        {
          name: "Database_Diagram-Nhom7.md",
          url: "https://github.com/HoaDepZay/RecruitmentManagementSystem_ASP.NET_CORE/blob/main/Docs/Database_Diagram-Nhom7.md",
        },
      ],
    },
  },
  {
    slug: "warranty-central",
    period: "08/2026 – 12/2026",
    exactDates: "20/08/2026 – 18/12/2026",
    title: "Warranty-Central — ERP Bán lẻ, Bảo hành & Sửa chữa Đa kênh",
    subtitle:
      "Hệ sinh thái Omnichannel ERP hợp nhất POS, E-Commerce, Bảo hành Serial/IMEI & Trung tâm Sửa chữa với VietQR Realtime",
    description:
      "Nền tảng hợp nhất POS bán lẻ, Thương mại điện tử, Bảo hành điện tử theo Serial/IMEI và Trung tâm sửa chữa & điều phối kỹ thuật viên tại nhà. Tối ưu tìm kiếm bằng Multi-Layer Cache + Meilisearch (<10ms–120ms), thanh toán VietQR realtime qua SePay Webhook + Laravel Reverb WebSocket và phân quyền động 35 quyền RBAC.",
    tags: ["Laravel 13", "React 18", "TypeScript", "Meilisearch", "WebSocket"],
    tech: "Laravel 13, React 18, TypeScript, Inertia.js, Reverb, SePay VietQR",
    database: "MySQL 8.4 & Meilisearch (Laravel Scout)",
    host: "Cloudflare Tunnel / Self-Hosted (Laragon & Queue Worker)",
    status: "Hoạt động tốt",
    repos: [
      {
        label: "GitHub",
        url: "https://github.com/HoaDepZay/Warranty-Central",
      },
    ],
    docs: {
      overview:
        "Trong vận hành chuỗi cửa hàng công nghệ (Laptop, PC, Điện thoại, Linh kiện), dữ liệu thường bị phân mảnh giữa phần mềm bán hàng, Excel quản lý Serial và sổ tay ca sửa chữa. Warranty-Central hợp nhất toàn bộ vòng đời thiết bị trên một nguồn dữ liệu duy nhất từ nhập kho đa chi nhánh, bán lẻ POS & Website đến kích hoạt bảo hành điện tử và điều phối sửa chữa tại trung tâm lẫn tận nơi.",
      architecture: [
        "`Warranty-Central-App/`: Hệ thống lõi (Core ERP, POS, Kho đa chi nhánh, Bảo hành Serial, Quy trình sửa chữa, Điều phối KTV, RBAC 35 quyền, Webhook SePay & RESTful API).",
        "`Website/`: Website Thương mại điện tử & Cổng tự phục vụ khách hàng (Laravel 13 SSR + Blade, giao tiếp qua Laravel Sanctum REST API).",
        "`TestProject/`: Bộ kiểm thử End-to-End tự động bằng Playwright kiểm tra toàn diện các luồng nghiệp vụ và phân quyền.",
        "Hạ tầng Realtime & Search: `Laravel Reverb` (WebSocket server `:8080`), `Meilisearch` (Full-text & Facet search) và `MySQL 8.4` (`ACID` + `Pessimistic Lock`).",
      ],
      modules: [
        {
          name: "Kho Đa Chi nhánh & Biến thể (`PartVariant`)",
          detail:
            "Quản lý tồn kho độc lập theo chi nhánh (`part_warehouse`, `part_variant_warehouse`), thông số kỹ thuật động (JSON), cảnh báo tồn tối thiểu, phiếu chuyển kho hàng loạt (`StockTransfer`) và lịch sử biến động.",
        },
        {
          name: "POS tại quầy & Website E-Commerce",
          detail:
            "POS tìm nhanh theo SKU, gán Serial/IMEI kích hoạt bảo hành tức thì. Website hỗ trợ Guest Checkout + Email-First Authentication (tự nhận diện khách vãng lai và đồng bộ lịch sử đơn cũ sau khi xác thực SĐT).",
        },
        {
          name: "Bảo hành Serial/IMEI & CSKH 2 tầng (`SUP` → `TCK`)",
          detail:
            "Chống trùng Serial đa tầng; tiếp nhận `SupportRequest` (`SUP-...`) và chuyển đổi 1-click sang `Ticket` kỹ thuật (`TCK-...`), tự kiểm tra hạn bảo hành, nghiệm thu hình ảnh/video, thanh toán VietQR online và hẹn lịch trả máy.",
        },
        {
          name: "Điều phối KTV tại nhà (`OnsiteTask`) & RBAC động",
          detail:
            "Lập lịch & check-in/out KTV tại nhà, tự động quyết toán hoa hồng. Phân quyền hạt mịn 35 quyền theo Use Case, hỗ trợ ủy quyền có thời hạn (`expires_at`) và tự thu hồi dây chuyền (Cascade Revoke).",
        },
      ],
      highlights: [
        "Multi-Layer Caching + Meilisearch + Live Stock Hydration: rút ngắn thời gian lọc danh mục từ ~1.9s xuống ~120ms (Meilisearch) và <10ms (trúng File Cache có đánh phiên bản `sf_catalog_version`).",
        "Zero-Polling VietQR Payment: SePay Webhook kết hợp Laravel Reverb WebSocket (`ShouldBroadcastNow`) cập nhật trạng thái thanh toán trong <100ms với 0 HTTP request thừa.",
        "Chống Race Condition: bọc toàn bộ luồng đặt hàng/xuất linh kiện/gán Serial trong `DB::transaction(..., 3)` + `lockForUpdate()`, kèm Scheduled Command tự hủy đơn QR quá hạn 15 phút.",
      ],
      techStack: [
        { layer: "Backend & API", stack: "PHP 8.3, Laravel 13, Laravel Sanctum, Repository & Service Pattern" },
        { layer: "Admin / ERP Frontend", stack: "React 18, TypeScript 5, Inertia.js 2.0, Tailwind CSS, Vite 8" },
        { layer: "Storefront Frontend", stack: "Laravel Blade SSR, Custom Responsive CSS, Vanilla JS ES6+" },
        { layer: "Database & Search", stack: "MySQL 8.4, Laravel Scout, Meilisearch" },
        { layer: "Realtime & Payment", stack: "Laravel Reverb (WebSocket), Queue Worker, SePay VietQR Webhook" },
        { layer: "Testing & Infra", stack: "Playwright (E2E), PHPUnit, Laravel Pulse, Cloudflare Tunnel" },
      ],
      sourceDocs: [
        {
          name: "Warranty-Central-App/README.md",
          url: "https://github.com/HoaDepZay/Warranty-Central/blob/main/Warranty-Central-App/README.md",
        },
        {
          name: "system_architecture.md",
          url: "https://github.com/HoaDepZay/Warranty-Central/blob/main/Warranty-Central-App/docs/system_architecture.md",
        },
        {
          name: "Realtime_Reverb_Queue_Worker.md",
          url: "https://github.com/HoaDepZay/Warranty-Central/blob/main/Warranty-Central-App/docs/Realtime_Reverb_Queue_Worker.md",
        },
        {
          name: "FLOW_AUTH_EMAIL_FIRST.md",
          url: "https://github.com/HoaDepZay/Warranty-Central/blob/main/FLOW_AUTH_EMAIL_FIRST.md",
        },
      ],
    },
  },
  {
    slug: "visual-finance-pem",
    period: "07/2026 – 08/2026",
    exactDates: "28/07/2026 – 20/08/2026",
    title: "Visual Finance — Quản lý Chi tiêu Cá nhân (PEM)",
    subtitle:
      "Ứng dụng tài chính cá nhân tối giản với Frontend React 19 + TypeScript và Backend Go (Gin) + SQL Server",
    description:
      "Ứng dụng quản lý tài chính và chi tiêu cá nhân tách biệt Frontend & Backend. Hỗ trợ theo dõi dòng tiền trực quan qua biểu đồ, phân loại danh mục thu chi, chụp hóa đơn và lưu trữ ảnh chứng từ trên Object Storage.",
    tags: ["React 19", "TypeScript", "Go (Gin)", "SQL Server", "MinIO"],
    tech: "React 19, TypeScript, Tailwind CSS v4, Recharts | Go 1.26 (Gin, GORM, Swagger)",
    database: "Microsoft SQL Server & MinIO Object Storage",
    host: "Vercel (FE) / Docker Compose (BE)",
    status: "Hoạt động tốt",
    repos: [
      {
        label: "Frontend",
        url: "https://github.com/HoaDepZay/PEM-FE",
      },
      {
        label: "Backend",
        url: "https://github.com/HoaDepZay/PEM-BE",
      },
    ],
    docs: {
      overview:
        "Visual Finance (Personal Expense Manager — PEM) được thiết kế theo mô hình tách biệt hoàn toàn giữa Frontend (`PEM-FE`) và Backend (`PEM-BE`), hướng tới trải nghiệm theo dõi dòng tiền cá nhân nhanh, trực quan và an toàn với khả năng chụp/nén ảnh hóa đơn ngay trên trình duyệt.",
      architecture: [
        "`PEM-FE`: Single Page Application xây dựng bằng React 19, TypeScript, Vite, Tailwind CSS v4, Recharts và Framer Motion; triển khai trên Vercel (`vercel.json`).",
        "`PEM-BE`: RESTful API viết bằng Go 1.26 sử dụng Gin Web Framework, GORM ORM kết nối Microsoft SQL Server, tích hợp MinIO SDK cho Object Storage và Swaggo (`gin-swagger`) để sinh tài liệu API tự động.",
      ],
      modules: [
        {
          name: "Dashboard Dòng tiền & Phân tích Chi tiêu",
          detail:
            "Trực quan hóa thu chi theo danh mục và khung thời gian bằng `recharts` và `date-fns`, giúp nhận diện nhanh xu hướng chi tiêu.",
        },
        {
          name: "Chụp & Lưu trữ Hóa đơn (Receipt Capture)",
          detail:
            "Tích hợp `react-webcam` + `browser-image-compression` nén ảnh trực tiếp tại client trước khi upload lên MinIO Object Storage ở backend.",
        },
        {
          name: "Silent Token Refresh (`apiFetch`)",
          detail:
            "Tiện ích `apiFetch` tại `src/utils/api.ts` tự động chặn các phản hồi `401 Unauthorized`, làm mới access token ngầm và retry lại request ban đầu.",
        },
      ],
      highlights: [
        "Xử lý chính xác vấn đề SQL Server `UNIQUEIDENTIFIER` Endianness trong Go: xây dựng custom wrapper `models.MSSQLUUID` triển khai `Scan`, `Value`, `MarshalJSON` và `UnmarshalJSON` để đảo byte về chuẩn RFC 4122, tránh lỗi khóa ngoại và lỗi serialize JSON.",
        "Chuẩn hóa Swagger API Docs trực tiếp từ Go annotations thông qua `swaggo/gin-swagger`.",
      ],
      techStack: [
        { layer: "Frontend Core", stack: "React 19.2, TypeScript, React Router 7, Tailwind CSS v4" },
        { layer: "Charts & Media", stack: "Recharts, Framer Motion, React Webcam, Image Compression" },
        { layer: "Backend Core", stack: "Go 1.26, Gin v1.12, GORM v1.31" },
        { layer: "Database & Storage", stack: "Microsoft SQL Server (`gorm.io/driver/sqlserver`), MinIO v7" },
        { layer: "API Docs & Deploy", stack: "Swagger (`gin-swagger`), Vercel (FE), Docker Compose (BE)" },
      ],
      sourceDocs: [
        {
          name: "PEM-FE/README.md",
          url: "https://github.com/HoaDepZay/PEM-FE/blob/main/README.md",
        },
        {
          name: "PEM-FE/agent/frontend_rules.md",
          url: "https://github.com/HoaDepZay/PEM-FE/blob/main/agent/frontend_rules.md",
        },
        {
          name: "PEM-BE/agent/backend_rules.md",
          url: "https://github.com/HoaDepZay/PEM-BE/blob/main/agent/backend_rules.md",
        },
      ],
    },
  },
  {
    slug: "do-an-dotnet-qlsdh",
    period: "05/2026 – 06/2026",
    exactDates: "23/05/2026 – 06/06/2026",
    title: "Trung tâm Điều hành & Hồ sơ Học viên 360° (Quản lý Đào tạo SĐH)",
    subtitle:
      "Hệ thống 3-Tier (.NET 10 ASP.NET Core Web API + WPF Client MVVM) quản lý đào tạo Sau đại học",
    description:
      "Hệ thống quản lý toàn diện quy trình đào tạo sau đại học bao gồm quản lý thông tin học viên, quá trình học tập, xét duyệt đề tài luận văn thạc sĩ/tiến sĩ, phân công giảng viên hướng dẫn và lên lịch hội đồng bảo vệ luận văn.",
    tags: [".NET 10", "WPF MVVM", "C#", "SQL Server", "Web API"],
    image: images.PJ_QLSDH,
    tech: "ASP.NET Core Web API (.NET 10), EF Core, WPF Client (CommunityToolkit.Mvvm, LiveCharts2)",
    database: "Microsoft SQL Server Container (Ubuntu)",
    host: "Docker Compose / Ubuntu Server & Windows WPF Client",
    downloadUrl:
      "https://drive.google.com/file/d/16BGyhoMteJIbOmwjUX2wN7PjASAyLqEa/view?usp=sharing",
    downloadText: "Tải App Desktop",
    testAccount: "Username: admin | Pass: Admin123",
    repos: [
      {
        label: "GitHub",
        url: "https://github.com/HoaDepZay/Do-An-Dotnet",
      },
    ],
    docs: {
      overview:
        "Đồ án Công nghệ .NET giải quyết bài toán phân mảnh dữ liệu trong đào tạo Sau đại học (Thạc sĩ, Tiến sĩ). Hệ thống hợp nhất hồ sơ học viên 360°, tiến độ học phần, đề tài luận văn, công nợ học phí và cung cấp Dashboard điều hành KPI trực quan cho ban quản lý.",
      architecture: [
        "Kiến trúc 3-Tier Client-Server tách biệt hoàn toàn giữa `frontend/` (WPF Desktop Client chạy trên Windows) và `backend/` (ASP.NET Core Web API chạy trên .NET 10.0).",
        "Frontend áp dụng mô hình MVVM thuần túy với `CommunityToolkit.Mvvm`, Dependency Injection và giữ trạng thái ViewModels (Singleton).",
        "Database SQL Server được container hóa bằng Docker trên máy chủ Ubuntu từ xa, khởi tạo cấu trúc qua EF Core Code-First và `DbInitializer`.",
      ],
      modules: [
        {
          name: "Hồ sơ Học viên 360° & Học vụ",
          detail:
            "Quản lý toàn bộ thông tin cá nhân, quá trình học tập, điểm số và công nợ học phí được tính toán tập trung tại API.",
        },
        {
          name: "Quản lý Luận văn & Hội đồng Bảo vệ",
          detail:
            "Xét duyệt đề tài luận văn Thạc sĩ/Tiến sĩ, phân công giảng viên hướng dẫn, lập lịch hội đồng và xử lý sự vụ (Case Management Workflow).",
        },
        {
          name: "Dashboard Điều hành & Snapshot Báo cáo",
          detail:
            "Tích hợp biểu đồ `LiveCharts2` hiển thị chỉ số KPI theo thời gian thực kèm drill-down chi tiết, lưu Snapshot báo cáo học kỳ dưới dạng JSON và xuất CSV.",
        },
      ],
      highlights: [
        "Bảo mật xác thực JWT kết hợp băm mật khẩu SHA-256 trên ASP.NET Core Web API (.NET 10).",
        "Triển khai đồng bộ hệ thống Backend + SQL Server qua Docker/Docker Compose lên server Ubuntu cá nhân (`DEPLOYMENT_FLOW.md`, `HOW_TO_DEPLOY.md`).",
      ],
      techStack: [
        { layer: "Backend API", stack: "ASP.NET Core Web API (.NET 10.0), EF Core Code-First" },
        { layer: "Desktop Client", stack: "WPF (.NET), MVVM (`CommunityToolkit.Mvvm`), LiveCharts2" },
        { layer: "Database", stack: "Microsoft SQL Server Container (Ubuntu)" },
        { layer: "Security", stack: "JWT Authentication, SHA-256 Password Hashing" },
        { layer: "Deployment", stack: "Docker, Docker Compose, Ubuntu Server" },
      ],
      sourceDocs: [
        {
          name: "BaoCao_TongThe_DoAn.md",
          url: "https://github.com/HoaDepZay/Do-An-Dotnet/blob/main/BaoCao_TongThe_DoAn.md",
        },
        {
          name: "ARCHITECTURE_BACKEND.md",
          url: "https://github.com/HoaDepZay/Do-An-Dotnet/blob/main/backend/ARCHITECTURE_BACKEND.md",
        },
        {
          name: "ARCHITECTURE_FRONTEND.md",
          url: "https://github.com/HoaDepZay/Do-An-Dotnet/blob/main/frontend/ARCHITECTURE_FRONTEND.md",
        },
        {
          name: "DEPLOYMENT_FLOW.md",
          url: "https://github.com/HoaDepZay/Do-An-Dotnet/blob/main/DEPLOYMENT_FLOW.md",
        },
      ],
    },
  },
  {
    slug: "huit-erp",
    period: "02/2026 – 07/2026",
    exactDates: "12/02/2026 – 26/07/2026",
    title: "Hệ thống Quản trị Nhân sự HUIT (DANGHOA-ERP)",
    subtitle:
      "Nền tảng HRM/ERP tách biệt Frontend React + TypeScript và Backend Node.js + Express 5 + SQL Server",
    description:
      "Hệ thống quản lý nhân sự tổng thể (ERP) tách biệt Frontend & Backend, hỗ trợ quản lý hồ sơ nhân viên, chấm công vân tay & nhận diện khuôn mặt, tính lương tự động, đánh giá KPI tháng, khen thưởng kỷ luật và quản lý nghỉ phép.",
    tags: ["React", "TypeScript", "Node.js", "SQL Server", "Socket.io"],
    image: images.PJ_HUIT_ERP,
    tech: "ReactJS, TypeScript, Tailwind CSS | Node.js, Express 5.2, Socket.IO 4.8, Cron",
    database: "Microsoft SQL Server 2019 (Stored Procedures & Views)",
    host: "Vercel (FE) / Docker & Cloud VPS (BE)",
    status: "Đang phát triển",
    demoUrl: "https://danghoa-erp.site/",
    repos: [
      {
        label: "Frontend",
        url: "https://github.com/HoaDepZay/danghoa-erp-font-end",
      },
      {
        label: "Backend",
        url: "https://github.com/HoaDepZay/danghoa-erp-back-end",
      },
    ],
    docs: {
      overview:
        "DANGHOA-ERP (HUIT ERP) là hệ thống quản trị nhân sự doanh nghiệp xây dựng theo mô hình Client-Server tách biệt, kết nối trực tiếp cơ sở dữ liệu SQL Server với hệ thống Stored Procedures và Views chuyên sâu cho nghiệp vụ nhân sự, tiền lương và điều hành nội bộ.",
      architecture: [
        "`danghoa-erp-font-end`: Ứng dụng ReactJS + TypeScript + Tailwind CSS giao tiếp qua REST API và Socket.IO Client, phân quyền hiển thị theo vai trò.",
        "`danghoa-erp-back-end`: Kiến trúc 3 lớp (`routers/` → `controllers/` → `services/` → `repositories/`) trên Node.js + Express v5.2.1 + TypeScript.",
        "Hỗ trợ cơ chế `withUserConnection` (khởi tạo kết nối DB động theo JWT phiên người dùng) song song với `appPool` cho các truy vấn hệ thống.",
      ],
      modules: [
        {
          name: "Nhân sự, Phòng ban & Dự án",
          detail:
            "Quản lý hồ sơ nhân viên (`/api/employees`), cơ cấu phòng ban, đồng nghiệp cùng phòng (`/coworkers/:maphg`), hợp đồng lao động và dự án tham gia.",
        },
        {
          name: "Chấm công, Tính lương & KPI",
          detail:
            "Xử lý bảng công, tính lương tự động qua Stored Procedures, quản lý nghỉ phép, khen thưởng/kỷ luật và tác vụ định kỳ (`cron/`).",
        },
        {
          name: "Chat Nội bộ & Dashboard Realtime",
          detail:
            "Tích hợp Socket.IO v4.8.3 (`sockets/`) cho giao tiếp nội bộ và cập nhật dữ liệu Dashboard thời gian thực, kèm xác thực OTP qua `nodemailer`.",
        },
      ],
      highlights: [
        "Bảo mật đa lớp: JWT Authentication, băm mật khẩu `bcryptjs` và mã hóa dữ liệu nhạy cảm bằng AES (`crypto-js`).",
        "Tài liệu API chuẩn hóa qua Swagger UI (`/api-docs`) cùng bộ hướng dẫn triển khai Docker/Azure (`DEPLOY_DOCKER_AZURE.md`).",
      ],
      techStack: [
        { layer: "Frontend", stack: "ReactJS, TypeScript, Tailwind CSS, Vite" },
        { layer: "Backend Core", stack: "Node.js, TypeScript, Express.js v5.2.1" },
        { layer: "Database", stack: "Microsoft SQL Server 2019 (Stored Procedures & Views)" },
        { layer: "Realtime & Cron", stack: "Socket.IO v4.8.3, Node Cron, Nodemailer (OTP)" },
        { layer: "Security & Docs", stack: "JWT, bcryptjs, crypto-js (AES), Swagger UI" },
      ],
      sourceDocs: [
        {
          name: "backend_architecture_analysis.md",
          url: "https://github.com/HoaDepZay/danghoa-erp-back-end/blob/main/docs/backend_architecture_analysis.md",
        },
        {
          name: "API_DOCUMENTATION.md",
          url: "https://github.com/HoaDepZay/danghoa-erp-back-end/blob/main/docs/API_DOCUMENTATION.md",
        },
        {
          name: "CHAT_WEBSOCKET_FRONTEND.md",
          url: "https://github.com/HoaDepZay/danghoa-erp-back-end/blob/main/docs/CHAT_WEBSOCKET_FRONTEND.md",
        },
        {
          name: "DEPLOY_DOCKER_AZURE.md",
          url: "https://github.com/HoaDepZay/danghoa-erp-back-end/blob/main/docs/DEPLOY_DOCKER_AZURE.md",
        },
      ],
    },
  },
];
