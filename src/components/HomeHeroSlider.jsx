import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

function HomeHeroSlider() {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 3000 }}
      loop
    >
      <SwiperSlide>
        <img src="/banner1.jpg" className="w-full h-[500px] object-cover" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/banner2.jpg" className="w-full h-[500px] object-cover" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/banner3.jpg" className="w-full h-[500px] object-cover" />
      </SwiperSlide>
    </Swiper>
  );
}

export default HomeHeroSlider;