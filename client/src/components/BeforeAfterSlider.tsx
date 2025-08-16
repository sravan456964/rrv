import { useState, useRef } from "react";

export function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateSliderPosition = (clientX: number) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    updateSliderPosition(e.clientX);

    const handleMouseMove = (e: MouseEvent) => {
      updateSliderPosition(e.clientX);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(true);
    updateSliderPosition(e.touches[0].clientX);

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        e.preventDefault();
        updateSliderPosition(e.touches[0].clientX);
      }
    };

    const handleTouchEnd = () => {
      setIsDragging(false);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };

    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);
  };

  return (
    <section className="py-16 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="fade-in">
          <h2 className="text-4xl font-bold mb-4">See the Difference</h2>
          <p className="text-xl text-gray-600 mb-12">Transform your space with invisible protection</p>
        </div>

        <div className="relative max-w-4xl mx-auto fade-in">
          <div 
            ref={containerRef}
            className="relative overflow-hidden rounded-2xl shadow-2xl cursor-pointer select-none" 
            data-testid="before-after-slider"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            {/* Container */}
            <div className="relative w-full h-96">
              {/* Before Image */}
              <img
                src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=700"
                alt="Balcony without invisible grills - safety concern"
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* After Image */}
              <img
                src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=700"
                alt="Balcony with invisible grills - safe and beautiful"
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                }}
              />

              {/* Before/After Labels */}
              <div className="absolute top-4 left-4 bg-brand-dark text-white px-4 py-2 rounded-full font-semibold shadow-lg">
                Before
              </div>
              <div
                className="absolute top-4 right-4 bg-brand-orange text-white px-4 py-2 rounded-full font-semibold transition-opacity shadow-lg"
                style={{
                  opacity: sliderPosition > 20 ? 1 : 0,
                }}
              >
                After
              </div>

              {/* Slider Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-xl flex items-center justify-center border-2 border-brand-orange transition-all">
                  <div className="w-3 h-3 bg-brand-orange rounded-full"></div>
                  <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-1 h-1 bg-white rounded-full"></div>
                  <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-1 h-1 bg-white rounded-full"></div>
                </div>
              </div>

              {/* Visual Instructions */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-2 rounded-full text-sm">
                Click and drag to compare
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}