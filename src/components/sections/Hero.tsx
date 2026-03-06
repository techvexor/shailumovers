import { useState, useEffect, useCallback } from "react";
import { Phone, ArrowRight, ChevronLeft, ChevronRight, Shield, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const slides = [
  {
    image: "https://ideogram.ai/assets/image/balanced/response/JxEPBF1gSQCFK_ifMmfoGw@2k",
    location: "Noida",
    tagline: "Seamless Moves Across Noida",
    subtitle: "Trusted by 500+ families for stress-free relocations",
  },
  {
    image: "https://ideogram.ai/assets/image/balanced/response/FfglC7qxQkyeEwiOXS7zaA@2k",
    location: "Delhi",
    tagline: "Trusted Movers in Delhi NCR",
    subtitle: "Professional packing, safe delivery, on-time every time",
  },
  {
    image: "https://ideogram.ai/assets/image/balanced/response/bhmN_xEHSCSSJWaj1JfUbA@2k",
    location: "Noida Extension",
    tagline: "Safe & Swift Relocations",
    subtitle: "Expert team handling your belongings with utmost care",
  },
  {
    image: "https://ideogram.ai/assets/image/balanced/response/rajkpIXiThCpMZSL_GZfmA@2k",
    location: "Greater Noida",
    tagline: "Your Move, Our Mission",
    subtitle: "End-to-end relocation solutions tailored for you",
  },
  {
    image: "https://www.movingsolutions.in/blog/wp-content/uploads/2021/02/iba-approved-packers-and-movers-in-pune.jpg",
    location: "South Delhi",
    tagline: "Premium Moving Experience",
    subtitle: "White-glove service from pickup to final placement",
  },
];

const stats = [
  { icon: Star, value: "4.9★", label: "Rating" },
  { icon: Shield, value: "100%", label: "Insured" },
  { icon: Clock, value: "24/7", label: "Support" },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [textKey, setTextKey] = useState(0);

  const goToSlide = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrentSlide(index);
      setTextKey((prev) => prev + 1);
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [isTransitioning]
  );

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }, [currentSlide, goToSlide]);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(nextSlide, 4500);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative w-full h-[100dvh] min-h-[580px] overflow-hidden">
      {/* Full-screen Image Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className="absolute inset-0 w-full h-full transition-all duration-700 ease-in-out will-change-transform"
          style={{
            opacity: currentSlide === index ? 1 : 0,
            transform: currentSlide === index ? "scale(1)" : "scale(1.05)",
          }}
        >
          <img
            src={slide.image}
            alt={slide.location}
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading={index === 0 ? "eager" : "lazy"}
            draggable={false}
          />
        </div>
      ))}

      {/* Multi-layer Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-[1]" />

      {/* Main Content */}
      <div className="relative z-10 flex items-center h-full w-full">
        <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1440px] mx-auto">
          <div className="max-w-[92%] sm:max-w-xl md:max-w-2xl lg:max-w-2xl xl:max-w-3xl space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-7">

            {/* Location Badge */}
            <div
              key={`badge-${textKey}`}
              className="inline-flex items-center gap-2 sm:gap-2.5 bg-white/10 backdrop-blur-md border border-white/25 rounded-full px-3.5 py-1.5 sm:px-5 sm:py-2 animate-fade-up"
            >
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-brand-orange animate-pulse" />
              <span className="font-body text-[11px] sm:text-xs md:text-sm text-white/90 tracking-widest uppercase font-medium">
                Now Serving {slides[currentSlide].location}
              </span>
            </div>

            {/* Headline */}
            <h1
              key={`title-${textKey}`}
              className="font-display text-[28px] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[82px] font-extrabold text-white leading-[1.08] sm:leading-[1.05] tracking-tight animate-fade-up"
              style={{ textShadow: "0 4px 32px rgba(0,0,0,0.5)" }}
            >
              {slides[currentSlide].tagline}
            </h1>

            {/* Accent line */}
            <div
              key={`line-${textKey}`}
              className="w-12 sm:w-16 md:w-20 h-1 bg-brand-orange rounded-full animate-fade-up"
            />

            {/* Subtext */}
            <p
              key={`sub-${textKey}`}
              className="font-body text-sm sm:text-base md:text-lg lg:text-xl text-white/75 max-w-[90%] sm:max-w-md md:max-w-lg leading-relaxed animate-fade-up"
            >
              {slides[currentSlide].subtitle}
            </p>

            {/* CTA Buttons — stack on mobile, row on sm+ */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1 sm:pt-2 animate-fade-up">
              <Button
                size="lg"
                className="bg-brand-orange hover:bg-brand-orange/90 text-white font-bold h-12 sm:h-14 px-6 sm:px-9 text-sm sm:text-base shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 transition-all duration-300 hover:scale-105 group rounded-full tracking-wide w-full sm:w-auto justify-center"
                onClick={() =>
                  document
                    .getElementById("quote-form")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Get Free Quote
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/30 bg-white/5 text-white hover:bg-white hover:text-brand-navy font-semibold h-12 sm:h-14 px-6 sm:px-9 text-sm sm:text-base transition-all duration-300 rounded-full backdrop-blur-sm tracking-wide w-full sm:w-auto justify-center"
                onClick={() => (window.location.href = "tel:+917011638761")}
              >
                <Phone className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                Call Now
              </Button>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-3 sm:gap-4 md:gap-6 pt-2 sm:pt-4 animate-fade-up">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-1.5 sm:gap-2.5">
                  {i > 0 && (
                    <div className="w-px h-6 sm:h-8 bg-white/15 mr-1 sm:mr-2" />
                  )}
                  <div
                    className="w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(255,107,53,0.15)", border: "1px solid rgba(255,107,53,0.3)" }}
                  >
                    <stat.icon className="w-3 h-3 sm:w-4 sm:h-4 text-brand-orange" />
                  </div>
                  <div>
                    <div className="font-display text-sm sm:text-base md:text-lg font-bold text-white leading-tight">
                      {stat.value}
                    </div>
                    <div className="font-body text-[8px] sm:text-[10px] text-white/50 uppercase tracking-widest">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Navigation Arrows — hidden on mobile */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hidden sm:flex items-center justify-center text-white hover:bg-white/25 hover:border-white/40 transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hidden sm:flex items-center justify-center text-white hover:bg-white/25 hover:border-white/40 transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Slide Indicators — responsive */}
      <div className="absolute bottom-5 sm:bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:gap-4">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="group flex flex-col items-center gap-1 sm:gap-2"
            aria-label={`Go to ${slide.location}`}
          >
            <span
              className={`font-body text-[8px] sm:text-[10px] uppercase tracking-widest transition-all duration-300 hidden sm:block ${
                currentSlide === index
                  ? "text-white opacity-100"
                  : "text-white/0 opacity-0 group-hover:text-white/60 group-hover:opacity-100"
              }`}
            >
              {slide.location}
            </span>
            <span
              className={`block rounded-full transition-all duration-500 ${
                currentSlide === index
                  ? "w-7 sm:w-10 h-[3px] bg-brand-orange"
                  : "w-2 sm:w-3 h-[3px] bg-white/35 group-hover:bg-white/60"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Scroll Indicator — desktop only */}
      <div className="absolute bottom-10 right-8 z-20 hidden lg:flex flex-col items-center gap-2">
        <div className="w-5 h-9 border-2 border-white/25 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce" />
        </div>
        <span className="font-body text-[9px] text-white/35 uppercase tracking-widest">
          Scroll
        </span>
      </div>
    </section>
  );
};

export default Hero;
