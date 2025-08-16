import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export function CallbackPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    // Show popup after 30 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone) {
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
      description: "We'll call you back within 24 hours!",
    });

    setIsVisible(false);
    setFormData({ name: "", phone: "", service: "" });
  };

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-testid="popup-callback">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 transform transition-all">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-brand-dark">Request a Call Back</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsVisible(false)}
            data-testid="button-close-callback-popup"
          >
            <X className="w-6 h-6 text-gray-400 hover:text-gray-600" />
          </Button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleInputChange("name")}
              className="w-full"
              required
              data-testid="input-callback-name"
            />
          </div>
          
          <div>
            <Input
              type="tel"
              placeholder="Your Phone Number"
              value={formData.phone}
              onChange={handleInputChange("phone")}
              className="w-full"
              required
              data-testid="input-callback-phone"
            />
          </div>
          
          <div>
            <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
              <SelectTrigger data-testid="select-callback-service">
                <SelectValue placeholder="Select Service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="balcony">Balcony Grills</SelectItem>
                <SelectItem value="window">Window Grills</SelectItem>
                <SelectItem value="staircase">Staircase Grills</SelectItem>
                <SelectItem value="safety-nets">Safety Nets</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button
            type="submit"
            className="w-full bg-brand-orange hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-all hover-jump"
            data-testid="button-submit-callback"
          >
            Request Call Back
          </Button>
        </form>
      </div>
    </div>
  );
}
