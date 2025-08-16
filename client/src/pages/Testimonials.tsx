import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { TestimonialSlider } from "@/components/TestimonialSlider";

export default function Testimonials() {
  const headerRef = useScrollAnimation('zoom-in');

  return (
    <div className="pt-16">
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={headerRef} className="text-center mb-16 fade-in">
            <h1 className="text-4xl font-bold mb-6">What Our Customers Say</h1>
            <p className="text-xl text-gray-600">Real experiences from satisfied homeowners</p>
          </div>

          <TestimonialSlider />
        </div>
      </section>
    </div>
  );
}
