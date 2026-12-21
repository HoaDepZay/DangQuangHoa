// src/data/translations.js
export const translations = {
  vi: {
    chapters: {
      home: { name: "Trang chủ", label: "Prologue" },
      about: { name: "Về tôi", label: "Philosophy & Focus" },
      journey: { name: "Hành trình", label: "Education & Experience" },
      skills: { name: "Kỹ năng", label: "Engineering Stack" },
      projects: { name: "Dự án", label: "Selected Works (GitHub Timeline)" },
      contact: { name: "Liên hệ", label: "Connect" },
    },
    home: {
      greeting: "Xin chào, tôi là",
      bio: "Sinh viên năm 3 ngành Công nghệ Thông tin (CNPM) tại Đại học Công Thương TPHCM (HUIT). Tập trung xây dựng hệ thống phần mềm quản trị (ERP/POS), backend hiệu năng cao và tự động hóa quy trình vận hành.",
      exploreBtn: "Khám phá hành trình",
      githubBtn: "GitHub Profile",
      cvBtn: "Xem / Tải CV (PDF)",
    },
    about: {
      title: "Về Tôi",
      subtitle: "Đam mê, Mục tiêu và Câu chuyện",
      p1Prefix: "Chào bạn, tôi là",
      p1Suffix:
        "Hiện tôi là sinh viên năm 3 chuyên ngành Kỹ thuật Phần mềm tại Đại học Công Thương TPHCM (HUIT).",
      p2Before:
        "Tôi tập trung vào thiết kế và phát triển các hệ thống nghiệp vụ thực tế như",
      p2Highlight: "ERP, POS, OMS",
      p2After:
        "và nền tảng quản lý đa kênh trên nhiều hệ sinh thái công nghệ khác nhau (Laravel, ASP.NET Core, Go, Node.js, React/TypeScript).",
      p3Before: "Bên cạnh quá trình làm việc tại",
      p3Mid: "với các bài toán tối ưu luồng vận hành và tự động hóa bằng",
      p3After:
        ", tôi cũng xây dựng các hệ thống chú trọng tính toàn vẹn dữ liệu, hiệu năng tìm kiếm (Meilisearch, Multi-Layer Cache), thanh toán realtime qua WebSocket và công cụ hỗ trợ quy trình làm việc của AI Coding Agent.",
      goalTitle: "Mục tiêu nghề nghiệp",
      goalDesc:
        "Phát triển theo hướng Full-stack / System Engineer, kết hợp nền tảng kỹ thuật vững chắc với tư duy nghiệp vụ để xây dựng các sản phẩm phần mềm ổn định, dễ mở rộng và mang lại giá trị vận hành thực tế cho doanh nghiệp.",
    },
    education: {
      title: "Học Vấn & Chứng Chỉ",
      subtitle: "Nền tảng kiến thức của tôi",
      eduHeading: "Học Vấn",
      school: "Đại học Công Thương TPHCM (HUIT)",
      period: "2024 - 2028 (Sinh viên năm 3)",
      majorLabel: "Chuyên ngành:",
      majorValue: "Kỹ thuật Phần mềm (Công nghệ Phần mềm)",
      focusLabel: "Trọng tâm:",
      focusValue:
        "Kiến trúc phần mềm phân tầng, tối ưu hóa cơ sở dữ liệu và phát triển hệ thống thông tin doanh nghiệp.",
      certHeading: "Chứng Chỉ & Khóa Học",
    },
    experience: {
      title: "Kinh Nghiệm",
      subtitle: "Con đường sự nghiệp thực tế",
      items: [
        {
          role: "Cộng tác viên IT",
          org: "HELICORP | 2024 - Hiện tại",
          active: true,
          bullets: [
            "Tham gia xử lý và tối ưu hóa hệ thống ERP của công ty.",
            "Phân tích, thiết kế luồng vận hành doanh nghiệp (Business Process Flow).",
            "Xây dựng và duy trì hệ thống quản lý đơn hàng (OMS) nội bộ.",
            "Sử dụng n8n để kết nối và tự động hóa luồng dữ liệu giữa các nền tảng bán hàng (Shopee, Lazada) và hệ thống ERP.",
          ],
        },
        {
          role: "Freelance n8n Developer",
          org: "Các dự án cá nhân | 2023 - 2024",
          active: false,
          bullets: [
            "Xây dựng các kịch bản tự động hóa cho khách hàng nhỏ.",
            "Tích hợp API của bên thứ ba (Google Sheets, Telegram, CRM).",
          ],
        },
      ],
    },
    skills: {
      title: "Kỹ Năng",
      subtitle: "Công nghệ và năng lực chuyên môn",
      otherHeading: "Ngôn ngữ & Kỹ năng chuyên môn khác",
      groups: [
        {
          title: "Backend & API",
          items: [
            "ASP.NET Core (C# / Web API)",
            "PHP 8.3 / Laravel 13",
            "Go (Gin, GORM, Swagger)",
            "Node.js (Express, Cron)",
            "RESTful API & Laravel Sanctum",
            "3-Layer / Repository & Service Pattern",
          ],
        },
        {
          title: "Frontend & Desktop",
          items: [
            "React 18 / 19",
            "TypeScript",
            "Inertia.js",
            "Tailwind CSS",
            "Laravel Blade SSR",
            "WPF (.NET Desktop)",
          ],
        },
        {
          title: "Cơ sở dữ liệu & Tìm kiếm",
          items: [
            "Microsoft SQL Server",
            "MySQL 8 (ACID & Pessimistic Lock)",
            "PostgreSQL",
            "Meilisearch (Laravel Scout)",
            "Redis & SQLite",
            "MinIO Object Storage",
          ],
        },
        {
          title: "Realtime, Automation & DevOps",
          items: [
            "WebSocket (Laravel Reverb, Socket.io)",
            "SePay VietQR & Webhook",
            "n8n Automation Workflows",
            "Docker & Docker Compose",
            "Proxmox VE & Ubuntu Server",
            "Nginx, IIS, Cloudflare Tunnel & GitHub Actions",
          ],
        },
      ],
      softSkills: [
        "Tiếng Anh (Đọc hiểu tài liệu & giao tiếp chuyên ngành)",
        "Phân tích & thiết kế quy trình nghiệp vụ (ERP / OMS / POS)",
        "Thiết kế kiến trúc tách biệt & tối ưu truy vấn / caching",
        "Quản trị & triển khai hạ tầng máy chủ Self-Hosted",
        "Tư duy hệ thống & nghiên cứu công nghệ mới",
      ],
    },
    projects: {
      title: "Dự Án",
      subtitle:
        "Hành trình phát triển sản phẩm theo dòng thời gian — nhấn vào từng dự án để xem tài liệu chi tiết",
      techLabel: "Công nghệ:",
      dbLabel: "Cơ sở dữ liệu:",
      hostLabel: "Host/Deploy:",
      testAccountLabel: "Tài khoản test:",
      viewDocs: "Xem Docs →",
      demo: "Demo ↗",
      viewDemo: "Xem Demo ↗",
      downloadDefault: "Tải mã nguồn",
      backToTimeline: "Quay lại Timeline Dự án",
      statusActive: "Hoạt động tốt",
      statusInProgress: "Đang phát triển",
      detailSections: {
        overview: "Tổng quan Dự án",
        architecture: "Kiến trúc Hệ thống",
        modules: "Phân hệ & Chức năng Chính",
        highlights: "Điểm nhấn Kỹ thuật",
        techStack: "Công nghệ Sử dụng (Tech Stack)",
        sourceDocs: "Tài liệu Gốc (.md) trên GitHub",
        sourceDocsDesc:
          "Nội dung trang này được tổng hợp trực tiếp từ các tài liệu kỹ thuật trong repository:",
      },
    },
    contact: {
      title: "Liên Hệ",
      subtitle: "Hãy kết nối với tôi",
      facebookDesc: "Xem hồ sơ cá nhân",
      githubDesc: "Xem các dự án của tôi",
    },
    footer: {
      builtWith: "Built with React & Three.js.",
    },
  },
  en: {
    chapters: {
      home: { name: "Home", label: "Prologue" },
      about: { name: "About", label: "Philosophy & Focus" },
      journey: { name: "Journey", label: "Education & Experience" },
      skills: { name: "Skills", label: "Engineering Stack" },
      projects: { name: "Projects", label: "Selected Works (GitHub Timeline)" },
      contact: { name: "Contact", label: "Connect" },
    },
    home: {
      greeting: "Hello, I'm",
      bio: "Junior Software Engineering student at Ho Chi Minh City University of Industry and Trade (HUIT). Focused on building enterprise management systems (ERP/POS), high-performance backends, and business workflow automation.",
      exploreBtn: "Explore my journey",
      githubBtn: "GitHub Profile",
      cvBtn: "View / Download CV (PDF)",
    },
    about: {
      title: "About Me",
      subtitle: "Passion, Vision, and Engineering Focus",
      p1Prefix: "Hi, I'm",
      p1Suffix:
        "I am currently a third-year Software Engineering student at Ho Chi Minh City University of Industry and Trade (HUIT).",
      p2Before:
        "I focus on designing and building real-world business systems such as",
      p2Highlight: "ERP, POS, OMS",
      p2After:
        "and omnichannel management platforms across diverse tech stacks (Laravel, ASP.NET Core, Go, Node.js, React/TypeScript).",
      p3Before: "Alongside my experience at",
      p3Mid: "optimizing operational workflows and automating processes with",
      p3After:
        ", I engineer systems that prioritize data integrity, search performance (Meilisearch, Multi-Layer Caching), realtime WebSocket payments, and developer tooling for AI Coding Agents.",
      goalTitle: "Career Objective",
      goalDesc:
        "Growing as a Full-stack / System Engineer, combining solid technical fundamentals with business domain thinking to deliver reliable, scalable software that drives measurable operational value.",
    },
    education: {
      title: "Education & Certifications",
      subtitle: "My academic foundation",
      eduHeading: "Education",
      school: "Ho Chi Minh City University of Industry and Trade (HUIT)",
      period: "2024 - 2028 (Junior Year)",
      majorLabel: "Major:",
      majorValue: "Software Engineering",
      focusLabel: "Focus:",
      focusValue:
        "Layered software architecture, database optimization, and enterprise information systems.",
      certHeading: "Certifications & Courses",
    },
    experience: {
      title: "Experience",
      subtitle: "Practical industry journey",
      items: [
        {
          role: "IT Collaborator",
          org: "HELICORP | 2024 - Present",
          active: true,
          bullets: [
            "Maintained and optimized the company's internal ERP system.",
            "Analyzed and designed end-to-end Business Process Flows.",
            "Built and maintained internal Order Management System (OMS) modules.",
            "Automated data synchronization between e-commerce platforms (Shopee, Lazada) and ERP using n8n.",
          ],
        },
        {
          role: "Freelance n8n Developer",
          org: "Independent Projects | 2023 - 2024",
          active: false,
          bullets: [
            "Built custom workflow automation scenarios for small businesses.",
            "Integrated third-party APIs (Google Sheets, Telegram, CRM).",
          ],
        },
      ],
    },
    skills: {
      title: "Skills",
      subtitle: "Technologies and core engineering capabilities",
      otherHeading: "Languages & Core Competencies",
      groups: [
        {
          title: "Backend & API",
          items: [
            "ASP.NET Core (C# / Web API)",
            "PHP 8.3 / Laravel 13",
            "Go (Gin, GORM, Swagger)",
            "Node.js (Express, Cron)",
            "RESTful API & Laravel Sanctum",
            "3-Layer / Repository & Service Pattern",
          ],
        },
        {
          title: "Frontend & Desktop",
          items: [
            "React 18 / 19",
            "TypeScript",
            "Inertia.js",
            "Tailwind CSS",
            "Laravel Blade SSR",
            "WPF (.NET Desktop)",
          ],
        },
        {
          title: "Databases & Search",
          items: [
            "Microsoft SQL Server",
            "MySQL 8 (ACID & Pessimistic Lock)",
            "PostgreSQL",
            "Meilisearch (Laravel Scout)",
            "Redis & SQLite",
            "MinIO Object Storage",
          ],
        },
        {
          title: "Realtime, Automation & DevOps",
          items: [
            "WebSocket (Laravel Reverb, Socket.io)",
            "SePay VietQR & Webhook",
            "n8n Automation Workflows",
            "Docker & Docker Compose",
            "Proxmox VE & Ubuntu Server",
            "Nginx, IIS, Cloudflare Tunnel & GitHub Actions",
          ],
        },
      ],
      softSkills: [
        "English (Technical documentation & professional communication)",
        "Business process analysis & system design (ERP / OMS / POS)",
        "Decoupled architecture, query tuning & multi-layer caching",
        "Self-hosted server administration & deployment",
        "Systems thinking & rapid technology adoption",
      ],
    },
    projects: {
      title: "Projects",
      subtitle:
        "Product engineering timeline — click any project to read its full technical documentation",
      techLabel: "Tech Stack:",
      dbLabel: "Database:",
      hostLabel: "Host/Deploy:",
      testAccountLabel: "Test Account:",
      viewDocs: "View Docs →",
      demo: "Demo ↗",
      viewDemo: "Live Demo ↗",
      downloadDefault: "Download",
      backToTimeline: "Back to Project Timeline",
      statusActive: "Production Ready",
      statusInProgress: "In Development",
      detailSections: {
        overview: "Project Overview",
        architecture: "System Architecture",
        modules: "Key Functional Modules",
        highlights: "Engineering Highlights",
        techStack: "Tech Stack",
        sourceDocs: "Source Markdown Docs (.md) on GitHub",
        sourceDocsDesc:
          "This documentation is synthesized directly from the markdown files in the repository:",
      },
    },
    contact: {
      title: "Contact",
      subtitle: "Let's connect",
      facebookDesc: "View personal profile",
      githubDesc: "Explore my repositories",
    },
    footer: {
      builtWith: "Built with React & Three.js.",
    },
  },
};
