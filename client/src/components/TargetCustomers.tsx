import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  GraduationCap, 
  Heart, 
  ChefHat, 
  Hotel, 
  Utensils,
  Coffee,
  Users
} from "lucide-react";

export default function TargetCustomers() {
  const customerTypes = [
    {
      icon: Hotel,
      title: "Star Hotels",
      description: "Premium hotels and resorts requiring high-quality ingredients",
      needs: ["Bulk quantities", "Consistent quality", "Timely delivery"],
      color: "from-purple-500/20 to-indigo-500/20"
    },
    {
      icon: GraduationCap,
      title: "Educational Institutions",
      description: "Schools, colleges, and universities with large-scale food requirements",
      needs: ["Cost-effective", "Nutritious options", "Large volumes"],
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: Heart,
      title: "Healthcare Facilities",
      description: "Hospitals and healthcare centers with dietary requirements",
      needs: ["Quality assured", "Special diets", "Hygienic handling"],
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: ChefHat,
      title: "Cloud Kitchens",
      description: "Modern food delivery kitchens requiring diverse ingredients",
      needs: ["Quick supply", "Variety", "Competitive rates"],
      color: "from-orange-500/20 to-red-500/20"
    },
    {
      icon: Utensils,
      title: "Restaurants",
      description: "Fine dining and casual restaurants across Chennai",
      needs: ["Fresh products", "Flexible orders", "Premium quality"],
      color: "from-amber-500/20 to-yellow-500/20"
    },
    {
      icon: Coffee,
      title: "Corporate Canteens",
      description: "Office cafeterias and corporate dining facilities",
      needs: ["Regular supply", "Bulk pricing", "Reliable service"],
      color: "from-teal-500/20 to-blue-500/20"
    }
  ];

  const testimonials = [
    {
      quote: "FCS Bazaar has been our reliable partner for 3+ years. Their competitive pricing and quality products help us maintain our food costs effectively.",
      author: "Procurement Manager",
      company: "Major Hospital Chain",
      savings: "18% cost reduction"
    },
    {
      quote: "Excellent service and authentic Reliance products. They understand our bulk requirements and always deliver on time.",
      author: "Food & Beverage Manager",
      company: "5-Star Hotel",
      savings: "Consistent quality"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4" data-testid="customers-badge">
            Our Clients
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="customers-title">
            Serving Chennai's Leading Institutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="customers-description">
            From star hotels to educational institutions, we understand the unique requirements 
            of each sector and deliver tailored solutions.
          </p>
        </div>

        {/* Customer Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {customerTypes.map((customer, index) => {
            const IconComponent = customer.icon;
            return (
              <Card key={index} className="group hover-elevate cursor-pointer h-full" data-testid={`customer-card-${index}`}>
                <CardContent className="p-6">
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${customer.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-7 w-7 text-foreground" />
                  </div>
                  
                  <h3 className="text-lg font-bold mb-3" data-testid={`customer-title-${index}`}>
                    {customer.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4" data-testid={`customer-description-${index}`}>
                    {customer.description}
                  </p>
                  
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Key Requirements:</h4>
                    <div className="space-y-1">
                      {customer.needs.map((need, needIndex) => (
                        <div key={needIndex} className="text-xs text-muted-foreground flex items-center" data-testid={`customer-need-${index}-${needIndex}`}>
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                          {need}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8" data-testid="testimonials-title">
            What Our Clients Say
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="relative" data-testid={`testimonial-${index}`}>
                <CardContent className="p-8">
                  <div className="mb-6">
                    <p className="text-lg italic mb-4" data-testid={`testimonial-quote-${index}`}>
                      "{testimonial.quote}"
                    </p>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="font-semibold" data-testid={`testimonial-author-${index}`}>
                          {testimonial.author}
                        </p>
                        <p className="text-sm text-muted-foreground" data-testid={`testimonial-company-${index}`}>
                          {testimonial.company}
                        </p>
                      </div>
                      <Badge variant="default" data-testid={`testimonial-savings-${index}`}>
                        {testimonial.savings}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-card rounded-lg p-8 border">
          <Users className="h-12 w-12 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4" data-testid="customers-cta-title">
            Join 500+ Satisfied Institutional Clients
          </h3>
          <p className="text-muted-foreground mb-6" data-testid="customers-cta-description">
            Ready to optimize your food procurement costs? Get a personalized quote today.
          </p>
          <Button size="lg" data-testid="button-customers-contact">
            Contact Our Procurement Team
          </Button>
        </div>
      </div>
    </section>
  );
}