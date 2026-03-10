import PageLayout from "@/components/layout/PageLayout";
import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFoundPage = () => {
  return (
    <PageLayout>
      <section className="py-24 lg:py-32 bg-gradient-to-br from-brand-cream via-white to-brand-cream min-h-[60vh] flex items-center">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="font-display text-[120px] md:text-[160px] font-bold text-brand-orange/20 leading-none mb-4">
              404
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-brand-navy mb-4">
              Page Not Found
            </h1>
            <p className="font-body text-lg text-gray-600 mb-8">
              Sorry, the page you're looking for doesn't exist or has been moved.
              Let us help you find what you need.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/">
                <Button
                  size="lg"
                  className="bg-brand-orange hover:bg-brand-orange/90 text-white font-semibold h-14 px-8 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 rounded-full"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Go to Homepage
                </Button>
              </Link>
              <Link to="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white font-semibold h-14 px-8 transition-all duration-200 rounded-full"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  View Services
                </Button>
              </Link>
            </div>

            {/* Quick Links */}
            <div className="mt-12 bg-white rounded-2xl p-6 shadow-md border border-gray-100">
              <h3 className="font-display text-lg font-bold text-brand-navy mb-4">
                Popular Pages
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { name: "Home Shifting", href: "/home-shifting" },
                  { name: "Office Relocation", href: "/office-relocation" },
                  { name: "Packing Services", href: "/packing-services" },
                  { name: "Get Quote", href: "/get-quote" },
                  { name: "Contact Us", href: "/contact" },
                  { name: "Service Areas", href: "/service-areas" },
                ].map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="font-body text-sm text-brand-charcoal hover:text-brand-orange transition-colors py-2 px-3 rounded-lg hover:bg-brand-cream"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default NotFoundPage;
