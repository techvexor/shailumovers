import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Home Shifting",
    description: "Complete household relocation with careful packing and safe transport of all belongings.",
    color: "bg-orange-50 text-brand-orange",
    link: "/home-shifting",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80",
  },
  {
    title: "Office Relocation",
    description: "Professional office moving services with minimal downtime for your business.",
    color: "bg-blue-50 text-brand-teal",
    link: "/office-relocation",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80",
  },
  {
    title: "Packing Services",
    description: "Expert packing with quality materials to ensure the safety of your items.",
    color: "bg-purple-50 text-purple-600",
    link: "/packing-services",
    image: "https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?w=400&q=80",
  },
  {
    title: "Local Transport",
    description: "Reliable local delivery and transport services for goods of all sizes.",
    color: "bg-green-50 text-green-600",
    link: "/local-transport",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=400&q=80",
  },
  {
    title: "Loading & Unloading",
    description: "Professional team for safe loading, transport, and unloading of your items.",
    color: "bg-pink-50 text-pink-600",
    link: "/loading-unloading",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&q=80",
  },
  {
    title: "Storage Solutions",
    description: "Secure temporary storage facilities for your belongings during transition.",
    color: "bg-indigo-50 text-indigo-600",
    link: "/storage-solutions",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=400&q=80",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-brand-orange/[0.08] rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-brand-orange">What We Offer</p>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] font-bold text-brand-navy mb-5 leading-[1.1] tracking-tight">
            Our Moving Services
          </h2>
          <p className="font-body text-base md:text-lg text-brand-gray leading-relaxed max-w-2xl mx-auto">
            From home shifting to office relocation, we provide comprehensive moving solutions 
            tailored to your specific needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {services.map((service, index) => (
            <Link key={index} to={service.link} className="block group">
              <Card className="relative overflow-hidden border border-gray-100 hover:border-brand-orange/30 shadow-sm hover:shadow-xl hover:shadow-brand-orange/[0.05] transition-all duration-500 hover:-translate-y-1.5 h-full rounded-2xl">
                {/* Service Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                  <div className={`absolute bottom-3 left-3 ${service.color} px-3 py-1.5 rounded-xl text-xs font-bold backdrop-blur-sm`}>
                    {service.title}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-display text-xl font-bold text-brand-navy mb-2.5 group-hover:text-brand-orange transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="font-body text-brand-gray mb-5 leading-relaxed text-[15px]">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center text-brand-orange font-semibold text-sm group-hover:gap-2.5 gap-1.5 transition-all duration-300">
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <p className="font-body text-lg text-brand-gray mb-5">
            Don't see what you're looking for? We offer customized solutions.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center font-body font-semibold text-brand-navy hover:text-brand-orange text-lg border-b-2 border-brand-navy hover:border-brand-orange transition-all duration-300 pb-1 gap-2"
          >
            Contact us for custom requirements
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
