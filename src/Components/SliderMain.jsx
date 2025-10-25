import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y, EffectCube } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cube";
import "swiper/css/pagination";
import "swiper/css/navigation"; // import navigation styles

const SliderMain = () => {
  const [slides, setSlides] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/slidertoys.json")
      .then(res => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then(data => setSlides(data))
      .catch(err => setError(err.message));
  }, []);

  if (error) return <p>Error loading slides: {error}</p>;
  if (slides.length === 0) return <p>Loading slides...</p>;

  return (
    <div className="mt-10 mb-5">
      <p className="text-center mb-7 font-semibold fredoka-font text-xl md:text-2xl text-primary">Top Rated Toys </p>
<div className="flex justify-center relative ">
      
      <Swiper
        modules={[Navigation, Pagination, Scrollbar, A11y, EffectCube]}
        spaceBetween={6}
        slidesPerView={3}
        centeredSlides={true}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        effect="cube"
        cubeEffect={{
          shadow: true,
          slideShadows: true,
          shadowOffset: 20,
          shadowScale: 0.94,
        }}
        className="max-h-[400px] w-4/5 relative"
      >
        {slides.map(slide => (
          <SwiperSlide key={slide.toyId}>
            <img
              src={slide.pictureURL}
              alt={slide.toyName}
              className="h-[360px] w-full object-contain rounded-lg bg-transparent"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Optional: manually adjust navigation buttons position */}
      <div className="absolute top-1/2 left-2 transform -translate-y-1/2 z-10">
        <button className="swiper-button-prev text-black"></button>
      </div>
      <div className="absolute top-1/2 right-2 transform -translate-y-1/2 z-10">
        <button className="swiper-button-next text-black"></button>
      </div>
    </div>
    </div>
    
  );
};

export default SliderMain;
