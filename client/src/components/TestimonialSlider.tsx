import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    id: 1,
    name: "Venkata Ramana",
    location: "Tirupathi, Andhra Pradesh",
    rating: 5,
    text: "RRV Invisible Grills provided exceptional service for our 3-story house in Tirupathi. The invisible grills are perfect for our balcony overlooking the temple view. Our children are now safe, and we can enjoy the beautiful scenery without any obstruction. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    service: "Balcony Installation"
  },
  {
    id: 2,
    name: "Lakshmi Devi",
    location: "Chandragiri, Andhra Pradesh",
    rating: 5,
    text: "Outstanding quality and professional installation! We installed invisible grills for all our windows and balconies. The team from RRV was very knowledgeable and completed the work on time. The grills are truly invisible and blend perfectly with our home's architecture.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b977?w=150&h=150&fit=crop&crop=face",
    service: "Complete Home Solution"
  },
  {
    id: 3,
    name: "Srikanth Reddy",
    location: "Renigunta, Andhra Pradesh",
    rating: 5,
    text: "Best investment for child safety! We have a 2-year-old and were worried about balcony safety. RRV's invisible grills gave us complete peace of mind. The quality is excellent, and you can't even tell they're there. The view from our apartment remains crystal clear.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    service: "Child Safety Solution"
  },
  {
    id: 4,
    name: "Padmavathi Amma",
    location: "Tirupathi, Andhra Pradesh",
    rating: 5,
    text: "Excellent service from start to finish. The invisible grills for our staircase and balcony are of premium quality. Even after 2 years, they look brand new with minimal maintenance. The team was professional and the pricing was very reasonable for the quality provided.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    service: "Premium Package"
  },
];

export function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlay(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="relative" data-testid="testimonial-slider">
        {/* Main Testimonial Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-br from-brand-orange to-red-700 p-2">
            <div className="bg-white rounded-2xl p-8 md:p-12">
              {/* Quote Icon */}
              <div className="flex justify-center mb-8">
                <div className="bg-brand-gold/10 p-4 rounded-full">
                  <Quote className="w-8 h-8 text-brand-orange" />
                </div>
              </div>
              
              {/* Testimonial Text */}
              <blockquote className="text-xl md:text-2xl text-gray-700 mb-8 text-center leading-relaxed font-medium">
                "{currentTestimonial.text}"
              </blockquote>
              
              {/* Rating */}
              <div className="flex justify-center items-center space-x-1 mb-8">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>
              
              {/* Customer Info */}
              <div className="flex items-center justify-center space-x-6">
                <div className="flex-shrink-0">
                  <img
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-brand-gold/20 shadow-lg"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/150x150/f3f4f6/9ca3af?text=User';
                    }}
                  />
                </div>
                <div className="text-center">
                  <div className="font-bold text-xl text-brand-dark" data-testid={`text-testimonial-name-${currentIndex}`}>
                    {currentTestimonial.name}
                  </div>
                  <div className="text-gray-600 text-sm mb-1" data-testid={`text-testimonial-location-${currentIndex}`}>
                    {currentTestimonial.location}
                  </div>
                  <div className="text-brand-orange text-sm font-semibold">
                    {currentTestimonial.service}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <Button
          variant="outline"
          size="icon"
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/95 backdrop-blur-sm shadow-xl rounded-full hover:bg-white hover:shadow-2xl transition-all duration-300 border-2 border-white/50"
          onClick={goToPrevious}
          data-testid="button-testimonial-previous"
        >
          <ChevronLeft className="w-6 h-6 text-brand-orange" />
        </Button>
        
        <Button
          variant="outline"
          size="icon"
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/95 backdrop-blur-sm shadow-xl rounded-full hover:bg-white hover:shadow-2xl transition-all duration-300 border-2 border-white/50"
          onClick={goToNext}
          data-testid="button-testimonial-next"
        >
          <ChevronRight className="w-6 h-6 text-brand-orange" />
        </Button>
      </div>

      {/* Enhanced Pagination */}
      <div className="flex justify-center space-x-4 mt-12">
        {testimonials.map((testimonial, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`group relative transition-all duration-300 ${
              currentIndex === index ? "scale-110" : "hover:scale-105"
            }`}
            data-testid={`button-testimonial-dot-${index}`}
          >
            <div className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
              currentIndex === index 
                ? "bg-brand-orange border-brand-orange shadow-lg" 
                : "bg-white border-gray-300 hover:border-brand-orange group-hover:bg-brand-orange/10"
            }`} />
            
            {/* Tooltip */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
              {testimonial.name}
            </div>
          </button>
        ))}
      </div>
      
      {/* Progress Bar */}
      <div className="mt-8 bg-gray-200 rounded-full h-1 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-brand-orange to-brand-dark transition-all duration-1000 ease-linear"
          style={{ width: `${((currentIndex + 1) / testimonials.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
