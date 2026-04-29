"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Menu, X, Sparkles } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-accent/20 border border-accent/40 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <span className="font-bold text-lg text-text-primary tracking-tight">
              Sovren<span className="text-accent">AI</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/#how-it-works" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
              How It Works
            </Link>
            <Link href="/#features" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
              Features
            </Link>
            <Link href="/pricing" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
              Pricing
            </Link>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/login">
              <Button variant="accent" size="sm">Try It Free</Button>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-text-secondary hover:text-text-primary"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border glass-bright px-4 py-4 space-y-3">
          <Link href="/#how-it-works" className="block text-sm text-text-secondary hover:text-text-primary py-2" onClick={() => setOpen(false)}>
            How It Works
          </Link>
          <Link href="/#features" className="block text-sm text-text-secondary hover:text-text-primary py-2" onClick={() => setOpen(false)}>
            Features
          </Link>
          <Link href="/pricing" className="block text-sm text-text-secondary hover:text-text-primary py-2" onClick={() => setOpen(false)}>
            Pricing
          </Link>
          <div className="flex gap-3 pt-2">
            <Link href="/login" className="flex-1">
              <Button variant="outline" size="sm" className="w-full">Sign In</Button>
            </Link>
            <Link href="/login" className="flex-1">
              <Button variant="accent" size="sm" className="w-full">Try Free</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
