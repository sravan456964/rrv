import { Link } from "wouter";
import { Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/attached_assets/rrv_1755316719513.jpg" 
                alt="RRV Logo" 
                className="w-10 h-10 object-contain"
              />
              <div className="text-2xl font-bold">
                RRV <span className="text-brand-orange">Invisible Grills</span>
              </div>
            </div>
            <p className="text-blue-100 mb-6">
              Premium invisible safety solutions that protect without compromising beauty.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors hover-jump"
                data-testid="link-social-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors hover-jump"
                data-testid="link-social-twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-blue-100">
              <li>
                <Link
                  href="/services"
                  className="hover:text-brand-orange transition-colors"
                  data-testid="link-footer-balcony-grills"
                >
                  Balcony Grills
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-brand-orange transition-colors"
                  data-testid="link-footer-window-grills"
                >
                  Window Grills
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-brand-orange transition-colors"
                  data-testid="link-footer-staircase-grills"
                >
                  Staircase Grills
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-brand-orange transition-colors"
                  data-testid="link-footer-safety-nets"
                >
                  Safety Nets
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-blue-100">
              <li>
                <Link
                  href="/about"
                  className="hover:text-brand-orange transition-colors"
                  data-testid="link-footer-about"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-brand-orange transition-colors"
                  data-testid="link-footer-gallery"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/testimonials"
                  className="hover:text-brand-orange transition-colors"
                  data-testid="link-footer-testimonials"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-brand-orange transition-colors"
                  data-testid="link-footer-contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-blue-100">
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>RRV Invisible Grills</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-4 h-4"></span>
                <span>Tirupathi, Andhra Pradesh 517501</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@rrvinvisiblegrills.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-700 pt-8 text-center text-blue-100">
          <p>&copy; 2024 RRV Invisible Grills. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}
