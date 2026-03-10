import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PageHeroProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  image: string;
  showCTA?: boolean;
  ctaText?: string;
  ctaAction?: () => void;
}

const PageHero = ({
  title,
  subtitle,
  breadcrumb,
  image,
  showCTA = true,
  ctaText = "Get Free Quote",
  ctaAction,
}: PageHeroProps) => {
  return (
    <section className="relative min-h-[45vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/70 to-brand-navy/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 py-20">
        <div className="max-w-3xl">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <a
              href="/"
              className="font-body text-sm text-white/60 hover:text-brand-orange transition-colors"
            >
              Home
            </a>
            <span className="text-white/30">/</span>
            <span className="font-body text-sm text-brand-orange">
              {breadcrumb}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05] tracking-tight mb-4">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="font-body text-[15px] md:text-lg text-white/60 max-w-2xl mb-8 leading-relaxed">
            {subtitle}
          </p>

          {/* CTA */}
          {showCTA && (
            <Button
              size="lg"
              className="bg-brand-orange hover:bg-brand-orange/90 text-white font-semibold h-13 px-8 text-[15px] shadow-2xl shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 hover:scale-[1.02] group rounded-2xl"
              onClick={
                ctaAction ||
                (() =>
                  document
                    .getElementById("quote-form")
                    ?.scrollIntoView({ behavior: "smooth" }))
              }
            >
              {ctaText}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageHero;
