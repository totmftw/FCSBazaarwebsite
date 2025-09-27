import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, TrendingDown, Users, Award } from "lucide-react";

export default function HeroSection() {
  const benefits = [
    "Competitive Bulk Pricing",
    "Authorized Brand Partners",
    "Reliable Supply Chain",
    "Quality Assured Products"
  ];

  const stats = [
    { icon: Users, value: "500+", label: "Institutional Clients" },
    { icon: TrendingDown, value: "15%", label: "Cost Savings" },
    { icon: Award, value: "10+", label: "Years Experience" }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-primary/90 to-chart-2 text-primary-foreground overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-white/10 bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <Badge variant="outline" className="mb-6 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground" data-testid="hero-badge">
            <Award className="h-4 w-4 mr-2" />
            Chennai's Trusted Institutional Food Supplier
          </Badge>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" data-testid="hero-headline">
            Supply Excellence for
            <span className="block text-chart-2">Your Institution</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed" data-testid="hero-description">
            Authorized distributor of <strong>Reliance Independence</strong> & <strong>ITC FMCG</strong> products. 
            Bulk supplier of rice, wheat, grains, oils, and spices to hotels, hospitals, schools & restaurants across Chennai.
          </p>

          {/* Benefits List */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center justify-center text-sm font-medium" data-testid={`benefit-${index}`}>
                <CheckCircle className="h-5 w-5 mr-2 text-chart-2" />
                {benefit}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20 backdrop-blur"
              data-testid="button-hero-quote"
            >
              Get Bulk Quote
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20 backdrop-blur"
              data-testid="button-hero-products"
            >
              View Products
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center" data-testid={`stat-${index}`}>
                  <div className="flex justify-center mb-2">
                    <IconComponent className="h-8 w-8 text-chart-2" />
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-primary-foreground/80 text-sm">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground/60 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
}