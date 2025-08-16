import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { GalleryFilter } from "@/components/GalleryFilter";

export default function Gallery() {
  const headerRef = useScrollAnimation('zoom-in');

  return (
    <div className="pt-16">
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={headerRef} className="text-center mb-16 fade-in">
            <h1 className="text-4xl font-bold mb-6">Our Project Gallery</h1>
            <p className="text-xl text-gray-600">See our invisible grills in action across different settings</p>
          </div>

          <GalleryFilter />
        </div>
      </section>
    </div>
  );
}
