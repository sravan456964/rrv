import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const headerRef = useScrollAnimation('zoom-in');
  const formRef = useScrollAnimation('slide-in-left');
  const infoRef = useScrollAnimation('slide-in-right');
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.email) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // Here you would normally submit the form data to your backend
    toast({
      title: "Success",
      description: "Thank you for your message! We'll get back to you soon.",
    });

    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <div className="pt-16">
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={headerRef} className="text-center mb-16 fade-in">
            <h1 className="text-4xl font-bold mb-6">Get In Touch</h1>
            <p className="text-xl text-gray-600">Ready to transform your space with invisible grills? Contact us today!</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div ref={formRef} className="bg-light-gray rounded-2xl p-8 fade-in">
              <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange("name")}
                    required
                    data-testid="input-contact-name"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                  <Input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleInputChange("phone")}
                    required
                    data-testid="input-contact-phone"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleInputChange("email")}
                    required
                    data-testid="input-contact-email"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Message</label>
                  <Textarea
                    rows={4}
                    placeholder="Tell us about your project requirements"
                    value={formData.message}
                    onChange={handleInputChange("message")}
                    className="resize-none"
                    data-testid="textarea-contact-message"
                  />
                </div>
                
                <Button
                  type="submit"
                  className="w-full bg-brand-orange hover:bg-orange-600 text-white py-4 text-lg font-semibold hover-jump transition-all shadow-lg"
                  data-testid="button-send-message"
                >
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info & Map */}
            <div ref={infoRef} className="space-y-8 fade-in">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4" data-testid="contact-address">
                    <div className="w-12 h-12 bg-brand-orange rounded-lg flex items-center justify-center flex-shrink-0 hover-jump">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">Address</div>
                      <div className="text-gray-600">RRV Invisible Grills, Tirupathi, Andhra Pradesh, India - 517501</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4" data-testid="contact-phone">
                    <div className="w-12 h-12 bg-brand-dark rounded-lg flex items-center justify-center flex-shrink-0 hover-jump">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">Phone</div>
                      <div className="text-gray-600">+91 98765 43210</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4" data-testid="contact-email">
                    <div className="w-12 h-12 bg-brand-orange rounded-lg flex items-center justify-center flex-shrink-0 hover-jump">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">Email</div>
                      <div className="text-gray-600">info@rrvinvisiblegrills.com</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="rounded-2xl overflow-hidden shadow-lg" data-testid="contact-map">
                <iframe
                  src="https://maps.google.com/maps?q=Tirupathi,Andhra+Pradesh,India&output=embed"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="RRV Invisible Grills Location - Tirupathi, Andhra Pradesh"
                  className="w-full h-64"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
