import { FileText, TrendingUp, ShieldCheck, ArrowRight } from "lucide-react";
import React from "react";
import expertise from "../expertise.json";

const Expertise = () => {
  const getIcon = (iconName) => {
    const icons = {
      FileText: FileText,
      TrendingUp: TrendingUp,
      ShieldCheck: ShieldCheck,
    };
    const IconComponent = icons[iconName];
    return IconComponent ? (
      <IconComponent className="w-6 h-6 text-blue-600" />
    ) : null;
  };

  return (
    <>
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-medium uppercase mb-2">
              Our Expertise
            </p>
            <h2 className="text-3xl font-bold text-gray-900">
              Comprehensive Financial Solutions
            </h2>
            <p className="mt-4 text-gray-600">
              From daily bookkeeping to complex tax litigation, we provide a
              full spectrum of accounting services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {expertise.map((item) => (
              <div
                key={item.id}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition"
              >
                <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                  {getIcon(item.icon)}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <a
                  href={item.link}
                  className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-1"
                >
                  Learn more <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Expertise;
