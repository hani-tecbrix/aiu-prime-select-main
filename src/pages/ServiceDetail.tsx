import { useParams, Link, useNavigate } from "react-router-dom";
import { services, categories, areaPromotions } from "@/data/mockData";
import MainLayout from "@/components/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, MapPin, Clock, ArrowLeft, CheckCircle, Shield, Award, Users, Phone, Mail, MessageSquare, Heart, Share2, Bookmark, ThumbsUp, AlertCircle, Calendar, CreditCard } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { useState } from "react";

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = services.find((s) => s.id === id);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  if (!service) {
    return (
      <MainLayout layoutType="public">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="font-playfair text-4xl font-bold mb-4">Service Not Found</h1>
          <Link to="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </MainLayout>
    );
  }

  const handleAddToCart = () => {
    if (!user) {
      toast.error("Please login to add items to cart");
      navigate('/login');
      return;
    }
    addToCart(service);
    toast.success("Added to cart", {
      description: service.name,
    });
  };

  const handleContactProvider = () => {
    if (!user) {
      toast.error("Please login to contact provider");
      navigate('/login');
      return;
    }
    toast.success("Contact request sent", {
      description: "Provider will respond within 24 hours",
    });
  };

  const handleBookmark = () => {
    if (!user) {
      toast.error("Please login to bookmark services");
      navigate('/login');
      return;
    }
    setIsBookmarked(!isBookmarked);
    toast.success(isBookmarked ? "Removed from bookmarks" : "Added to bookmarks");
  };

  const handleShare = () => {
    navigator.share?.({
      title: service.name,
      text: service.shortDescription,
      url: window.location.href,
    }).catch(() => {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard");
    });
  };

  const relatedServices = services.filter(s => s.category === service.category && s.id !== service.id).slice(0, 3);
  const category = categories.find(c => c.id === service.category);
  const promotion = areaPromotions.find(p => p.area.toLowerCase().includes(service.area.toLowerCase()));

  return (
    <MainLayout layoutType="public">
      <div className="font-inter">
        <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb and Actions */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 text-sm font-medium hover:text-accent">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Services</span>
          </Link>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={handleBookmark}>
              <Bookmark className={`h-4 w-4 mr-2 ${isBookmarked ? 'fill-current' : ''}`} />
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Promotion Banner */}
        {promotion && (
          <Card className="mb-8 border-accent bg-accent/5">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-accent">{promotion.discount} OFF</h3>
                  <p className="text-sm text-muted-foreground">{promotion.description}</p>
                </div>
                <Badge variant="secondary">{promotion.code}</Badge>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="aspect-[16/9] bg-secondary mb-6 overflow-hidden rounded-lg">
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Service Details Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="faq">FAQ</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div>
                  <h2 className="font-playfair text-2xl font-semibold mb-4">Service Overview</h2>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <h3 className="font-semibold">Verified Provider</h3>
                      <p className="text-sm text-muted-foreground">Licensed & insured</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Shield className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <h3 className="font-semibold">Secure Payment</h3>
                      <p className="text-sm text-muted-foreground">100% protected</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Award className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                      <h3 className="font-semibold">Quality Assured</h3>
                      <p className="text-sm text-muted-foreground">Satisfaction guaranteed</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="details" className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-4">Service Specifications</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Category</span>
                      <span className="font-medium">{category?.name}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium">{service.duration}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Location</span>
                      <span className="font-medium">{service.area}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Provider</span>
                      <span className="font-medium">{service.provider}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">What's Included</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">Professional consultation</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">All necessary documentation</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">Government fee processing</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">24/7 support</span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Customer Reviews</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < Math.floor(service.rating) ? 'fill-accent text-accent' : 'text-muted'}`} />
                        ))}
                      </div>
                      <span className="font-medium">{service.rating}</span>
                      <span className="text-muted-foreground">({service.reviews} reviews)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <Card key={i}>
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <Avatar>
                            <AvatarFallback>U{i+1}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium">User {i+1}</span>
                              <div className="flex">
                                {[...Array(5)].map((_, j) => (
                                  <Star key={j} className="h-3 w-3 fill-accent text-accent" />
                                ))}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Excellent service! Professional team and quick turnaround. Highly recommended.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="faq" className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-4">Frequently Asked Questions</h3>
                  <div className="space-y-4">
                    <Card>
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">How long does the process take?</h4>
                        <p className="text-sm text-muted-foreground">Typically {service.duration} from start to completion.</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">What documents do I need?</h4>
                        <p className="text-sm text-muted-foreground">Passport copy, visa page, and residence visa. Our team will guide you through all requirements.</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Is the service refundable?</h4>
                        <p className="text-sm text-muted-foreground">Full refund available if cancelled within 24 hours. Partial refund for cancellations up to 48 hours before service date.</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Service Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">{service.name}</CardTitle>
                <CardDescription>{service.provider}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 fill-accent text-accent" />
                    <span className="font-semibold">{service.rating}</span>
                    <span className="text-muted-foreground">({service.reviews})</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{service.area}</span>
                  </div>
                </div>

                <Separator />

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Total Price</span>
                    <span className="font-playfair text-2xl font-bold text-green-600">AED {service.price.toLocaleString()}</span>
                  </div>
                  {promotion && (
                    <div className="text-sm text-accent">
                      {promotion.discount} with code: {promotion.code}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Button onClick={handleAddToCart} size="lg" className="w-full">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" onClick={handleContactProvider} className="w-full">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contact Provider
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Provider Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Service Provider</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>{service.provider.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium">{service.provider}</h4>
                    <p className="text-sm text-muted-foreground">Verified Provider</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>500+ Happy Customers</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Award className="h-4 w-4 text-muted-foreground" />
                    <span>5-Star Rated</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Phone className="h-4 w-4 mr-1" />
                    Call
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Mail className="h-4 w-4 mr-1" />
                    Email
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Related Services</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {relatedServices.map((relatedService) => (
                    <Link key={relatedService.id} to={`/service/${relatedService.id}`}>
                      <div className="flex items-center space-x-3 p-2 rounded hover:bg-muted transition-colors">
                        <div className="w-12 h-12 bg-secondary rounded overflow-hidden">
                          <img
                            src={relatedService.image}
                            alt={relatedService.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{relatedService.name}</h4>
                          <p className="text-sm text-muted-foreground">AED {relatedService.price.toLocaleString()}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
      </div>
    </MainLayout>
  );
};

export default ServiceDetail;
