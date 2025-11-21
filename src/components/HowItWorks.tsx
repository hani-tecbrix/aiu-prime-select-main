import { Search, ShoppingCart, CheckCircle, Star } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: "Browse Services",
      description: "Explore our wide range of services across categories or search for what you need",
      step: "01"
    },
    {
      icon: ShoppingCart,
      title: "Select & Book",
      description: "Choose your service provider, compare options, and book instantly with secure payment",
      step: "02"
    },
    {
      icon: CheckCircle,
      title: "Get It Done",
      description: "Our verified providers deliver quality service with real-time tracking and updates",
      step: "03"
    },
    {
      icon: Star,
      title: "Rate & Review",
      description: "Share your experience to help others and build our trusted community",
      step: "04"
    }
  ];

  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            How It Works
          </h2>
          <p className="font-inter text-muted-foreground text-lg max-w-2xl mx-auto">
            Get any service done in just four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection lines for desktop */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-border mx-32" />
          
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative text-center group"
            >
              {/* Step number badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-accent text-accent-foreground font-bold text-lg flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
                {step.step}
              </div>
              
              <div className="p-8 pt-12 bg-card border rounded-xl hover:shadow-lg transition-all duration-300 h-full">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="font-playfair text-xl font-bold mb-3">
                  {step.title}
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="font-inter text-muted-foreground mb-4">
            Ready to get started?
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-accent-foreground font-inter font-semibold rounded-lg hover:bg-accent/90 transition-colors"
          >
            Browse Services Now
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
