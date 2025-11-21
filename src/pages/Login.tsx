import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import heroDubaiImage from '@/assets/hero-dubai.jpg';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Try customer first, then vendor, then admin
      let success = false;
      let role: 'vendor' | 'customer' | 'admin' = 'customer';
      
      if (email.includes('vendor') || email.includes('admin')) {
        role = email.includes('admin') ? 'admin' : 'vendor';
        success = await login(email, password, role);
      } else {
        success = await login(email, password, 'customer');
        if (!success) {
          success = await login(email, password, 'vendor');
          if (success) role = 'vendor';
        }
      }

      if (success) {
        toast({
          title: 'Login successful',
          description: `Welcome back as ${role}!`,
        });
        navigate('/dashboard');
      } else {
        toast({
          title: 'Login failed',
          description: 'Invalid credentials. Please try again.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroDubaiImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-0 rounded-2xl">
          <CardContent className="p-8">
            {/* Logo */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center space-x-3">
                <img 
                  src="/logo_aid.png" 
                  alt="AID Logo" 
                  className="h-12 w-12"
                />
                <div className="flex flex-col">
                  <span className="text-2xl font-bold uppercase text-slate-800 leading-tight">
                    ANYTHING
                  </span>
                  <span className="text-sm font-semibold uppercase text-blue-600 leading-tight">
                    IN DUBAI
                  </span>
                </div>
              </div>
            </div>

            {/* Welcome Heading */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-slate-800 mb-2">
                Welcome Back
              </h1>
              <p className="text-sm text-slate-600">
                Sign in to your account
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700 font-medium">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-700 font-medium">
                  Password <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                  required
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-200" 
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            {/* Create Account Link */}
            <div className="mt-6 text-center space-y-3">
              <p className="text-sm text-slate-600">
                Don't have an account?{' '}
                <Link 
                  to="/" 
                  className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-colors"
                >
                  Create one now
                </Link>
              </p>
              <div>
                <Link 
                  to="/" 
                  className="text-sm text-slate-600 hover:text-blue-600 hover:underline transition-colors"
                >
                  ← Back to Home
                </Link>
              </div>
            </div>

            {/* Demo Credentials */}
            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-xs text-center text-slate-500">
                Demo: vendor@example.com, customer@example.com, or admin@example.com (any password)
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
