import React from 'react';
import { Pagination, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import styles from './style.module.css';

function Tutorial() {
  return (
    <div className='swiper-container tutorial-Slider'>
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        modules={[Navigation, Pagination]}
        className='mySwiper'
      >
        <SwiperSlide className={styles.tutorialSlide}>
          <div className={styles.tutorialText}>슬라이드1</div>
          <div className={styles.tutorialContent}>
            <img
              src={`${process.env.PUBLIC_URL}/static/img/tutorial/tutorial_content01.png`}
              alt=''
            />
          </div>
        </SwiperSlide>
        <SwiperSlide className={styles.tutorialSlide}>
          <div className={styles.tutorialText}>슬라이드2</div>
          <div className={styles.tutorialContent}>
            <img
              src={`${process.env.PUBLIC_URL}/static/img/tutorial/tutorial_content01.png`}
              alt=''
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default Tutorial;
