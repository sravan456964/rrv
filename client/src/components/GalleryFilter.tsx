import { useState } from "react";
import { Search, X } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    category: "balcony",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop&crop=center",
    alt: "Luxury apartment balcony with invisible grills",
    title: "Premium Apartment Balcony",
  },
  {
    id: 2,
    category: "window",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop&crop=center",
    alt: "Modern residential windows with invisible protection",
    title: "Residential Window Safety",
  },
  {
    id: 3,
    category: "balcony",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop&crop=center",
    alt: "High-rise balcony with city view and invisible grills",
    title: "City View Balcony Protection",
  },
  {
    id: 4,
    category: "window",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop&crop=center",
    alt: "Villa windows with invisible grill installation",
    title: "Villa Window Installation",
  },
  {
    id: 5,
    category: "other",
    image: "https://images.unsplash.com/photo-1600607687020-4e2a09cf159d?w=600&h=400&fit=crop&crop=center",
    alt: "Staircase safety net installation",
    title: "Staircase Safety System",
  },
  {
    id: 6,
    category: "balcony",
    image: "https://images.unsplash.com/photo-1600607687220-4e2a09cf159d?w=600&h=400&fit=crop&crop=center",
    alt: "Penthouse terrace with invisible grills",
    title: "Penthouse Terrace Safety",
  },
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "balcony", label: "Balcony Grills" },
  { id: "window", label: "Window Grills" },
  { id: "other", label: "Safety Solutions" },
];

export function GalleryFilter() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = activeCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Filter Buttons */}
      <div className="flex justify-center mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-2 inline-flex border">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-brand-blue text-white shadow-lg transform scale-105"
                  : "text-gray-600 hover:text-brand-blue hover:bg-gray-50"
              }`}
              data-testid={`button-gallery-filter-${category.id}`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="gallery-grid">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-2xl shadow-xl bg-white transition-all duration-500 hover:shadow-2xl cursor-pointer hover-jump hover-glow"
            onClick={() => setSelectedImage(item)}
            data-testid={`gallery-item-${item.id}`}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 hover-flip"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/600x400/f3f4f6/9ca3af?text=Gallery+Image';
                }}
              />
            </div>
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <Search className="w-16 h-16 text-white/90 mx-auto mb-2" />
                <p className="text-white/90 font-medium text-center">View Details</p>
              </div>
            </div>
            
            {/* Title */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
                <p className="text-gray-600 text-sm mt-1 capitalize">{item.category} Installation</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
          data-testid="gallery-lightbox"
        >
          <div className="relative max-w-5xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={selectedImage.image}
              alt={selectedImage.alt}
              className="w-full h-full object-contain"
            />
            
            {/* Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
              data-testid="button-close-lightbox"
            >
              <X className="w-6 h-6" />
            </button>
            
            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
              <div className="text-white">
                <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
                <p className="text-white/80 capitalize">{selectedImage.category} • Premium Installation</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
