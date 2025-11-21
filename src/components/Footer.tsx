import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const servicesColumn1 = [
    "LLC Formation",
    "Mainland Company Setup",
    "Freezone Company",
    "Tourist Visa",
    "Business Visa",
  ];

  const servicesColumn2 = [
    "5-Star Hotels",
    "Business Hotels",
    "Corporate Banking",
    "Personal Banking",
    "Payroll Services",
  ];

  const servicesColumn3 = [
    "Trade Documentation",
    "Customs Clearance",
    "Security Services",
    "Financial Advisory",
    "Tax Consultation",
  ];

  const servicesColumn4 = [
    "Villa Maintenance",
    "Office Maintenance",
    "Event Management",
    "Real Estate Buy",
    "Property Rental",
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h3 className="font-playfair text-3xl font-bold mb-4">Anything in Dubai (AID)</h3>
            <p className="font-inter text-sm text-background/80 mb-6 leading-relaxed">
              Anything in Dubai (AID) - All Services of UAE on one platform. Your trusted partner for premium services across the United Arab Emirates, serving both businesses and individuals. 
              Excellence delivered, every time.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4 text-accent" />
                <span className="text-background/80">+971 4 XXX XXXX</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 text-accent" />
                <span className="text-background/80">info@aid.com</span>
              </div>
              <div className="flex items-start space-x-3 text-sm">
                <MapPin className="h-4 w-4 text-accent mt-1" />
                <span className="text-background/80">Dubai Marina, Dubai, UAE</span>
              </div>
            </div>

            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-inter font-semibold mb-4 text-sm uppercase tracking-wider">Company Services</h4>
            <ul className="space-y-2.5 font-inter text-sm">
              {servicesColumn1.map((service, idx) => (
                <li key={idx}>
                  <a href="#" className="text-background/70 hover:text-accent transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-inter font-semibold mb-4 text-sm uppercase tracking-wider">Premium Services</h4>
            <ul className="space-y-2.5 font-inter text-sm">
              {servicesColumn2.map((service, idx) => (
                <li key={idx}>
                  <a href="#" className="text-background/70 hover:text-accent transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-inter font-semibold mb-4 text-sm uppercase tracking-wider">Business Solutions</h4>
            <ul className="space-y-2.5 font-inter text-sm">
              {servicesColumn3.map((service, idx) => (
                <li key={idx}>
                  <a href="#" className="text-background/70 hover:text-accent transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-inter font-semibold mb-4 text-sm uppercase tracking-wider">Support Services</h4>
            <ul className="space-y-2.5 font-inter text-sm">
              {servicesColumn4.map((service, idx) => (
                <li key={idx}>
                  <a href="#" className="text-background/70 hover:text-accent transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-inter text-sm text-background/70">
              &copy; 2025 Anything in Dubai (AID). All rights reserved.
            </p>
            <div className="flex space-x-6 font-inter text-sm">
              <a href="#" className="text-background/70 hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-background/70 hover:text-accent transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-background/70 hover:text-accent transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
