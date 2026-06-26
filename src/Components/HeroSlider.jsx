import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import img1 from "../assets/images/img1.jpg";
import img3 from "../assets/images/img3.jpg";
import img4 from "../assets/images/img4.jpg";
import img5 from "../assets/images/img5.jpg";
import ai from "../assets/images/ai.jpg";





import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    image: img1,
    title: "Building Africa's Future Through Ubuntu",
    description:
      "Connecting technology, humanity, culture, sport and enterprise for sustainable development.",
  },
  {
     image: ai,
    title: "Ethical AI for Human Progress",
    description:
      "Empowering communities through digital inclusion, women-led innovation, and responsible technology.",
  },
  {
    image: img3,
    title: "Sport Beyond Competition",
    description:
      "Promoting inclusion, anti-bullying initiatives, adaptive sports, and leadership through Ubuntu values.",
  },
  {
   image: img4,
    title: "Preserving Heritage, Inspiring Generations",
    description:
      "Celebrating Africa's rich cultural identity through storytelling, arts, and gastronomy.",
  },
  
];

function HeroSlider() {
  return (
    <section id="home">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="h-screen"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative h-screen bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
              }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60"></div>

              {/* Content */}
              
                <div className="relative z-10 flex h-full items-center">
                  <div className="w-full px-6 md:px-16 lg:px-24">
                    
                    {/* Glass container */}
                    <div className="max-w-4xl bg-black/40 backdrop-blur-md p-8 md:p-10 rounded-3xl border border-white/10">

                      <h1 className="text-white text-2xl md:text-5xl font-bold mb-6 text-left leading-tight">
                        {slide.title}
                      </h1>

                      <p className="text-gray-200 text-lg md:text-xl mb-8 text-left">
                        {slide.description}
                      </p>

                      {/* <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
                        Learn More
                      </button> */}

                    </div>

                  </div>
                </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default HeroSlider;