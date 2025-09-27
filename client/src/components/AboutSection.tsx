import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  Calendar, 
  Users, 
  Trophy,
  Truck,
  Shield
} from "lucide-react";

export default function AboutSection() {
  const achievements = [
    {
      icon: Calendar,
      title: "10+ Years",
      description: "Serving Chennai's institutions since 2015"
    },
    {
      icon: Users,
      title: "500+ Clients",
      description: "Trusted by leading hotels, hospitals & schools"
    },
    {
      icon: Building2,
      title: "2 Locations",
      description: "Strategic warehouses across Chennai"
    },
    {
      icon: Truck,
      title: "Daily Delivery",
      description: "Reliable supply chain operations"
    }
  ];

  const values = [
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "FSSAI licensed with stringent quality controls and authentic brand partnerships"
    },
    {
      icon: Trophy,
      title: "Competitive Pricing",
      description: "Best bulk rates in Chennai with transparent pricing and no hidden charges"
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Dedicated support team understanding unique institutional requirements"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4" data-testid="about-badge">
            About FCS Bazaar
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="about-title">
            Chennai's Trusted Food Supply Partner
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="about-description">
            Since 2015, FCS Bazaar has been the preferred choice for institutional food procurement, 
            serving over 500 clients with authentic products and competitive pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Company Story */}
          <div>
            <h3 className="text-2xl font-bold mb-6" data-testid="about-story-title">
              Our Story
            </h3>
            <div className="space-y-4 text-muted-foreground">
              <p data-testid="about-story-p1">
                Founded in 2015, FCS Bazaar began with a simple mission: to provide Chennai's 
                institutions with reliable, quality food supplies at competitive prices. What started 
                as a local distributor has grown into a trusted partner for hospitals, hotels, 
                schools, and restaurants across the city.
              </p>
              <p data-testid="about-story-p2">
                Our partnership with leading brands like <strong>Reliance Independence</strong> and 
                <strong> ITC FMCG</strong> ensures our clients receive authentic, quality products. 
                With proper FSSAI licensing and government certifications, we maintain the highest 
                standards in food safety and business operations.
              </p>
              <p data-testid="about-story-p3">
                Today, we serve over 500 institutional clients with a comprehensive range of food 
                products, from basic grains to specialty items, all delivered with the reliability 
                and service quality that has made us Chennai's preferred food supplier.
              </p>
            </div>
          </div>

          {/* Achievements Grid */}
          <div>
            <h3 className="text-2xl font-bold mb-6" data-testid="about-achievements-title">
              Our Achievements
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <Card key={index} className="text-center" data-testid={`achievement-${index}`}>
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-bold mb-2" data-testid={`achievement-title-${index}`}>
                        {achievement.title}
                      </h4>
                      <p className="text-sm text-muted-foreground" data-testid={`achievement-description-${index}`}>
                        {achievement.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8" data-testid="about-values-title">
            Why Institutions Choose Us
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="hover-elevate" data-testid={`value-${index}`}>
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="text-xl font-bold mb-4" data-testid={`value-title-${index}`}>
                      {value.title}
                    </h4>
                    <p className="text-muted-foreground" data-testid={`value-description-${index}`}>
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}