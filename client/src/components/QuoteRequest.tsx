import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Calculator, 
  Clock, 
  CheckCircle, 
  Phone, 
  Mail, 
  MapPin
} from "lucide-react";
import { useState } from "react";

export default function QuoteRequest() {
  const [formData, setFormData] = useState({
    organizationType: '',
    contactName: '',
    email: '',
    phone: '',
    organizationName: '',
    requirements: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Quote request submitted:', formData);
    // Here you would typically send the data to your backend
    alert('Quote request submitted successfully! We will contact you within 24 hours.');
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const benefits = [
    { icon: Calculator, text: "Competitive bulk pricing" },
    { icon: Clock, text: "Quick 24-hour response" },
    { icon: CheckCircle, text: "Quality guaranteed" }
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 90875 57774",
      description: "Mon-Sat, 9AM-7PM"
    },
    {
      icon: Mail,
      title: "Email Us",
      value: "fcsbazaarchennai@gmail.com",
      description: "Quick response guaranteed"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      value: "Kalki Nagar, Arumbakkam, Chennai",
      description: "Main warehouse location"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4" data-testid="quote-badge">
            Get Quote
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="quote-title">
            Request Bulk Pricing
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="quote-description">
            Get competitive quotes for your institutional food requirements. 
            We offer the best pricing in Chennai with quality guaranteed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Quote Form */}
          <Card data-testid="quote-form-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2" data-testid="quote-form-title">
                <Calculator className="h-5 w-5" />
                Request Custom Quote
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Organization Type *</label>
                    <Select onValueChange={(value) => handleInputChange('organizationType', value)}>
                      <SelectTrigger data-testid="select-organization-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hotel">Hotel/Resort</SelectItem>
                        <SelectItem value="hospital">Hospital/Healthcare</SelectItem>
                        <SelectItem value="school">School/College</SelectItem>
                        <SelectItem value="restaurant">Restaurant</SelectItem>
                        <SelectItem value="cloud-kitchen">Cloud Kitchen</SelectItem>
                        <SelectItem value="corporate">Corporate Canteen</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Contact Name *</label>
                    <Input
                      placeholder="Your full name"
                      value={formData.contactName}
                      onChange={(e) => handleInputChange('contactName', e.target.value)}
                      data-testid="input-contact-name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email Address *</label>
                    <Input
                      type="email"
                      placeholder="your.email@company.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      data-testid="input-email"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone Number *</label>
                    <Input
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      data-testid="input-phone"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Organization Name *</label>
                  <Input
                    placeholder="Your institution/company name"
                    value={formData.organizationName}
                    onChange={(e) => handleInputChange('organizationName', e.target.value)}
                    data-testid="input-organization-name"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Requirements *</label>
                  <Textarea
                    placeholder="Please describe your food requirements, quantities needed, delivery location, etc."
                    rows={4}
                    value={formData.requirements}
                    onChange={(e) => handleInputChange('requirements', e.target.value)}
                    data-testid="textarea-requirements"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full" data-testid="button-submit-quote">
                  Request Quote
                </Button>
              </form>

              {/* Benefits */}
              <div className="mt-8 pt-6 border-t">
                <h4 className="font-semibold mb-4">Why Choose Us:</h4>
                <div className="space-y-3">
                  {benefits.map((benefit, index) => {
                    const IconComponent = benefit.icon;
                    return (
                      <div key={index} className="flex items-center gap-3" data-testid={`benefit-${index}`}>
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <IconComponent className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-sm">{benefit.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card data-testid="contact-info-card">
              <CardHeader>
                <CardTitle data-testid="contact-info-title">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((contact, index) => {
                  const IconComponent = contact.icon;
                  return (
                    <div key={index} className="flex items-start gap-4" data-testid={`contact-info-${index}`}>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1" data-testid={`contact-title-${index}`}>
                          {contact.title}
                        </h4>
                        <p className="font-medium mb-1" data-testid={`contact-value-${index}`}>
                          {contact.value}
                        </p>
                        <p className="text-sm text-muted-foreground" data-testid={`contact-description-${index}`}>
                          {contact.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card data-testid="quick-actions-card">
              <CardHeader>
                <CardTitle data-testid="quick-actions-title">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" size="lg" className="w-full justify-start" data-testid="button-call-now">
                  <Phone className="h-5 w-5 mr-3" />
                  Call Now for Immediate Quote
                </Button>
                <Button variant="outline" size="lg" className="w-full justify-start" data-testid="button-whatsapp">
                  <Mail className="h-5 w-5 mr-3" />
                  WhatsApp for Quick Response
                </Button>
                <Button variant="outline" size="lg" className="w-full justify-start" data-testid="button-visit">
                  <MapPin className="h-5 w-5 mr-3" />
                  Schedule Warehouse Visit
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}