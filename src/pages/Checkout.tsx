import MainLayout from "@/components/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/context/CartContext";
import { CreditCard, Banknote, Wallet } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Checkout = () => {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<"visa" | "paypal" | "crypto">("visa");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Order placed successfully!", {
      description: "You will receive a confirmation email shortly.",
    });
    clearCart();
    navigate("/");
  };

  if (cart.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <MainLayout layoutType="public">
      <div className="font-inter">
        <div className="container mx-auto px-4 py-8">
        <h1 className="font-playfair text-4xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card border p-6">
              <h2 className="font-playfair text-2xl font-semibold mb-6">Contact Information</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+971 50 123 4567" />
                </div>
              </form>
            </div>

            <div className="bg-card border p-6">
              <h2 className="font-playfair text-2xl font-semibold mb-6">Service Location</h2>
              <form className="space-y-4">
                <div>
                  <Label htmlFor="area">Area</Label>
                  <Input id="area" placeholder="Dubai Marina" />
                </div>
                <div>
                  <Label htmlFor="address">Street Address</Label>
                  <Input id="address" placeholder="Building name, apartment number" />
                </div>
                <div>
                  <Label htmlFor="notes">Special Instructions</Label>
                  <Input id="notes" placeholder="Any specific requirements..." />
                </div>
              </form>
            </div>

            <div className="bg-card border p-6">
              <h2 className="font-playfair text-2xl font-semibold mb-6">Payment Method</h2>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("visa")}
                  className={`p-4 border-2 flex flex-col items-center space-y-2 transition-colors ${
                    paymentMethod === "visa" ? "border-foreground bg-secondary" : "border-border"
                  }`}
                >
                  <CreditCard className="h-8 w-8" />
                  <span className="text-sm font-semibold">Visa/Card</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setPaymentMethod("paypal")}
                  className={`p-4 border-2 flex flex-col items-center space-y-2 transition-colors ${
                    paymentMethod === "paypal" ? "border-foreground bg-secondary" : "border-border"
                  }`}
                >
                  <Banknote className="h-8 w-8" />
                  <span className="text-sm font-semibold">PayPal</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setPaymentMethod("crypto")}
                  className={`p-4 border-2 flex flex-col items-center space-y-2 transition-colors ${
                    paymentMethod === "crypto" ? "border-foreground bg-secondary" : "border-border"
                  }`}
                >
                  <Wallet className="h-8 w-8" />
                  <span className="text-sm font-semibold">Crypto</span>
                </button>
              </div>

              {paymentMethod === "visa" && (
                <form className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input id="expiry" placeholder="MM/YY" />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" placeholder="123" />
                    </div>
                  </div>
                </form>
              )}

              {paymentMethod === "paypal" && (
                <div className="text-center py-4">
                  <p className="text-muted-foreground mb-4">You will be redirected to PayPal to complete your payment</p>
                </div>
              )}

              {paymentMethod === "crypto" && (
                <form className="space-y-4">
                  <div>
                    <Label htmlFor="walletAddress">Wallet Address</Label>
                    <Input id="walletAddress" placeholder="0x..." />
                  </div>
                  <p className="text-sm text-muted-foreground">We accept BTC, ETH, and USDT</p>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-card border p-6 sticky top-8">
              <h2 className="font-playfair text-2xl font-semibold mb-6">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold">AED {item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">AED {total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Service Fee</span>
                  <span className="font-semibold">AED 0</span>
                </div>
                <div className="border-t pt-2 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="font-playfair text-2xl font-bold">AED {total}</span>
                </div>
              </div>

              <Button 
                size="lg" 
                className="w-full font-semibold"
                onClick={handleSubmit}
              >
                Place Order
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                By placing this order, you agree to our terms and conditions
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </MainLayout>
  );
};

export default Checkout;
