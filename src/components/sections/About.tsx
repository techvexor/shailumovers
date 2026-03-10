import { useState, useEffect } from "react";
import { Target, Eye, Award } from "lucide-react";

const About = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const equipmentCards = [
    {
      title: "Modern Fleet",
      description: "10+ GPS-tracked trucks of various sizes to handle any move.",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80",
      alt: "Moving trucks"
    },
    {
      title: "Quality Materials",
      description: "Premium packing supplies to protect your valuables.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
      alt: "Packing materials"
    },
    {
      title: "Safety Equipment",
      description: "Professional tools for safe loading and handling.",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
      alt: "Professional tools"
    },
    {
      title: "Climate Control",
      description: "Temperature-controlled storage units for sensitive items.",
      image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&q=80",
      alt: "Climate control storage"
    },
    {
      title: "Insurance Coverage",
      description: "Full coverage insurance on all items during transit.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
      alt: "Insurance coverage"
    },
    {
      title: "Heavy Equipment",
      description: "Specialized equipment for handling heavy and fragile items.",
      image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80",
      alt: "Heavy equipment"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % equipmentCards.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [equipmentCards.length]);

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800&q=80"
                alt="Professional moving team"
                className="w-full h-[480px] object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 bg-brand-orange/5 w-32 h-32 rounded-full -z-10"></div>
            <div className="absolute -top-6 -left-6 bg-brand-teal/5 w-24 h-24 rounded-full -z-10"></div>
          </div>

          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-brand-orange/[0.08] rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-brand-orange">About Us</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-bold text-brand-navy mb-6 leading-[1.1] tracking-tight">
              Moving People Forward Since 2014
            </h2>
            <div className="space-y-4 font-body text-[15px] text-brand-gray leading-relaxed">
              <p>
                Founded in Noida, <strong className="text-brand-charcoal">Shailu Movers</strong> has grown from a small local 
                moving company to one of Delhi NCR's most trusted relocation services, serving 
                over 500 families and businesses.
              </p>
              <p>
                Our team of trained professionals treats every move with the same level of care 
                and attention, whether it's a studio apartment or a large corporate office. 
                We believe in transparent pricing, timely service, and zero damage guarantees.
              </p>
              <p>
                With a modern fleet of GPS-tracked vehicles, premium packing materials, and 
                comprehensive insurance coverage, we ensure your belongings reach safely 
                every single time.
              </p>
            </div>

            {/* Awards/Certifications */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3">
                <div className="bg-brand-teal/[0.08] w-12 h-12 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-brand-teal" />
                </div>
                <div>
                  <div className="font-semibold text-brand-navy text-sm">Licensed</div>
                  <div className="text-sm text-brand-gray">Govt. Certified</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-brand-orange/[0.08] w-12 h-12 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-brand-orange" />
                </div>
                <div>
                  <div className="font-semibold text-brand-navy text-sm">ISO 9001</div>
                  <div className="text-sm text-brand-gray">Quality Certified</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {/* Mission */}
          <div className="bg-gray-50/80 rounded-3xl p-8 lg:p-10 border border-gray-100 hover:border-brand-orange/20 transition-all duration-300 hover:shadow-lg hover:shadow-brand-orange/[0.03]">
            <div className="bg-gradient-to-br from-brand-orange to-orange-500 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-orange/20">
              <Target className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-display text-2xl font-bold text-brand-navy mb-4 tracking-tight">
              Our Mission
            </h3>
            <p className="font-body text-[15px] text-brand-gray leading-relaxed">
              To provide world-class moving services that prioritize customer satisfaction, 
              safety, and affordability. We aim to set new standards in the relocation industry 
              through innovation, professionalism, and genuine care for our customers' needs.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-gray-50/80 rounded-3xl p-8 lg:p-10 border border-gray-100 hover:border-brand-teal/20 transition-all duration-300 hover:shadow-lg hover:shadow-brand-teal/[0.03]">
            <div className="bg-gradient-to-br from-brand-teal to-teal-500 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-teal/20">
              <Eye className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-display text-2xl font-bold text-brand-navy mb-4 tracking-tight">
              Our Vision
            </h3>
            <p className="font-body text-[15px] text-brand-gray leading-relaxed">
              To be India's most trusted and customer-centric moving company, expanding our 
              services across the nation while maintaining the personal touch and reliability 
              that our customers have come to expect from us.
            </p>
          </div>
        </div>

        {/* Equipment Showcase */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="font-display text-3xl md:text-4xl font-bold text-brand-navy mb-4 tracking-tight">
              Our Fleet & Equipment
            </h3>
            <p className="font-body text-[15px] text-brand-gray max-w-2xl mx-auto leading-relaxed">
              Modern, well-maintained vehicles and professional equipment ensure 
              safe transportation of your belongings.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Main carousel container */}
            <div className="overflow-hidden rounded-3xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {equipmentCards.map((card, index) => (
                  <div
                    key={index}
                    className="w-full flex-shrink-0"
                  >
                    <div className="rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                      <img
                        src={card.image}
                        alt={card.alt}
                        className="w-full h-72 object-cover"
                      />
                      <div className="p-7 bg-white">
                        <h4 className="font-display text-xl font-bold text-brand-navy mb-2 tracking-tight">
                          {card.title}
                        </h4>
                        <p className="font-body text-brand-gray text-[15px]">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + equipmentCards.length) % equipmentCards.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm text-brand-navy w-10 h-10 rounded-2xl hover:bg-white shadow-lg transition-all duration-300 flex items-center justify-center border border-gray-100"
            >
              ←
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % equipmentCards.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm text-brand-navy w-10 h-10 rounded-2xl hover:bg-white shadow-lg transition-all duration-300 flex items-center justify-center border border-gray-100"
            >
              →
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {equipmentCards.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    index === currentSlide
                      ? "bg-brand-orange w-7"
                      : "bg-gray-200 hover:bg-gray-300 w-2"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
