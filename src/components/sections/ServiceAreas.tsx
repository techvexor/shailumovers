import { MapPin, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const serviceAreas = [
  {
    city: "Noida",
    areas: ["Sector 101", "Sector 62", "Sector 51", "Sector 93", "Sector 119"],
    image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=600&q=80",
  },
  {
    city: "Greater Noida",
    areas: ["Knowledge Park", "Omicron", "Ecotech Extn", "Site V", "West"],
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80",
  },
  {
    city: "Delhi NCR",
    areas: ["East Delhi", "South Delhi", "West Delhi", "North Delhi", "Central Delhi"],
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80",
  },
  {
    city: "Gurgaon",
    areas: ["DLF Phase", "Sector 31", "Sector 12", "Cyber Hub", "MG Road"],
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80",
  },
  {
    city: "Faridabad",
    areas: ["Sector 7", "Sector 15", "Sector 16", "Old City", "Escorts Chowk"],
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80",
  },
  {
    city: "Ghaziabad",
    areas: ["Raj Nagar", "Indirapuram", "Vaishali", "Kavi Nagar", "Vasundhara"],
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600&q=80",
  },
];

const ServiceAreas = () => {
  return (
    <section id="areas" className="py-20 lg:py-28 bg-gradient-to-b from-gray-50/80 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-brand-orange/[0.08] rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-brand-orange">Where We Operate</p>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] font-bold text-brand-navy mb-5 leading-[1.1] tracking-tight">
            Service Areas
          </h2>
          <p className="font-body text-base md:text-lg text-brand-gray leading-relaxed max-w-2xl mx-auto">
            We provide professional moving services in Sector 101, Noida and across the Delhi NCR region. 
            Find your location and experience hassle-free relocation.
          </p>
        </div>

        {/* Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-14">
          {serviceAreas.map((area, index) => (
            <Card
              key={index}
              className="group overflow-hidden shadow-sm hover:shadow-xl hover:shadow-brand-orange/[0.05] transition-all duration-500 hover:-translate-y-1.5 border border-gray-100 hover:border-brand-orange/20 cursor-pointer rounded-2xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={area.image}
                  alt={area.city}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-white">
                    <MapPin className="w-5 h-5 text-brand-orange" />
                    <h3 className="font-display text-2xl font-bold tracking-tight">{area.city}</h3>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="font-semibold text-brand-navy mb-2.5 text-sm">Popular Areas:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {area.areas.map((location, idx) => (
                      <span
                        key={idx}
                        className="inline-block bg-brand-teal/[0.08] text-brand-teal px-3 py-1 rounded-lg text-sm font-medium"
                      >
                        {location}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="inline-flex items-center text-brand-orange font-semibold group-hover:gap-2.5 gap-1.5 transition-all duration-300 mt-1 text-sm">
                  View Services
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* SEO Content Block */}
        <div className="bg-white rounded-3xl p-7 lg:p-10 shadow-sm border border-gray-100 max-w-5xl mx-auto">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-brand-navy mb-6 text-center tracking-tight">
            Comprehensive Moving Services Across India
          </h3>
          <div className="font-body text-brand-gray leading-relaxed space-y-4 text-[15px]">
            <p>
              <strong className="text-brand-charcoal">Shailu Movers</strong> is your trusted partner for <strong className="text-brand-charcoal">home shifting</strong>, 
              <strong className="text-brand-charcoal"> office relocation</strong>, and <strong className="text-brand-charcoal">local transport services</strong> in 
              <strong className="text-brand-charcoal"> Sector 101, Noida</strong>. With professional expertise, we specialize in providing 
              safe, reliable, and affordable moving solutions across the Delhi NCR region.
            </p>
            <p>
              Our services extend across <strong className="text-brand-charcoal">Noida, Greater Noida, Delhi, Gurgaon, Faridabad, and Ghaziabad</strong>. 
              Whether you're moving within Noida or relocating to another city in NCR, our team of professional 
              movers ensures a smooth and stress-free experience.
            </p>
            <p>
              We offer door-to-door pickup and delivery, professional packing services, loading and 
              unloading assistance, and secure storage solutions. All moves are fully insured with 
              coverage up to ₹5 lakhs, giving you complete peace of mind.
            </p>
          </div>

          {/* Coverage Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-8 border-t border-gray-100">
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-brand-orange mb-1 tracking-tight">50+</div>
              <div className="font-body text-sm text-brand-gray">Cities Covered</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-brand-orange mb-1 tracking-tight">28</div>
              <div className="font-body text-sm text-brand-gray">States Served</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-brand-orange mb-1 tracking-tight">500+</div>
              <div className="font-body text-sm text-brand-gray">Locations</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-brand-orange mb-1 tracking-tight">100%</div>
              <div className="font-body text-sm text-brand-gray">Coverage</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <p className="font-body text-lg text-brand-gray mb-5">
            Don't see your location? We're always expanding our services.
          </p>
          <button
            className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange/90 text-white font-semibold px-9 py-4 rounded-2xl shadow-lg shadow-brand-orange/20 hover:shadow-brand-orange/30 transition-all duration-300 hover:scale-[1.02] text-[15px]"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Contact Us for Your Area
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;
