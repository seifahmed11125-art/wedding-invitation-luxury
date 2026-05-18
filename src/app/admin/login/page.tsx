"use client";

import { useFormState, useFormStatus } from "react-dom";
import { authenticate } from "@/lib/actions";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import Button from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Lock, Mail, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const [errorMessage, dispatch] = useFormState(authenticate, undefined);

  return (
    <div className="min-h-screen flex items-center justify-center bg-luxury-ivory p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md"
      >
        <Card className="border-luxury-gold/10 shadow-2xl shadow-luxury-gold/5">
          <CardHeader className="text-center space-y-2">
            <div className="w-12 h-12 bg-luxury-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="text-luxury-gold" size={24} />
            </div>
            <CardTitle className="text-3xl">Admin Login</CardTitle>
            <CardDescription>Enter your credentials to manage the invitation</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={dispatch} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-luxury-dark/30" size={18} />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="admin@wedding.com"
                    required
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-luxury-dark/30" size={18} />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="bg-red-50 text-red-600 p-3 rounded-xl flex items-center gap-2 text-sm"
                >
                  <AlertCircle size={16} />
                  <p>{errorMessage}</p>
                </motion.div>
              )}

              <LoginButton />
            </form>
          </CardContent>
        </Card>
        
        <p className="mt-8 text-center text-sm text-luxury-dark/40 font-sans tracking-wide">
          &copy; 2026 Wedding CMS Platform
        </p>
      </motion.div>
    </div>
  );
}

function LoginButton() {
  const { pending } = useFormStatus();

  return (
    <Button 
      type="submit" 
      className="w-full" 
      disabled={pending}
    >
      {pending ? "Authenticating..." : "Sign In"}
    </Button>
  );
}
