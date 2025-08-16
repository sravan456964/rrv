import { useState } from "react";
import { Search } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    category: "balcony",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
    alt: "Luxury apartment balcony with invisible grills",
    title: "Premium Apartment Balcony",
  },
  {
    id: 2,
    category: "window",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
    alt: "Modern residential windows with invisible protection",
    title: "Residential Window Safety",
  },
  {
    id: 3,
    category: "balcony",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
    alt: "High-rise balcony with city view and invisible grills",
    title: "City View Balcony Protection",
  },
  {
    id: 4,
    category: "window",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
    alt: "Villa windows with invisible grill installation",
    title: "Villa Window Installation",
  },
  {
    id: 5,
    category: "other",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
    alt: "Staircase safety net installation",
    title: "Staircase Safety System",
  },
  {
    id: 6,
    category: "balcony",
    image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
    alt: "Penthouse terrace with invisible grills",
    title: "Penthouse Terrace Safety",
  },
  {
    id: 7,
    category: "window",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
    alt: "Floor-to-ceiling windows with invisible protection",
    title: "Modern Window Protection",
  },
  {
    id: 8,
    category: "other",
    image: "https://images.unsplash.com/photo-1571079570759-8d8f1c4652c7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
    alt: "Swimming pool area safety installation",
    title: "Pool Area Safety Solution",
  },
  {
    id: 9,
    category: "balcony",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
    alt: "Modern apartment balcony with garden view",
    title: "Garden View Balcony",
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
    <div>
      {/* Filter Buttons */}
      <div className="flex justify-center mb-12 fade-in">
        <div className="bg-gray-100 rounded-full p-1 inline-flex">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                activeCategory === category.id
                  ? "bg-brand-blue text-white"
                  : "text-gray-600 hover:text-brand-blue"
              }`}
              data-testid={`button-gallery-filter-${category.id}`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="gallery-grid">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            className="relative overflow-hidden rounded-xl shadow-lg hover-zoom cursor-pointer fade-in group"
            onClick={() => setSelectedImage(item)}
            data-testid={`gallery-item-${item.id}`}
          >
            <img
              src={item.image}
              alt={item.alt}
              className="w-full h-64 object-cover"
              loading={index > 5 ? "lazy" : "eager"}
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
              <Search className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
              <h3 className="text-white font-semibold">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
          data-testid="gallery-lightbox"
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <img
              src={selectedImage.image}
              alt={selectedImage.alt}
              className="w-full h-full object-contain rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full"
              data-testid="button-close-lightbox"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white p-4 rounded-lg">
              <h3 className="text-xl font-semibold">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
