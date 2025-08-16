import { useState } from "react";
import { Search } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    category: "balcony",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
    alt: "Luxury penthouse balcony with invisible grills",
    title: "Penthouse Balcony Installation",
  },
  {
    id: 2,
    category: "window",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
    alt: "Modern apartment windows with invisible grills",
    title: "Apartment Window Protection",
  },
  {
    id: 3,
    category: "balcony",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
    alt: "High-rise balcony with transparent grills",
    title: "High-Rise Balcony Safety",
  },
  {
    id: 4,
    category: "window",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
    alt: "Contemporary home windows with invisible grills",
    title: "Contemporary Window Design",
  },
  {
    id: 5,
    category: "other",
    image: "https://images.unsplash.com/photo-1600607687020-4e2a09cf159d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
    alt: "Staircase safety installation",
    title: "Staircase Safety System",
  },
  {
    id: 6,
    category: "balcony",
    image: "https://images.unsplash.com/photo-1600607687220-4e2a09cf159d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
    alt: "Villa balcony with invisible protection",
    title: "Villa Balcony Protection",
  },
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "balcony", label: "Balcony" },
  { id: "window", label: "Windows" },
  { id: "other", label: "Others" },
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
