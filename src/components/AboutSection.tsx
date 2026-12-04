import React from 'react';

interface AboutSectionProps {
  onStartReading: () => void;
}

const ALTAR_IMAGE_URL = '/src/assets/images/sanctuary_moon_altar_1796351034156.jpg';

export const AboutSection: React.FC<AboutSectionProps> = ({ onStartReading }) => {
  return (
    <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-14">
      <div className="border-b border-[#D8BD83]/20 pb-8">
        <p className="text-xs font-medium tracking-[0.2em] text-[#B8A5D6] uppercase">
          Triết lý & Không gian chữa lành
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#F5F0EA] sm:text-4xl">
          Giới thiệu về THE MOONLIGHT TAROT
        </h2>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-[#D8BD83]/30 bg-[#171329]">
        <div className="relative aspect-[16/9] w-full bg-[#171329]">
          <img
            src={ALTAR_IMAGE_URL}
            alt="Không gian bàn trải bài Tarot thanh tĩnh dưới ánh trăng và nến ấm"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0914] via-transparent to-transparent" />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-4 text-sm leading-[1.8] text-[#F5F0EA]/80 sm:text-base">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#D8BD83]">
            Tarot như một tấm gương soi chiếu nội tâm
          </h3>
          <p>
            THE MOONLIGHT TAROT được kiến tạo như một không gian tĩnh tại giữa nhịp sống vội vã.
            Tại đây, 22 lá Ẩn Chính (Major Arcana) đại diện cho hành trình trưởng thành của tâm
            hồn — từ bước chân ngây thơ của The Fool cho đến sự trọn vẹn của The World.
          </p>
          <p>
            Mỗi lần rút bài là một cơ hội để bạn tạm dừng, đặt xuống nỗi lo âu và đối thoại trung
            thực với chính mình. Không có lá bài nào mang án định mệnh khắt khe; mọi thông điệp đều
            hướng về sự thấu hiểu, tự chủ và chữa lành.
          </p>
        </div>

        <div className="space-y-5 border-t border-[#D8BD83]/20 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <div>
            <h4 className="font-[family-name:var(--font-crest)] text-sm font-semibold tracking-wider text-[#D8BD83]">
              01. Đặt câu hỏi mở
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[#F5F0EA]/75">
              Thay vì hỏi “Khi nào điều đó xảy ra?”, hãy thử hỏi “Mình cần hiểu điều gì ngay lúc
              này?” hoặc “Cách nào giúp mình giữ sự cân bằng tốt nhất?”.
            </p>
          </div>
          <div>
            <h4 className="font-[family-name:var(--font-crest)] text-sm font-semibold tracking-wider text-[#D8BD83]">
              02. Tôn trọng trực giác riêng
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[#F5F0EA]/75">
              Bên cạnh phần giải nghĩa chuyên sâu theo từng chủ đề, cảm xúc đầu tiên của bạn khi
              nhìn thấy hình ảnh lá bài luôn là manh mối quý giá nhất.
            </p>
          </div>
          <div>
            <h4 className="font-[family-name:var(--font-crest)] text-sm font-semibold tracking-wider text-[#D8BD83]">
              03. Quyền tự quyết luôn thuộc về bạn
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[#F5F0EA]/75">
              Mọi lịch sử trải bài được lưu cục bộ trên thiết bị của bạn, không yêu cầu đăng nhập
              và không phụ thuộc vào bất kỳ yếu tố bên ngoài nào.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-center border-t border-[#D8BD83]/20 pt-8">
        <button
          type="button"
          onClick={onStartReading}
          className="rounded-lg border border-[#D8BD83] bg-[#D8BD83] px-7 py-3.5 text-sm font-semibold tracking-wider text-[#0B0914] transition-all hover:bg-[#E5CE9A]"
        >
          BẮT ĐẦU TRẢI BÀI NGAY
        </button>
      </div>
    </section>
  );
};
