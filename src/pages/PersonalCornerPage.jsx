// src/pages/PersonalCornerPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import XeDap from "../assets/XeDap.jpg";
import DocSach from "../assets/DocSach.jpg";
export const PersonalCornerPage = () => {
  return (
    <div className="w-full">
      <PageHeader title="Góc Cá Nhân" subtitle="Không chỉ là công việc..." />
      <div className="space-y-12 mx-20">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <img
            src={XeDap}
            alt="Đạp xe"
            className="w-full md:w-1/3 rounded-lg shadow-lg object-cover"
          />
          <div className="md:w-1/2">
            <h3 className="text-3xl font-semibold text-white mb-4">
              Đam mê Đạp xe
            </h3>
            <p className="text-gray-300 text-xl text-justify">
              Ngoài thời gian làm việc với code và các hệ thống, tôi tìm thấy sự
              cân bằng bằng cách đạp xe đường dài. Việc này không chỉ giúp tôi
              rèn luyện sức khỏe mà còn mang lại cho tôi sự kiên trì và một cái
              đầu minh mẫn.
            </p>
            <p className="text-gray-300 text-lg mt-4">
              Giống như việc tối ưu một luồng vận hành, đạp xe dạy tôi cách quản
              lý năng lượng và vượt qua các chướng ngại vật một cách bền bỉ.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row-reverse items-center gap-8">
          <img
            src={DocSach}
            alt="Đọc sách"
            className="w-full md:w-1/4 rounded-lg shadow-lg object-cover"
          />
          <div className="md:w-1/1.9">
            <h3 className="text-3xl font-semibold text-white mb-4">Đọc sách</h3>
            <p className="text-gray-300 text-xl ">
              Sách là người thầy của tôi. Tôi đặc biệt yêu thích các cuốn sách
              về tư duy hệ thống, quản trị doanh nghiệp và tiểu sử của các nhà
              lãnh đạo công nghệ. Chúng cung cấp cho tôi một bức tranh lớn hơn
              về cách công nghệ định hình thế giới.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
