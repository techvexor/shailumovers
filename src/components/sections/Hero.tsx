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
    <section className="relative w-full h-[100dvh] min-h-[600px] overflow-hidden">
      {/* Full-screen Image Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className="absolute inset-0 w-full h-full transition-all duration-700 ease-in-out will-change-transform"
          style={{
            opacity: currentSlide === index ? 1 : 0,
            transform: currentSlide === index ? "scale(1)" : "scale(1.08)",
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
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 z-[1]" />

      {/* Main Content */}
      <div className="relative z-10 flex items-center h-full w-full">
        <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1440px] mx-auto">
          <div className="max-w-[92%] sm:max-w-xl md:max-w-2xl lg:max-w-2xl xl:max-w-3xl space-y-5 sm:space-y-6 md:space-y-7">

            {/* Location Badge */}
            <div
              key={`badge-${textKey}`}
              className="inline-flex items-center gap-2.5 bg-white/[0.08] backdrop-blur-xl border border-white/[0.15] rounded-full px-4 py-2 sm:px-5 sm:py-2.5 animate-fade-up"
            >
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
              <span className="font-body text-[11px] sm:text-xs text-white/80 tracking-[0.15em] uppercase font-medium">
                Now Serving {slides[currentSlide].location}
              </span>
            </div>

            {/* Headline */}
            <h1
              key={`title-${textKey}`}
              className="font-display text-[32px] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.05] tracking-[-0.03em] animate-fade-up"
            >
              {slides[currentSlide].tagline}
            </h1>

            {/* Accent line */}
            <div
              key={`line-${textKey}`}
              className="w-16 sm:w-20 h-1 rounded-full animate-fade-up"
              style={{ background: "linear-gradient(90deg, hsl(24 95% 53%), hsl(174 72% 40%))" }}
            />

            {/* Subtext */}
            <p
              key={`sub-${textKey}`}
              className="font-body text-[15px] sm:text-base md:text-lg lg:text-xl text-white/60 max-w-[90%] sm:max-w-md md:max-w-lg leading-relaxed animate-fade-up"
            >
              {slides[currentSlide].subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 animate-fade-up">
              <Button
                size="lg"
                className="bg-brand-orange hover:bg-brand-orange/90 text-white font-bold h-13 sm:h-14 px-7 sm:px-9 text-sm sm:text-[15px] shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-[1.02] group rounded-2xl tracking-wide w-full sm:w-auto justify-center"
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
                className="border-2 border-white/20 bg-white/[0.05] text-white hover:bg-white hover:text-brand-navy font-semibold h-13 sm:h-14 px-7 sm:px-9 text-sm sm:text-[15px] transition-all duration-300 rounded-2xl backdrop-blur-sm w-full sm:w-auto justify-center"
                onClick={() => (window.location.href = "tel:+917011638761")}
              >
                <Phone className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                Call Now
              </Button>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-4 sm:gap-5 md:gap-8 pt-3 sm:pt-6 animate-fade-up">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-2 sm:gap-3">
                  {i > 0 && (
                    <div className="w-px h-8 sm:h-10 bg-white/10 mr-2" />
                  )}
                  <div
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white/[0.08] border border-white/[0.1]"
                  >
                    <stat.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-orange" />
                  </div>
                  <div>
                    <div className="font-display text-sm sm:text-base md:text-lg font-bold text-white leading-tight">
                      {stat.value}
                    </div>
                    <div className="font-body text-[9px] sm:text-[10px] text-white/40 uppercase tracking-[0.15em]">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-3 md:left-6 lg:left-10 top-1/2 -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 rounded-2xl bg-white/[0.08] backdrop-blur-xl border border-white/[0.12] hidden sm:flex items-center justify-center text-white hover:bg-white/20 hover:border-white/25 transition-all duration-300"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-3 md:right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 rounded-2xl bg-white/[0.08] backdrop-blur-xl border border-white/[0.12] hidden sm:flex items-center justify-center text-white hover:bg-white/20 hover:border-white/25 transition-all duration-300"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 sm:gap-4">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="group flex flex-col items-center gap-1.5 sm:gap-2"
            aria-label={`Go to ${slide.location}`}
          >
            <span
              className={`font-body text-[9px] sm:text-[10px] uppercase tracking-[0.15em] transition-all duration-300 hidden sm:block ${
                currentSlide === index
                  ? "text-white/90 opacity-100"
                  : "text-white/0 opacity-0 group-hover:text-white/50 group-hover:opacity-100"
              }`}
            >
              {slide.location}
            </span>
            <span
              className={`block rounded-full transition-all duration-500 ${
                currentSlide === index
                  ? "w-8 sm:w-10 h-[3px] bg-brand-orange"
                  : "w-2.5 sm:w-3 h-[3px] bg-white/25 group-hover:bg-white/50"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 right-10 z-20 hidden lg:flex flex-col items-center gap-2">
        <div className="w-5 h-9 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/40 rounded-full animate-bounce" />
        </div>
        <span className="font-body text-[9px] text-white/30 uppercase tracking-[0.2em]">
          Scroll
        </span>
      </div>
    </section>
  );
};

export default Hero;
