'use client'
import React, { useRef } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules'
import styles from './Hero.module.css'
import { useRouter } from "next/navigation"

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'

const Hero = () => {
  const swiperRef = useRef(null)
  const router = useRouter()

  // Swiper Data
  const swiperData = [
    { id: 1, title: "Burger", image: "/burger.png", text: "Delicious burger with fresh ingredients" },
    { id: 2, title: "Mexican", image: "/mexican.png", text: "Spicy and flavorful Mexican cuisine" },
    { id: 3, title: "Pizza", image: "/pizza.png", text: "Authentic Italian pizza" },
    { id: 4, title: "Sushi", image: "/sushi.png", text: "Fresh Japanese sushi rolls" },
    { id: 5, title: "Bbq", image: "/bbq.png", text: "Delicious grilled BBQ" },
    { id: 6, title: "Indian", image: "/indian.png", text: "Creamy and cheesy Indian dishes" },
    { id: 7, title: "Sea Food", image: "/Sea food.png", text: "Fresh and tasty seafood dishes" },
    { id: 8, title: "Salad", image: "/Salad.png", text: "Healthy and fresh salad options" },
    { id: 9, title: "Noodles", image: "/Noodles.png", text: "Italian Noodles with rich sauces" },
    { id: 10, title: "Meat", image: "/Meat.png", text: "Delicious grilled meat dishes" },
    { id: 11, title: "Sandwich", image: "/Sandwich.png", text: "Creamy and cheesy sandwich dishes" },
  ]

  // Handle Button Click
  const handleClick = (item) => {
    const slug = item.title.toLowerCase().replace(/\s+/g, '-');
    router.push(`/food/${slug}`);
  }

  return (
    <div className={styles.hero_container}>
      <div className={styles.hero_content}>
        <Image
          src="/All.png"
          alt="Hero Image"
          width={500}
          height={500}
          className={styles.hero_image}
          priority
        />
        <div className={styles.hero_text}>
          <h1>Welcome to My App</h1>
          <p>This is a simple hero section.</p>
        </div>
      </div>
      
      <div className={styles.hero_swipper}>
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
          spaceBetween={20}
          slidesPerView={3}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          navigation={{
            prevEl: `.${styles.swiper_nav_prev}`,
            nextEl: `.${styles.swiper_nav_next}`,
          }}
          pagination={{
            el: `.${styles.swiper_pagination}`,
            clickable: true,
            renderBullet: function (index, className) {
              return `<span class="${className} ${styles.swiper_dot}"></span>`;
            },
          }}
          effect="coverflow"
          coverflowEffect={{
            rotate: 15,
            stretch: 0,
            depth: 100,
            modifier: 2,
            slideShadows: true,
          }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 10 },
            480: { slidesPerView: 2, spaceBetween: 15 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          className={styles.swiper_container}
        >
          {swiperData.map((item) => (
            <SwiperSlide key={item.id} className={styles.swiper_slide}>
              <div className={styles.swiper_slide_content}>
                <button 
                  className={styles.image_button}
                  onClick={() => handleClick(item)}
                  type="button"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={80}
                    height={80}
                    className={styles.slide_image}
                    onError={(e) => {
                      // Fallback to a placeholder or hide
                      e.target.src = '/placeholder.png'
                    }}
                  />
                </button>
                <h3 className={styles.swiper_slide_title}>{item.title}</h3>
                <p className={styles.swiper_slide_text}>{item.text}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <div className={`${styles.swiper_nav} ${styles.swiper_nav_prev}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className={`${styles.swiper_nav} ${styles.swiper_nav_next}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Custom Pagination */}
        <div className={styles.swiper_pagination}></div>
      </div>
    </div>
  )
}
  

export default Hero