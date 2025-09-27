import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Award, Handshake, Star } from "lucide-react";

export default function BrandPartnership() {
  const partnerships = [
    {
      brand: "Reliance Independence",
      status: "Authorized Master Distributor",
      description: "Complete range of packaged foods, beverages, and grocery items from India's largest retail brand.",
      products: ["Rice & Grains", "Cooking Oils", "Spices", "Tea & Coffee", "Packaged Foods"],
      highlight: "Master Distributor"
    },
    {
      brand: "ITC FMCG",
      status: "Authorized Distributor",
      description: "Premium food products from one of India's most trusted FMCG companies.",
      products: ["Aashirvaad Atta", "Sunfeast Biscuits", "B Natural Juices", "Yippee Noodles"],
      highlight: "Premium Quality"
    }
  ];

  const certifications = [
    {
      icon: Shield,
      title: "FSSAI Licensed",
      license: "12419002002545",
      description: "Valid till August 2030"
    },
    {
      icon: Award,
      title: "GST Registered",
      license: "33AAEFF5880H1ZE",
      description: "Government verified"
    },
    {
      icon: Handshake,
      title: "Udyam Registered",
      license: "UDYAM-TN-02-0024821",
      description: "MSME certified"
    }
  ];

  return (
    <section id="partners" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4" data-testid="partnership-badge">
            Authorized Partnerships
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="partnership-title">
            Trusted Brand Partners
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="partnership-description">
            We are authorized distributors for India's leading food brands, 
            ensuring authentic products and competitive pricing for your institution.
          </p>
        </div>

        {/* Brand Partnerships */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {partnerships.map((partnership, index) => (
            <Card key={index} className="relative overflow-hidden hover-elevate" data-testid={`partnership-card-${index}`}>
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <Badge variant="default" className="mb-3" data-testid={`partnership-highlight-${index}`}>
                      <Star className="h-3 w-3 mr-1" />
                      {partnership.highlight}
                    </Badge>
                    <h3 className="text-2xl font-bold mb-2" data-testid={`partnership-brand-${index}`}>
                      {partnership.brand}
                    </h3>
                    <p className="text-primary font-semibold" data-testid={`partnership-status-${index}`}>
                      {partnership.status}
                    </p>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6" data-testid={`partnership-description-${index}`}>
                  {partnership.description}
                </p>
                
                <div>
                  <h4 className="font-semibold mb-3">Available Products:</h4>
                  <div className="flex flex-wrap gap-2">
                    {partnership.products.map((product, productIndex) => (
                      <Badge key={productIndex} variant="secondary" data-testid={`partnership-product-${index}-${productIndex}`}>
                        {product}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-card rounded-lg p-8 border">
          <h3 className="text-2xl font-bold text-center mb-8" data-testid="certifications-title">
            Licensed & Certified
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => {
              const IconComponent = cert.icon;
              return (
                <div key={index} className="text-center" data-testid={`certification-${index}`}>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="font-bold mb-2" data-testid={`cert-title-${index}`}>
                    {cert.title}
                  </h4>
                  <p className="text-sm font-mono text-muted-foreground mb-1" data-testid={`cert-license-${index}`}>
                    {cert.license}
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid={`cert-description-${index}`}>
                    {cert.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}