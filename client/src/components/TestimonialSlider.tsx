import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai, Maharashtra",
    rating: 5,
    text: "RRV Invisible Grills transformed our balcony completely. We can now enjoy the beautiful city view without compromising on our children's safety. The installation was professional, and the quality is outstanding. Highly recommend!",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    location: "Pune, Maharashtra",
    rating: 5,
    text: "Excellent service and premium quality grills. The invisible design is perfect for our modern home. The team was punctual and completed the installation within the promised timeframe. Very satisfied with the results!",
  },
  {
    id: 3,
    name: "Anita Reddy",
    location: "Bangalore, Karnataka",
    rating: 5,
    text: "I was initially skeptical about invisible grills, but RRV convinced me with their quality and service. The grills are completely invisible from the outside and provide complete peace of mind. Worth every penny!",
  },
];

export function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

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
