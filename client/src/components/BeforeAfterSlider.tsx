import { useState } from "react";

export function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section className="py-20 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="fade-in">
          <h2 className="text-4xl font-bold mb-4">See the Difference</h2>
          <p className="text-xl text-gray-600 mb-12">Transform your space with invisible protection</p>
        </div>

        <div className="relative max-w-4xl mx-auto fade-in">
          <div className="relative overflow-hidden rounded-2xl shadow-2xl" data-testid="before-after-slider">
            {/* Container */}
            <div className="relative w-full h-96">
              {/* Before Image */}
              <img
                src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&h=700"
                alt="Balcony without invisible grills - safety concern"
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* After Image */}
              <img
                src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&h=700"
                alt="Balcony with invisible grills - safe and beautiful"
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                }}
              />

              {/* Before/After Labels */}
              <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-semibold">
                Before
              </div>
              <div
                className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full font-semibold transition-opacity"
                style={{
                  opacity: sliderPosition > 80 ? 1 : 0,
                }}
              >
                After
              </div>

              {/* Slider Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <div className="w-2 h-2 bg-brand-blue rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Slider Input */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              data-testid="slider-before-after"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
