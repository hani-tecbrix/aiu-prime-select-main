import { Shield, Award, Users, Headphones } from "lucide-react";

const TrustSection = () => {
  const features = [
    {
      icon: Shield,
      title: "100% Verified Providers",
      description: "All service providers are thoroughly vetted and licensed"
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description: "Premium standards backed by our satisfaction guarantee"
    },
    {
      icon: Users,
      title: "50,000+ Happy Clients",
      description: "Trusted by businesses and individuals across the UAE"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Expert assistance whenever you need it, in multiple languages"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            Why Choose Anything in Dubai (AID)?
          </h2>
          <p className="font-inter text-muted-foreground text-lg max-w-2xl mx-auto">
            Your trusted partner for premium services across the United Arab Emirates
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-card border hover:shadow-lg transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="font-playfair text-xl font-bold mb-2">
                {feature.title}
              </h3>
              <p className="font-inter text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrustSection;
