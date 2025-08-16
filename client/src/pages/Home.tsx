import { Link } from "wouter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { CheckCircle, Shield, Eye, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const heroRef = useScrollAnimation('zoom-in');
  const highlightsRef = useScrollAnimation('slide-in-left');
  const aboutRef = useScrollAnimation('slide-in-right');

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 hero-gradient"></div>

        <div ref={heroRef} className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Safety You See,<br />
            <span className="text-brand-orange">Beauty You Feel</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light">
            Premium invisible grills that protect without compromising your view
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold hover-jump transition-all shadow-lg"
                data-testid="button-get-quote"
              >
                Get a Free Quote
              </Button>
            </Link>
            <Link href="/gallery">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-white hover:bg-white hover:text-brand-orange text-white px-8 py-4 text-lg font-semibold hover-glow"
                data-testid="button-view-work"
              >
                View Our Work
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* Quick Highlights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={highlightsRef} className="grid md:grid-cols-3 gap-8 text-center fade-in">
            <div className="p-8 rounded-xl hover:shadow-xl transition-shadow hover-jump" data-testid="highlight-rust-free">
              <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-6 float">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">100% Rust-Free Steel</h3>
              <p className="text-gray-600">Marine grade stainless steel ensures lifetime durability</p>
            </div>

            <div className="p-8 rounded-xl hover:shadow-xl transition-shadow hover-jump" data-testid="highlight-child-safe">
              <div className="w-16 h-16 bg-brand-dark rounded-full flex items-center justify-center mx-auto mb-6 float">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Child & Pet Safe</h3>
              <p className="text-gray-600">Comprehensive protection for your loved ones</p>
            </div>

            <div className="p-8 rounded-xl hover:shadow-xl transition-shadow hover-jump" data-testid="highlight-unobstructed-view">
              <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-6 float">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Unobstructed View</h3>
              <p className="text-gray-600">Crystal clear visibility without compromising safety</p>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Slider */}
      <BeforeAfterSlider />

      {/* Mini About Teaser */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div ref={aboutRef} className="fade-in">
              <h2 className="text-4xl font-bold mb-6">Crafting Safety with Elegance</h2>
              <p className="text-lg text-gray-600 mb-6">
                With over a decade of excellence, RRV Invisible Grills has been the trusted choice for premium safety solutions.
                We combine cutting-edge technology with aesthetic design to create invisible barriers that protect without compromising beauty.
              </p>
              <Link href="/about">
                <Button
                  variant="link"
                  className="text-brand-orange font-semibold hover:text-brand-dark p-0 h-auto hover-glow"
                  data-testid="link-learn-more-about"
                >
                  Learn More About Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="fade-in">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Modern home with invisible grills installation"
                className="rounded-2xl shadow-lg hover-tilt"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
