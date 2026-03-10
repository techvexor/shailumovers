import { Shield, Clock, Award, Users } from "lucide-react";

const features = [
  {
    number: "01",
    icon: Shield,
    title: "Fully Insured",
    description: "Complete insurance coverage for your belongings during transit, giving you peace of mind.",
    highlight: "₹5 Lakh coverage",
  },
  {
    number: "02",
    icon: Clock,
    title: "On-Time Delivery",
    description: "We value your time. Our team ensures punctual pickup and delivery as per schedule.",
    highlight: "99% on-time rate",
  },
  {
    number: "03",
    icon: Award,
    title: "Experienced Team",
    description: "Trained professionals with years of experience in handling all types of moves safely.",
    highlight: "10+ years expertise",
  },
  {
    number: "04",
    icon: Users,
    title: "Customer First",
    description: "24/7 customer support and personalized service to make your move stress-free.",
    highlight: "500+ happy customers",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50/80 to-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/[0.02] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-brand-orange/[0.08] rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-brand-orange">Our Advantages</p>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] font-bold text-brand-navy mb-5 leading-[1.1] tracking-tight">
            Why Choose Shailu Movers?
          </h2>
          <p className="font-body text-base md:text-lg text-brand-gray leading-relaxed max-w-2xl mx-auto">
            We're not just movers—we're your trusted partners in making every transition smooth and worry-free.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="relative group"
              >
                {/* Content */}
                <div className="relative bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl hover:shadow-brand-orange/[0.05] transition-all duration-500 hover:-translate-y-1.5 border border-gray-100 hover:border-brand-orange/20">
                  {/* Step Number */}
                  <span className="absolute top-5 right-5 font-display text-5xl font-bold text-gray-100 group-hover:text-brand-orange/10 transition-colors duration-300">{feature.number}</span>
                  
                  {/* Icon */}
                  <div className="bg-gradient-to-br from-brand-orange to-orange-500 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-orange/20 group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl font-bold text-brand-navy mb-3 tracking-tight">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="font-body text-brand-gray mb-5 leading-relaxed text-[15px]">
                    {feature.description}
                  </p>

                  {/* Highlight */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-brand-teal/[0.08] rounded-xl">
                    <div className="w-1.5 h-1.5 bg-brand-teal rounded-full animate-pulse"></div>
                    <span className="font-body font-semibold text-brand-teal text-sm">
                      {feature.highlight}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
