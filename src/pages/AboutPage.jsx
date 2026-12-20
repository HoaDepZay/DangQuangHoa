// src/pages/AboutPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import PersonalIfnormation from "../data/personalInfo.js";

export const AboutPage = () => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <PageHeader title="Về Tôi" subtitle="Đam mê, Mục tiêu và Câu chuyện" />
      <div className="space-y-6 text-zinc-300 text-base md:text-lg leading-relaxed">
        <p>
          Chào bạn, tôi là{" "}
          <strong className="text-white">{PersonalIfnormation.name}</strong> (
          {PersonalIfnormation.DateOfBirth}). Hiện tôi là sinh viên năm 3 chuyên
          ngành Kỹ thuật Phần mềm tại Đại học Công Thương TPHCM (HUIT).
        </p>
        <p>
          Tôi tập trung vào thiết kế và phát triển các hệ thống nghiệp vụ thực
          tế như <strong className="text-white">ERP, POS, OMS</strong> và nền
          tảng quản lý đa kênh trên nhiều hệ sinh thái công nghệ khác nhau
          (Laravel, ASP.NET Core, Go, Node.js, React/TypeScript).
        </p>
        <p>
          Bên cạnh quá trình làm việc tại{" "}
          <strong className="text-white">HELICORP</strong> với các bài toán tối
          ưu luồng vận hành và tự động hóa bằng{" "}
          <strong className="text-white">n8n</strong>, tôi cũng xây dựng các hệ
          thống chú trọng tính toàn vẹn dữ liệu, hiệu năng tìm kiếm
          (Meilisearch, Multi-Layer Cache), thanh toán realtime qua WebSocket và
          công cụ hỗ trợ quy trình làm việc của AI Coding Agent.
        </p>
        <div className="pt-4 border-t border-zinc-800">
          <h3 className="text-xl font-semibold text-white mb-3">
            Mục tiêu nghề nghiệp
          </h3>
          <p className="text-zinc-400">
            Phát triển theo hướng Full-stack / System Engineer, kết hợp nền tảng
            kỹ thuật vững chắc với tư duy nghiệp vụ để xây dựng các sản phẩm
            phần mềm ổn định, dễ mở rộng và mang lại giá trị vận hành thực tế cho
            doanh nghiệp.
          </p>
        </div>
      </div>
    </div>
  );
};
