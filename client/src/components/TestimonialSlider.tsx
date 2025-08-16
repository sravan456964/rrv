import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    id: 1,
    name: "Venkata Ramana",
    location: "Tirupathi, Andhra Pradesh",
    rating: 5,
    text: "RRV Invisible Grills provided exceptional service for our 3-story house in Tirupathi. The invisible grills are perfect for our balcony overlooking the temple view. Our children are now safe, and we can enjoy the beautiful scenery without any obstruction. Highly recommended!",
  },
  {
    id: 2,
    name: "Lakshmi Devi",
    location: "Chandragiri, Andhra Pradesh",
    rating: 5,
    text: "Outstanding quality and professional installation! We installed invisible grills for all our windows and balconies. The team from RRV was very knowledgeable and completed the work on time. The grills are truly invisible and blend perfectly with our home's architecture.",
  },
  {
    id: 3,
    name: "Srikanth Reddy",
    location: "Renigunta, Andhra Pradesh",
    rating: 5,
    text: "Best investment for child safety! We have a 2-year-old and were worried about balcony safety. RRV's invisible grills gave us complete peace of mind. The quality is excellent, and you can't even tell they're there. The view from our apartment remains crystal clear.",
  },
  {
    id: 4,
    name: "Padmavathi Amma",
    location: "Tirupathi, Andhra Pradesh",
    rating: 5,
    text: "Excellent service from start to finish. The invisible grills for our staircase and balcony are of premium quality. Even after 2 years, they look brand new with minimal maintenance. The team was professional and the pricing was very reasonable for the quality provided.",
  },
];

export function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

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
    <div className="max-w-4xl mx-auto">
      <div className="relative" data-testid="testimonial-slider">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center fade-in">
          <div className="text-6xl text-brand-gold mb-6">"</div>
          <p className="text-xl text-gray-700 mb-8 italic">
            {currentTestimonial.text}
          </p>
          
          <div className="flex justify-center items-center space-x-2 mb-4">
            {[...Array(currentTestimonial.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
            ))}
          </div>
          
          <div className="font-semibold text-brand-blue" data-testid={`text-testimonial-name-${currentIndex}`}>
            {currentTestimonial.name}
          </div>
          <div className="text-gray-500 text-sm" data-testid={`text-testimonial-location-${currentIndex}`}>
            {currentTestimonial.location}
          </div>
        </div>

        {/* Navigation Arrows */}
        <Button
          variant="outline"
          size="icon"
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full hover:bg-gray-50"
          onClick={goToPrevious}
          data-testid="button-testimonial-previous"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </Button>
        
        <Button
          variant="outline"
          size="icon"
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full hover:bg-gray-50"
          onClick={goToNext}
          data-testid="button-testimonial-next"
        >
          <ChevronRight className="w-6 h-6 text-gray-600" />
        </Button>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center space-x-2 mt-8">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
              currentIndex === index ? "bg-brand-blue" : "bg-gray-300 hover:bg-gray-400"
            }`}
            data-testid={`button-testimonial-dot-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
