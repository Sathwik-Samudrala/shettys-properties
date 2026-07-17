import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { heroSlides } from "@/data/site";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function HeroSlider() {
  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        loop
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        className="h-full w-full [&_.swiper-button-next]:text-gold [&_.swiper-button-prev]:text-gold [&_.swiper-pagination-bullet-active]:!bg-gold"
      >
        {heroSlides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-full w-full">
              <img src={s.image} alt={s.title} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/40 to-navy/85" />
              <div className="relative h-full container-pad flex flex-col justify-center max-w-4xl">
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className="text-gold text-xs md:text-sm tracking-[0.4em] uppercase mb-4">{s.eyebrow}</div>
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.05]">
                    {s.title}
                  </h1>
                  <p className="mt-6 text-base md:text-lg text-white/85 max-w-2xl">{s.description}</p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy hover:brightness-110 transition"
                    >
                      Explore Projects <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 backdrop-blur px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-navy transition"
                    >
                      <CalendarCheck className="h-4 w-4" /> Book Free Site Visit
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}