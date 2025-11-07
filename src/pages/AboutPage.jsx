// src/pages/AboutPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import name from "../data/personalInfo.js";
import PersonalIfnormation from "../data/personalInfo.js";

export const AboutPage = () => {
  return (
    <div className="w-full">
      <PageHeader title="Về Tôi" subtitle="Đam mê, Mục tiêu và Câu chuyện" />
      <div className="space-y-8 text-gray-300 text-lg max-w-4xl">
        <p>
          Chào bạn, tôi là {PersonalIfnormation.name}{" "}
          {PersonalIfnormation.DateOfBirth}. Hiện tôi đang là sinh viên năm 2
          chuyên ngành Kỹ thuật Phần mềm tại Đại học Công Thương TPHCM (HUIT).
        </p>
        <p>
          Tôi có một niềm đam mê lớn với việc tìm hiểu và tối ưu hóa các quy
          trình nghiệp vụ. Đó là lý do tôi chọn dấn thân vào mảng{" "}
          <strong className="text-blue-400">
            ERP (Enterprise Resource Planning)
          </strong>{" "}
          và tự động hóa. Tôi tin rằng công nghệ là chìa khóa để giải phóng
          doanh nghiệp khỏi các tác vụ lặp đi lặp lại, cho phép họ tập trung vào
          sự sáng tạo và phát triển.
        </p>
        <p>
          Với kinh nghiệm làm việc tại{" "}
          <strong className="text-white">HELICORP</strong>, tôi đã có cơ hội
          thực chiến với các hệ thống quản lý đơn hàng và luồng vận hành phức
          tạp. Tôi đặc biệt tự hào về khả năng sử dụng{" "}
          <strong className="text-white">n8n</strong> để kết nối và tự động hóa
          luồng vận hành giữa các nền tảng bán hàng khác nhau.
        </p>
        <h3 className="text-2xl font-semibold text-white pt-4">
          Mục tiêu nghề nghiệp
        </h3>
        <p>
          Mục tiêu của tôi là trở thành một chuyên gia về Tích hợp Hệ thống
          (System Integrator) và Tư vấn Giải pháp (Solution Consultant), giúp
          các doanh nghiệp SME chuyển đổi số thành công.
        </p>
      </div>
    </div>
  );
};
