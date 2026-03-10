import Header from "./layout/Header";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import WhyChooseUs from "./sections/WhyChooseUs";
import ProcessTimeline from "./sections/ProcessTimeline";
import About from "./sections/About";

import ServiceAreas from "./sections/ServiceAreas";
import FAQ from "./sections/FAQ";
import QuoteForm from "./sections/QuoteForm";
import Testimonials from "./sections/Testimonials";
import Footer from "./layout/Footer";
import WhatsAppButton from "./common/WhatsAppButton";

function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <WhyChooseUs />
      <ProcessTimeline />
      <About />
      <div className="bg-brand-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-[#0f1d32] to-brand-navy"></div>
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-orange/[0.03] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="relative">
          <Testimonials />
        </div>
      </div>
      <ServiceAreas />
      <FAQ />
      <QuoteForm />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default Home
