import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-apple-darkBlue text-white pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        <section>
          <h3 className="text-lg font-bold mb-6 tracking-wider uppercase border-b border-white/10 pb-2 inline-block">Thông tin liên hệ</h3>
          <div className="space-y-4 text-sm text-gray-300">
            <p>CN1: Hunghau House: 613 Âu Cơ, Q.Tân Phú, TP.HCM</p>
            <p>CN2: Harmony Campus: 624 Âu Cơ, Q.Tân Phú, TP.HCM</p>
            <p>CN3: HungHau Campus: Đại lộ Nguyễn Văn Linh Khu đô thị Nam, TP.HCM</p>
            <p>Email: nguyentronghung11102019@gmail.com</p>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold mb-6 tracking-wider uppercase border-b border-white/10 pb-2 inline-block">Dịch vụ & Hỗ trợ</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer transition-colors">Chính sách giao hàng</li>
            <li className="hover:text-white cursor-pointer transition-colors">Chính sách thu cũ đổi mới</li>
            <li className="hover:text-white cursor-pointer transition-colors">Chính sách bảo hành</li>
            <li className="hover:text-white cursor-pointer transition-colors">Điều cần biết khi mua trả góp 0%</li>
            <li className="hover:text-white cursor-pointer transition-colors">Câu hỏi thường gặp</li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-bold mb-6 tracking-wider uppercase border-b border-white/10 pb-2 inline-block">Hotline</h3>
          <div className="space-y-4">
            <div className="flex flex-col">
              <span className="text-gray-400 text-xs uppercase">Hotline mua hàng</span>
              <a href="tel:0327157039" className="text-2xl font-bold hover:text-apple-blue transition-colors">0327 157 039</a>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-400 text-xs uppercase">Chăm sóc khách hàng</span>
              <a href="tel:0327157039" className="text-2xl font-bold hover:text-apple-blue transition-colors">0327 157 039</a>
            </div>
          </div>
        </section>
      </div>
      
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/5 text-center text-gray-500 text-xs">
        <p>© 2025 Hẹ Hẹ Store Pro. All rights reserved. Designed for Apple Enthusiasts.</p>
      </div>
    </footer>
  );
};

export default Footer;
