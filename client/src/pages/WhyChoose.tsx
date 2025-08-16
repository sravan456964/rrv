import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Cloud, Settings, Clock, Building } from "lucide-react";

export default function WhyChoose() {
  const headerRef = useScrollAnimation('zoom-in');
  const comparisonRef = useScrollAnimation('slide-in-left');
  const benefitsRef = useScrollAnimation('bounce-in');

  return (
    <div className="pt-16">
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={headerRef} className="text-center mb-16 fade-in">
            <h1 className="text-4xl font-bold mb-6">Why Choose RRV Invisible Grills?</h1>
            <p className="text-xl text-gray-600">Experience the difference of premium quality and professional service</p>
          </div>

          {/* Comparison Table */}
          <div ref={comparisonRef} className="bg-white rounded-2xl shadow-xl overflow-hidden mb-16 fade-in">
            <div className="overflow-x-auto">
              <table className="w-full" data-testid="comparison-table">
                <thead className="bg-brand-orange text-white">
                  <tr>
                    <th className="py-6 px-6 text-left">Features</th>
                    <th className="py-6 px-6 text-center">RRV Invisible Grills</th>
                    <th className="py-6 px-6 text-center">Traditional Grills</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="py-6 px-6 font-semibold">Aesthetic Appeal</td>
                    <td className="py-6 px-6 text-center">
                      <span className="text-green-500 font-bold">✓ Invisible Design</span>
                    </td>
                    <td className="py-6 px-6 text-center">
                      <span className="text-red-500 font-bold">✗ Blocks View</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="py-6 px-6 font-semibold">Safety Standards</td>
                    <td className="py-6 px-6 text-center">
                      <span className="text-green-500 font-bold">✓ Premium Grade</span>
                    </td>
                    <td className="py-6 px-6 text-center">
                      <span className="text-yellow-500 font-bold">~ Standard</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-6 px-6 font-semibold">Durability</td>
                    <td className="py-6 px-6 text-center">
                      <span className="text-green-500 font-bold">✓ 15+ Years</span>
                    </td>
                    <td className="py-6 px-6 text-center">
                      <span className="text-yellow-500 font-bold">~ 5-8 Years</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="py-6 px-6 font-semibold">Maintenance</td>
                    <td className="py-6 px-6 text-center">
                      <span className="text-green-500 font-bold">✓ Minimal</span>
                    </td>
                    <td className="py-6 px-6 text-center">
                      <span className="text-red-500 font-bold">✗ High</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Benefits Section */}
          <div ref={benefitsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 fade-in">
            <div className="text-center p-6 hover-jump" data-testid="benefit-weatherproof">
              <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-4 float">
                <Cloud className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Weatherproof</h3>
              <p className="text-gray-600">All-weather resistance with specialized coating</p>
            </div>

            <div className="text-center p-6 hover-jump" data-testid="benefit-maintenance">
              <div className="w-16 h-16 bg-brand-dark rounded-full flex items-center justify-center mx-auto mb-4 float">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Easy Maintenance</h3>
              <p className="text-gray-600">Self-cleaning surface with minimal upkeep</p>
            </div>

            <div className="text-center p-6 hover-jump" data-testid="benefit-durability">
              <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-4 float">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">15-Year Durability</h3>
              <p className="text-gray-600">Long-lasting protection with comprehensive warranty</p>
            </div>

            <div className="text-center p-6 hover-jump" data-testid="benefit-installation">
              <div className="w-16 h-16 bg-brand-dark rounded-full flex items-center justify-center mx-auto mb-4 float">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Professional Installation</h3>
              <p className="text-gray-600">Expert fitting by certified technicians</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
