import React from "react";

const Hero = () => {
  return (
    <>
      <section
        id="home"
        className="min-h-screen bg-cover bg-center flex items-center pt-32"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30, 58, 138, 0.9), rgba(30, 58, 138, 0.85)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-700/30 border border-blue-400/30 px-4 py-1.5 rounded-full text-sm font-medium mb-6 text-white">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
              </span>
              Trusted by 500+ Businesses
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
              Precision Accounting for
              <br />
              <span className="text-blue-300">Growing Businesses</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-blue-100">
              We handle the numbers so you can handle the business. Expert tax
              strategy, bookkeeping, and CFO services tailored to your goals.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Schedule Consultation
              </a>
              <a
                href="#services"
                className="bg-transparent text-white border-2 border-blue-400 px-7 py-3 rounded-lg hover:bg-blue-600 transition font-medium"
              >
                View Services
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
