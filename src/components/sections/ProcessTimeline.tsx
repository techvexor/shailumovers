import { ClipboardCheck, Calendar, Package, Truck, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Request Quote",
    description: "Share your moving details and get a free, no-obligation quote instantly.",
  },
  {
    icon: Calendar,
    title: "Schedule Move",
    description: "Choose your preferred date and time. We'll arrange everything accordingly.",
  },
  {
    icon: Package,
    title: "Pack & Load",
    description: "Our team arrives with quality packing materials and loads everything safely.",
  },
  {
    icon: Truck,
    title: "Safe Delivery",
    description: "Your belongings are transported securely with real-time tracking available.",
  },
  {
    icon: CheckCircle,
    title: "Unpack & Settle",
    description: "We help you unload and unpack, ensuring everything is in perfect condition.",
  },
];

const ProcessTimeline = () => {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-brand-orange/[0.08] rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-brand-orange">Simple Steps</p>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] font-bold text-brand-navy mb-5 leading-[1.1] tracking-tight">
            How It Works
          </h2>
          <p className="font-body text-base md:text-lg text-brand-gray leading-relaxed max-w-2xl mx-auto">
            Our streamlined process ensures a hassle-free moving experience from start to finish.
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          {/* Connection Line */}
          <div className="absolute top-12 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-brand-orange/20 via-brand-orange/40 to-brand-orange/20 z-0"></div>

          <div className="relative z-10 grid grid-cols-5 gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex flex-col items-center text-center group">
                  {/* Icon Circle */}
                  <div className="relative mb-6">
                    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-brand-orange to-orange-500 flex items-center justify-center shadow-xl shadow-brand-orange/20 group-hover:shadow-brand-orange/30 group-hover:scale-105 transition-all duration-300 border-4 border-white">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    {/* Step Number */}
                    <div className="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-brand-navy text-white font-display font-bold flex items-center justify-center text-sm shadow-lg">
                      {index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-lg font-bold text-brand-navy mb-2.5 group-hover:text-brand-orange transition-colors duration-300 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="font-body text-brand-gray leading-relaxed text-[15px]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="flex gap-5">
                {/* Left Side - Icon */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-orange to-orange-500 flex items-center justify-center shadow-lg shadow-brand-orange/20">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-brand-navy text-white font-display font-bold flex items-center justify-center text-xs">
                      {index + 1}
                    </div>
                  </div>
                  {/* Connecting Line */}
                  {index < steps.length - 1 && (
                    <div className="w-[2px] h-10 bg-gradient-to-b from-brand-orange/30 to-transparent mx-auto mt-3"></div>
                  )}
                </div>

                {/* Right Side - Content */}
                <div className="flex-1 pb-6">
                  <h3 className="font-display text-lg font-bold text-brand-navy mb-1.5 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="font-body text-brand-gray leading-relaxed text-[15px]">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Box */}
        <div className="mt-16 bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-sm">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-brand-navy mb-4 tracking-tight">
              Ready to Get Started?
            </h3>
            <p className="font-body text-lg text-brand-gray mb-7">
              Get your personalized moving quote in less than 60 seconds. No hidden charges, no obligations.
            </p>
            <button
              className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange/90 text-white font-semibold px-10 py-4 rounded-2xl shadow-lg shadow-brand-orange/20 hover:shadow-brand-orange/30 transition-all duration-300 hover:scale-[1.02] text-[15px]"
              onClick={() => document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get Free Quote Now
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
