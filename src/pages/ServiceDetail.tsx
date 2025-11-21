import { useParams, Link, useNavigate } from "react-router-dom";
import { services, categories } from "@/data/mockData";
import MainLayout from "@/components/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowLeft, Clock, MapPin, Star, Shield, Award, Users, TrendingUp } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { useState, useEffect } from "react";

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = services.find((s) => s.id === id);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const category = categories.find(c => c.id === service?.category);

  // Handle scroll for sticky CTA
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!service) {
    return (
      <MainLayout layoutType="public">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Link to="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </MainLayout>
    );
  }

  const handleRequestService = () => {
    if (!user) {
      toast.error("Please login to request service");
      navigate('/login');
      return;
    }
    addToCart(service);
    toast.success("Service added to cart", {
      description: service.name,
    });
  };

  // Mock data for required documents and included services
  const requiredDocuments = [
    "Passport copy (all partners and shareholders)",
    "Emirates ID copy (if applicable, for UAE residents)",
    "Visa copy (if applicable)",
    "No Objection Certificate (NOC) from current sponsor (if employed in UAE)",
    "Business plan summary (brief outline of activities)",
    "Proof of address (utility bill or tenancy contract)",
    "Bank reference letter (for main shareholder)",
  ];

  const includedServices = [
    "Business license application & registration",
    "Trade name reservation",
    "Memorandum of Association drafting",
    "Initial government approvals",
    "Dedicated account manager support",
    "One-year virtual office address (optional add-on)",
  ];

  return (
    <MainLayout layoutType="public">
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-6 md:py-12">
          {/* Back Button */}
          <div className="mb-6">
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
          </div>

          {/* Hero Section */}
          <div className="bg-gradient-to-br from-blue-50 via-white to-gray-50 rounded-2xl p-6 md:p-12 mb-12 shadow-sm border border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left Side - Text Content */}
              <div className="space-y-6 order-2 lg:order-1">
                {/* Category Badge */}
                {category && (
                  <Badge variant="secondary" className="mb-2">
                    {category.name}
                  </Badge>
                )}
                
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  {service.name}
                </h1>
                
                {/* Service Meta Info */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-gray-900">{service.rating}</span>
                    <span>({service.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{service.area}</span>
                  </div>
                </div>
                
                <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Trust Indicators */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span>Verified Provider</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="h-4 w-4 text-blue-600" />
                    <span>Quality Assured</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4 text-purple-600" />
                    <span>500+ Customers</span>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <Button 
                    onClick={handleRequestService}
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-base md:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    Request Service
                  </Button>
                  <Button 
                    variant="outline"
                    size="lg"
                    onClick={() => {
                      if (!user) {
                        toast.error("Please login to add items to cart");
                        navigate('/login');
                        return;
                      }
                      addToCart(service);
                      toast.success("Added to cart", {
                        description: service.name,
                      });
                    }}
                    className="px-8 py-6 text-base md:text-lg font-semibold border-2"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
              
              {/* Right Side - Image */}
              <div className="flex justify-center lg:justify-end order-1 lg:order-2">
                <div className="w-full max-w-md">
                  <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border border-gray-200 overflow-hidden group">
                    <div className="aspect-square rounded-lg overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Service Overview Section */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Service Overview</h2>
            <div className="space-y-5 text-gray-700 leading-relaxed text-base md:text-lg">
              <p>
                Our Premium Company Setup package is designed for entrepreneurs and businesses looking for a seamless entry into Dubai's dynamic free zone economy. We handle all aspects of company registration, ensuring compliance with local regulations and providing expert guidance every step of the way.
              </p>
              <p>
                From initial consultation to final license issuance, our team of specialists manages documentation, liaises with government authorities, and provides post-setup support. This allows you to focus on your core business activities while we take care of the administrative complexities.
              </p>
              <p>
                The package includes assistance with selecting the most suitable free zone, trade name registration, memorandum of association drafting, and initial approvals from regulatory bodies. We pride ourselves on transparency, efficiency, and a client-centric approach.
              </p>
            </div>
          </div>

          {/* Required Documents & Pricing Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left Column - Required Documents */}
            <Card className="border-gray-200 shadow-sm">
              <CardContent className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Required Documents</h2>
                <div className="space-y-4">
                  {requiredDocuments.map((doc, index) => (
                    <div key={index} className="flex items-start gap-3 group">
                      <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="text-gray-700 leading-relaxed">{doc}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Right Column - Pricing */}
            <Card className="bg-blue-50 border-blue-100 shadow-sm">
              <CardContent className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Pricing</h2>
                <div className="mb-8">
                  <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                    AED {service.price.toLocaleString()}
                  </div>
                  <p className="text-gray-600 text-sm md:text-base">Starting from</p>
                </div>
                <div className="space-y-4 mb-8">
                  {includedServices.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 group">
                      <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-6 border-t border-blue-200">
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                    Price is an estimate starting from AED {service.price.toLocaleString()} and may vary based on chosen free zone, specific business activities, and additional services. All government fees and third-party charges are subject to change.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sticky CTA Button for Mobile */}
          <div 
            className={`fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg p-4 z-50 transition-transform duration-300 lg:hidden ${
              isScrolled ? 'translate-y-0' : 'translate-y-full'
            }`}
          >
            <div className="container mx-auto flex items-center justify-between gap-4">
              <div>
                <div className="text-xl font-bold text-gray-900">
                  AED {service.price.toLocaleString()}
                </div>
                <div className="text-xs text-gray-600">Starting from</div>
              </div>
              <Button 
                onClick={handleRequestService}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-6 font-semibold flex-1 max-w-xs"
              >
                Request Service
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ServiceDetail;
