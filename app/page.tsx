import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { StatsRow } from "@/components/landing/StatsRow";
import { MockBrowserWindow } from "@/components/landing/MockBrowserWindow";
import {
  Sparkles,
  ArrowRight,
  Zap,
  Star,
  Users,
  Github,
  Twitter,
  Linkedin,
  Check,
  Shield,
  Globe,
  BookOpen,
} from "lucide-react";

export const metadata = {
  title: "SovrenAI — AI-Powered Truth Classification",
  description: "Instantly know if a statement is fact or opinion.",
};

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-text-primary">
      <Navbar />
      <HeroSection />
      <StatsRow />
      <MockBrowserWindow />

      {/* Explore Cards */}
      <section className="py-20" id="features">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              Explore <span className="gradient-text">SovrenAI</span>
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Everything you need to verify claims, audit documents, and build trust in information.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="#how-it-works">
              <div className="glass rounded-xl p-6 h-full group hover-lift cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5">
                  <Zap className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors">
                  How It Works
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  SovrenAI processes your text through a multi-stage pipeline: sentence segmentation, semantic analysis, source cross-referencing, and tier classification.
                </p>
                <div className="flex items-center gap-1 text-sm font-medium text-accent">
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
            <Link href="#features">
              <div className="glass rounded-xl p-6 h-full group hover-lift cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-warning/10 border border-warning/20 flex items-center justify-center mb-5">
                  <Star className="w-5 h-5 text-warning" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors">
                  Features
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  5-tier truth classification, confidence scores, source citations, document auditing, API access, and real-time streaming analysis.
                </p>
                <div className="flex items-center gap-1 text-sm font-medium text-warning">
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
            <Link href="#use-cases">
              <div className="glass rounded-xl p-6 h-full group hover-lift cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center mb-5">
                  <Users className="w-5 h-5 text-success" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors">
                  Use Cases
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  Journalists, researchers, educators, legal teams, and content moderators use SovrenAI to verify claims at scale.
                </p>
                <div className="flex items-center gap-1 text-sm font-medium text-success">
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 border-t border-border/50" id="how-it-works">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              How it <span className="gradient-text">works</span>
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              From raw text to verified truth receipt in four simple steps.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="glass rounded-xl p-6 hover-lift">
              <div className="text-5xl font-bold font-mono text-accent/20 mb-4">01</div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Paste or type your text</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Enter any statement, paragraph, or document into the SovrenAI interface.</p>
            </div>
            <div className="glass rounded-xl p-6 hover-lift">
              <div className="text-5xl font-bold font-mono text-accent/20 mb-4">02</div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">AI segments and analyzes</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Our model splits text into sentences and runs each through a multi-stage classification pipeline.</p>
            </div>
            <div className="glass rounded-xl p-6 hover-lift">
              <div className="text-5xl font-bold font-mono text-accent/20 mb-4">03</div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Cross-reference sources</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Claims are checked against a curated database of scientific papers, news archives, and fact-check databases.</p>
            </div>
            <div className="glass rounded-xl p-6 hover-lift">
              <div className="text-5xl font-bold font-mono text-accent/20 mb-4">04</div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Receive your Truth Receipt</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Get a color-coded breakdown of every sentence with tier labels, confidence scores, and explanations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              Built for <span className="gradient-text">serious verification</span>
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Professional-grade tools for anyone who cares about the truth.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="glass rounded-xl p-6 hover-lift group">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <Shield className="w-4 h-4 text-accent" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">5-Tier Classification</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Every sentence is classified as Established Fact, Measured, Contested, Opinion, or Unsupported Claim.</p>
            </div>
            <div className="glass rounded-xl p-6 hover-lift group">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <Zap className="w-4 h-4 text-accent" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Real-Time Streaming</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Watch the analysis happen live with our streaming pipeline — results appear in under 2 seconds.</p>
            </div>
            <div className="glass rounded-xl p-6 hover-lift group">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <Globe className="w-4 h-4 text-accent" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Web Source Cross-Reference</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Claims are cross-referenced against thousands of authoritative sources in real time.</p>
            </div>
            <div className="glass rounded-xl p-6 hover-lift group">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <BookOpen className="w-4 h-4 text-accent" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Document Audit</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Upload entire documents and receive a full truth audit with per-sentence breakdowns.</p>
            </div>
            <div className="glass rounded-xl p-6 hover-lift group">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <Check className="w-4 h-4 text-accent" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Confidence Scores</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Every classification comes with a confidence percentage so you know how certain the model is.</p>
            </div>
            <div className="glass rounded-xl p-6 hover-lift group">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <Star className="w-4 h-4 text-accent" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">API Access</h3>
              <p className="text-text-secondary text-sm leading-relaxed">Integrate SovrenAI into your own apps with our REST API and webhook support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 border-t border-border/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="glass-bright rounded-2xl p-10 sm:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-radial from-accent/10 via-transparent to-transparent pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
                Start verifying <span className="gradient-text">for free</span>
              </h2>
              <p className="text-text-secondary mb-8 max-w-lg mx-auto">
                Join thousands of researchers, journalists, and educators who trust SovrenAI to separate fact from fiction.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/login">
                  <button className="px-7 py-3.5 text-base rounded-xl font-medium bg-accent hover:bg-accent-hover text-white transition-all duration-200 inline-flex items-center gap-2 group">
                    Get Started Free
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link href="/pricing">
                  <button className="px-7 py-3.5 text-base rounded-xl font-medium border border-border-bright text-text-primary hover:border-accent hover:text-accent bg-transparent transition-all duration-200">
                    View Pricing
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-accent/20 border border-accent/40 flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-accent" />
                </div>
                <span className="font-bold text-text-primary">
                  Sovren<span className="text-accent">AI</span>
                </span>
              </div>
              <p className="text-text-muted text-sm leading-relaxed">
                AI-powered truth classification for a world that needs it.
              </p>
              <div className="flex gap-3 mt-4">
                <a href="#" className="text-text-muted hover:text-accent transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="text-text-muted hover:text-accent transition-colors">
                  <Github className="w-4 h-4" />
                </a>
                <a href="#" className="text-text-muted hover:text-accent transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-text-primary mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-text-muted">
                <li><Link href="#features" className="hover:text-text-primary transition-colors">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-text-primary transition-colors">Pricing</Link></li>
                <li><Link href="#how-it-works" className="hover:text-text-primary transition-colors">How It Works</Link></li>
                <li><Link href="/app/truth-receipt" className="hover:text-text-primary transition-colors">Truth Receipt</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-text-primary mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-text-muted">
                <li><a href="#" className="hover:text-text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-text-primary mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-text-muted">
                <li><a href="#" className="hover:text-text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-text-muted text-sm">2024 SovrenAI. All rights reserved.</p>
            <p className="text-text-muted text-sm">Built for truth seekers everywhere.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
