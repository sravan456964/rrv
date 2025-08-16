import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function About() {
  const headerRef = useScrollAnimation();
  const storyRef = useScrollAnimation();
  const statsRef = useScrollAnimation();

  return (
    <div className="pt-16">
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={headerRef} className="text-center mb-16 fade-in">
            <h1 className="text-4xl font-bold mb-6">About RRV Invisible Grills</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pioneering invisible safety solutions with uncompromising quality and innovative design
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
            <div ref={storyRef} className="fade-in">
              <h2 className="text-2xl font-semibold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-6">
                Founded with a vision to revolutionize home safety, RRV Invisible Grills emerged from the need to combine
                uncompromising protection with aesthetic appeal. Our journey began when we realized that traditional grills,
                while functional, often detracted from the beauty of modern architecture.
              </p>
              <p className="text-gray-600 mb-6">
                Today, we stand as the premier choice for discerning homeowners who refuse to compromise between safety and style.
                Every installation reflects our commitment to excellence, precision, and customer satisfaction.
              </p>
            </div>

            <div className="fade-in">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600"
                alt="Expert invisible grill installation team"
                className="rounded-2xl shadow-lg"
                loading="lazy"
              />
            </div>
          </div>

          {/* Trust Badges */}
          <div ref={statsRef} className="grid md:grid-cols-4 gap-8 text-center fade-in">
            <div className="p-6" data-testid="stat-experience">
              <div className="text-3xl font-bold text-brand-blue mb-2">10+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="p-6" data-testid="stat-warranty">
              <div className="text-3xl font-bold text-brand-blue mb-2">15</div>
              <div className="text-gray-600">Year Warranty</div>
            </div>
            <div className="p-6" data-testid="stat-customers">
              <div className="text-3xl font-bold text-brand-blue mb-2">500+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div className="p-6" data-testid="stat-satisfaction">
              <div className="text-3xl font-bold text-brand-blue mb-2">100%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
