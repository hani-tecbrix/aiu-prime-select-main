import { Smartphone, Monitor, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const AppCTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-foreground to-foreground/90 text-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-4">
                <span className="font-inter text-xs uppercase tracking-wider px-3 py-1 bg-accent text-accent-foreground">
                  Access Anywhere
                </span>
              </div>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
                Your Personal Service Portal
              </h2>
              <p className="font-inter text-lg text-background/80 mb-8">
                Sign in to access your personalized dashboard, track orders, manage bookings, and connect with top-rated service providers across the UAE.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Instant Booking</h4>
                    <p className="text-sm text-background/70">Book services in seconds with our streamlined process</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Monitor className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Order Tracking</h4>
                    <p className="text-sm text-background/70">Real-time updates on all your service requests</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Smartphone className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Mobile Ready</h4>
                    <p className="text-sm text-background/70">Access from any device, anywhere in the UAE</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  Sign In to Portal
                </Button>
                <Button size="lg" variant="outline" className="border-background text-background hover:bg-background/10">
                  Create Account
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-background/10 backdrop-blur-sm border border-background/20 p-8 rounded-lg">
                <h3 className="font-playfair text-2xl font-bold mb-6">For Service Providers</h3>
                <p className="font-inter text-background/80 mb-6">
                  Are you a company or vendor? Join Anything in Dubai (AID) to reach thousands of potential clients across the UAE.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <span className="text-sm">Expand your customer base</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <span className="text-sm">Manage bookings efficiently</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <span className="text-sm">Secure payment processing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <span className="text-sm">Build your reputation</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full border-background text-background hover:bg-background/10">
                  Register as Provider
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppCTA;
