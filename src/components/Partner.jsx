import { CheckCircle } from "lucide-react";
import React from "react";
import partner from "../partner.json";

const Partner = () => {
  return (
    <>
      <section
        id="about"
        className="py-20 bg-gray-900 relative overflow-hidden"
      >
        <div className="absolute -top-20 right-0 w-70 h-70 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 left-0 w-70 h-70 bg-green-600/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Why Partner With FinExpert?
              </h2>
              <p className="text-gray-300 mb-8">
                We believe in proactive accounting. Instead of just reporting
                what happened, we help you plan for what's next. Our team of
                CPAs and financial advisors are dedicated to your success.
              </p>
              <ul className="space-y-4">
                {partner.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {partner.stats.map((stat) => (
                <div
                  key={stat.id}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
                >
                  <p className={`text-3xl font-bold ${stat.color} mb-1`}>
                    {stat.value}
                  </p>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Partner;
