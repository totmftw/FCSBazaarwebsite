import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wheat, Droplets, Soup, Apple, Package, ArrowRight } from "lucide-react";

export default function ProductCategories() {
  const categories = [
    {
      icon: Wheat,
      title: "Grains & Cereals",
      description: "Rice, wheat, bajra, oats, pulses, and all varieties of grains",
      products: ["Basmati Rice", "Wheat Flour", "Pulses", "Millets"],
      bulkSizes: "25kg, 50kg bags",
      color: "from-amber-500/20 to-yellow-500/20"
    },
    {
      icon: Droplets,
      title: "Oils & Ghee",
      description: "Cooking oils, ghee, butter, and dairy products",
      products: ["Sunflower Oil", "Coconut Oil", "Pure Ghee", "Butter"],
      bulkSizes: "15L, 20L containers",
      color: "from-orange-500/20 to-red-500/20"
    },
    {
      icon: Soup,
      title: "Spices & Masalas",
      description: "Whole spices, ground masalas, and seasoning blends",
      products: ["Turmeric", "Red Chili", "Garam Masala", "Cumin"],
      bulkSizes: "5kg, 10kg packs",
      color: "from-red-500/20 to-pink-500/20"
    },
    {
      icon: Apple,
      title: "Fruits & Vegetables",
      description: "Fresh and dried fruits, vegetables, and nuts",
      products: ["Onions", "Potatoes", "Dry Fruits", "Dates"],
      bulkSizes: "10kg, 25kg bags",
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: Package,
      title: "FMCG Products",
      description: "Packaged foods, beverages, and branded items",
      products: ["Tea & Coffee", "Biscuits", "Noodles", "Sauces"],
      bulkSizes: "Cartons available",
      color: "from-blue-500/20 to-cyan-500/20"
    }
  ];

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4" data-testid="products-badge">
            Product Categories
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="products-title">
            Complete Range of Food Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="products-description">
            From essential grains to specialty items, we supply everything your institution needs 
            with competitive bulk pricing and reliable delivery.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card key={index} className="group hover-elevate cursor-pointer h-full" data-testid={`category-card-${index}`}>
                <CardContent className="p-8">
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-8 w-8 text-foreground" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3" data-testid={`category-title-${index}`}>
                    {category.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4" data-testid={`category-description-${index}`}>
                    {category.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-sm mb-2">Popular Items:</h4>
                    <div className="flex flex-wrap gap-2">
                      {category.products.map((product, productIndex) => (
                        <Badge key={productIndex} variant="secondary" className="text-xs" data-testid={`product-${index}-${productIndex}`}>
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-sm text-muted-foreground mb-4">
                    <strong>Bulk Sizes:</strong> {category.bulkSizes}
                  </div>
                  
                  <Button variant="ghost" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors" data-testid={`category-button-${index}`}>
                    View Products
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-card rounded-lg p-8 border">
            <h3 className="text-2xl font-bold mb-4" data-testid="products-cta-title">
              Need Custom Quantities or Special Products?
            </h3>
            <p className="text-muted-foreground mb-6" data-testid="products-cta-description">
              We work with you to source any specific products your institution requires.
              Get personalized quotes for bulk orders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" data-testid="button-products-quote">
                Request Custom Quote
              </Button>
              <Button variant="outline" size="lg" data-testid="button-products-catalog">
                Download Product Catalog
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}