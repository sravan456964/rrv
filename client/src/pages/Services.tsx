import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";

const services = [
  {
    id: "balcony",
    title: "Balcony Invisible Grills",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
    features: ["Complete balcony protection", "Weather resistant coating", "Custom fitting available"],
  },
  {
    id: "window",
    title: "Window Invisible Grills",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
    features: ["Unobstructed natural light", "Enhanced security features", "Multiple design options"],
  },
  {
    id: "staircase",
    title: "Staircase Grills",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
    features: ["Fall prevention system", "Architectural integration", "Child safety compliant"],
  },
  {
    id: "safety-nets",
    title: "Safety Nets",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
    features: ["Bird & debris protection", "Transparent mesh design", "Easy maintenance system"],
  },
];

export default function Services() {
  const headerRef = useScrollAnimation();
  const servicesRef = useScrollAnimation();

  return (
    <div className="pt-16">
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={headerRef} className="text-center mb-16 fade-in">
            <h1 className="text-4xl font-bold mb-6">Our Premium Services</h1>
            <p className="text-xl text-gray-600">Comprehensive invisible grill solutions for every space</p>
          </div>

          <div ref={servicesRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 fade-in">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover-zoom group"
                data-testid={`service-card-${service.id}`}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform"
                  loading={index > 1 ? "lazy" : "eager"}
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <ul className="text-gray-600 space-y-2 mb-4">
                    {service.features.map((feature) => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                  <Button
                    className="w-full bg-brand-gold hover:bg-yellow-500 text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all"
                    data-testid={`button-enquire-${service.id}`}
                  >
                    Enquire Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
