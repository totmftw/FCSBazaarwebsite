import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Shield,
  Award,
  Handshake
} from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "Products", href: "#products" },
    { name: "Brand Partners", href: "#partners" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" }
  ];

  const productCategories = [
    "Rice & Grains",
    "Cooking Oils",
    "Spices & Masalas",
    "Fruits & Vegetables",
    "FMCG Products"
  ];

  const certifications = [
    { icon: Shield, text: "FSSAI Licensed" },
    { icon: Award, text: "GST Registered" },
    { icon: Handshake, text: "Udyam Certified" }
  ];

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-bold text-primary mb-4" data-testid="footer-logo">
                FCS BAZAAR
              </h3>
              <p className="text-muted-foreground mb-6" data-testid="footer-description">
                Chennai's trusted institutional food supplier. Authorized distributor for Reliance Independence & ITC FMCG products with competitive bulk pricing.
              </p>
              
              {/* Certifications */}
              <div className="space-y-2">
                {certifications.map((cert, index) => {
                  const IconComponent = cert.icon;
                  return (
                    <div key={index} className="flex items-center gap-2" data-testid={`footer-cert-${index}`}>
                      <IconComponent className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{cert.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4" data-testid="footer-quicklinks-title">
                Quick Links
              </h4>
              <nav className="space-y-3">
                {quickLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`footer-link-${link.name.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            {/* Product Categories */}
            <div>
              <h4 className="font-bold mb-4" data-testid="footer-products-title">
                Product Categories
              </h4>
              <div className="space-y-2">
                {productCategories.map((category, index) => (
                  <div key={index} className="text-muted-foreground text-sm" data-testid={`footer-category-${index}`}>
                    {category}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold mb-4" data-testid="footer-contact-title">
                Contact Information
              </h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3" data-testid="footer-address">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Main Office</p>
                    <p className="text-sm text-muted-foreground">
                      No.28, 2nd Street, Kalki Nagar,<br />
                      Arumbakkam, Chennai - 600106
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3" data-testid="footer-phone">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Phone</p>
                    <p className="text-sm text-muted-foreground">+91 90875 57774</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3" data-testid="footer-email">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">fcsbazaarchennai@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3" data-testid="footer-hours">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Business Hours</p>
                    <p className="text-sm text-muted-foreground">Mon-Sat: 9:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-8 border-t border-b">
          <div className="text-center">
            <h4 className="text-xl font-bold mb-4" data-testid="footer-cta-title">
              Ready to Optimize Your Food Procurement?
            </h4>
            <p className="text-muted-foreground mb-6" data-testid="footer-cta-description">
              Get competitive quotes and reliable supply for your institution
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" data-testid="footer-button-quote">
                Get Bulk Quote
              </Button>
              <Button variant="outline" size="lg" data-testid="footer-button-call">
                <Phone className="h-5 w-5 mr-2" />
                Call Now
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground" data-testid="footer-copyright">
              © 2024 FCS Bazaar. All rights reserved. | GST: 33AAEFF5880H1ZE | FSSAI: 12419002002545
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-xs" data-testid="footer-badge-reliable">
                Reliable Partner Since 2015
              </Badge>
              <Badge variant="outline" className="text-xs" data-testid="footer-badge-clients">
                500+ Satisfied Clients
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}