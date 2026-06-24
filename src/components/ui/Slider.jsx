import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export function Slider({
  items,
  renderItem,
  autoplay = true,
  slidesPerView = 1,
  spaceBetween = 24,
  className = '',
  breakpoints = {
    640: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
}) {
  return (
    <div className={`swiper-container-custom w-full cursor-grab active:cursor-grabbing ${className}`}>
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={spaceBetween}
        slidesPerView={slidesPerView}
        autoplay={autoplay ? {
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        } : false}
        pagination={{
          clickable: true,
          bulletClass: 'swiper-pagination-bullet bg-brand-muted/40 transition-all duration-300',
          bulletActiveClass: '!bg-brand-indigo !w-6 rounded-full'
        }}
        breakpoints={breakpoints}
        className="w-full pb-14"
      >
        {items.map((item, index) => (
          <SwiperSlide key={index} className="h-auto">
            {renderItem(item, index)}
          </SwiperSlide>
        ))}
      </Swiper>
      
      {/* Dynamic Style Injection for beautiful pagination bullets */}
      <style>{`
        .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          display: inline-block;
          border-radius: 50%;
          cursor: pointer;
          margin: 0 4px !important;
        }
        .swiper-pagination-bullet-active {
          width: 24px !important;
          border-radius: 4px !important;
        }
        .swiper-container-custom .swiper-pagination {
          bottom: 0px !important;
        }
      `}</style>
    </div>
  );
}
