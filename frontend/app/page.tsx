"use client";

import Link from 'next/link';
import { ArrowRight, Brain, Target, Zap, CheckCircle2, Clock, Users, TrendingUp, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('monthly');

  // Calculate annual prices with 30% discount
  const getPrice = (monthlyPrice: number) => {
    if (billingCycle === 'monthly') {
      return monthlyPrice;
    }
    // Annual price: (monthly * 12) - 30% discount
    return Math.round(monthlyPrice * 12 * 0.7);
  };

  const getSavings = (monthlyPrice: number) => {
    const annualWithoutDiscount = monthlyPrice * 12;
    const annualWithDiscount = getPrice(monthlyPrice);
    return annualWithoutDiscount - annualWithDiscount;
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header - Compact */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900">AMLStarter</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#problem" className="text-gray-600 hover:text-gray-900 transition text-sm">Problem</a>
            <a href="#solution" className="text-gray-600 hover:text-gray-900 transition text-sm">Solution</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition text-sm">Pricing</a>
            <Link 
              href="/login" 
              className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition text-sm shadow-sm"
            >
              Get Started
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <nav className="flex flex-col p-4 space-y-3">
              <a 
                href="#problem" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-600 hover:text-gray-900 transition text-sm py-2"
              >
                Problem
              </a>
              <a 
                href="#solution" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-600 hover:text-gray-900 transition text-sm py-2"
              >
                Solution
              </a>
              <a 
                href="#pricing" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-600 hover:text-gray-900 transition text-sm py-2"
              >
                Pricing
              </a>
              <Link 
                href="/login" 
                className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition text-sm text-center"
              >
                Get Started
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* OLD Hero Section - Hidden */}
      <section className="pt-32 pb-20 px-4 hidden">
        <div className="max-w-5xl mx-auto">
          {/* Announcement Badge */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 border border-gray-200 rounded-full text-sm text-gray-700 shadow-sm">
              <span>Announcing our next round of funding.</span>
              <Link href="#" className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-1">
                Read more <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Main Headline */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-gray-900">
              Data to enrich your online business
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Link 
              href="/register" 
              className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/30 text-lg"
            >
              Get started
            </Link>
            <Link 
              href="#solution" 
              className="px-8 py-4 bg-transparent text-gray-700 rounded-lg font-semibold hover:text-gray-900 transition text-lg inline-flex items-center gap-2"
            >
              Learn more <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Stats - Compact */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
            {[
              { value: '₹50K+', label: 'Bootcamp Cost' },
              { value: '11 Days', label: 'Fixed Schedule' },
              { value: '0', label: 'After-Hours Practice' },
              { value: '30', label: 'Batch Limit' },
            ].map((stat, index) => (
              <div key={index} className="p-4 bg-zinc-900 border border-red-500/20 rounded-lg text-center">
                <p className="text-2xl font-bold text-red-400 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HERO SECTION - Professional Minimalistic */}
      <section className="relative w-full pt-36 pb-20 px-4 md:px-0 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          
          {/* Announcement Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-200 rounded-full">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-blue-600"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-600"></span>
              </span>
              <span className="text-xs font-medium text-gray-700">🎯 100% Results Guaranteed</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-center text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight text-gray-950">
            Master AML & KYC
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">With Intelligent AI</span>
          </h1>

          {/* Subheadline */}
          <p className="text-center text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            8 AI-powered tools, real-world scenarios, and expert-led learning. Master compliance at your pace, 24/7.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link 
              href="/register" 
              className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Start Free Trial
            </Link>
            <Link 
              href="#solution" 
              className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
            >
              Learn More
            </Link>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { number: '500+', label: 'Active Learners' },
              { number: '8', label: 'AI Tools' },
              { number: '99%', label: 'Success Rate' },
              { number: '24/7', label: 'Support' },
            ].map((stat, index) => (
              <div key={index} className="text-center p-4">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -30px) scale(1.05); }
          50% { transform: translate(-10px, 30px) scale(0.95); }
          75% { transform: translate(-30px, -20px) scale(1.02); }
        }
      `}</style>

      {/* What You Get - 8 AI Tools - Professional */}
      <section id="solution" className="py-20 px-4 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-600 text-sm font-semibold mb-2 tracking-wider">FEATURES</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-950">
              Everything You Need
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              8 AI-powered tools designed to accelerate your AML/KYC expertise.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { 
                name: 'AI Tutor', 
                icon: Brain, 
                gradient: 'from-blue-500 to-blue-600',
              },
              { 
                name: 'TM Simulator', 
                icon: Target, 
                gradient: 'from-purple-500 to-purple-600',
              },
              { 
                name: 'Case Generator', 
                icon: Zap, 
                gradient: 'from-green-500 to-green-600',
              },
              { 
                name: 'Resume Optimizer', 
                icon: TrendingUp, 
                gradient: 'from-orange-500 to-orange-600',
              },
              { 
                name: 'Job Matcher', 
                icon: Users, 
                gradient: 'from-red-500 to-red-600',
              },
              { 
                name: 'Interview Bot', 
                icon: Clock, 
                gradient: 'from-indigo-500 to-indigo-600',
              },
              { 
                name: 'Study Planner', 
                icon: CheckCircle2, 
                gradient: 'from-yellow-500 to-yellow-600',
              },
              { 
                name: 'SAR Writer', 
                icon: Brain, 
                gradient: 'from-pink-500 to-pink-600',
              },
            ].map((tool, index) => {
              const Icon = tool.icon;
              return (
                <div key={index} className="group p-5 bg-gray-50 border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all duration-300">
                  <div className={`w-10 h-10 bg-gradient-to-br ${tool.gradient} rounded-lg flex items-center justify-center mb-3 shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-base font-semibold mb-1 text-gray-900">{tool.name}</h3>
                  <p className="text-sm text-gray-600">
                    Master this skill with AI-powered learning.
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why This Works - Clean & Professional */}
      <section id="problem" className="py-20 px-4 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-600 text-sm font-semibold mb-2 tracking-wider">WHY US</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-950">
              The Better Way to Learn
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Traditional Bootcamp */}
            <div>
              <h3 className="text-2xl font-bold mb-8 text-gray-900 flex items-center gap-3">
                <span className="inline-flex w-8 h-8 rounded-full bg-red-100 items-center justify-center text-red-600 font-bold text-sm">✕</span>
                Traditional Bootcamp
              </h3>
              
              <div className="space-y-4">
                {[
                  { problem: 'Fixed Schedule', impact: '11 days rigid format' },
                  { problem: 'Limited Access', impact: 'Batch size capped at 30' },
                  { problem: 'High Cost', impact: '₹50,000+ per student' },
                  { problem: 'No Flexibility', impact: 'Question at 11 PM? Wait' },
                  { problem: 'One-size-fits-all', impact: 'Ignores your pace' },
                ].map((item, index) => (
                  <div key={index} className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-all duration-300">
                    <p className="font-semibold text-gray-900 mb-1">{item.problem}</p>
                    <p className="text-sm text-gray-600">{item.impact}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* AMLStarter AI */}
            <div>
              <h3 className="text-2xl font-bold mb-8 text-gray-900 flex items-center gap-3">
                <span className="inline-flex w-8 h-8 rounded-full bg-green-100 items-center justify-center text-green-600 font-bold text-sm">✓</span>
                AMLStarter AI
              </h3>
              
              <div className="space-y-4">
                {[
                  { solution: 'Unlimited Learning', impact: 'Learn 24/7 at your pace' },
                  { solution: 'No Limits', impact: '10,000+ learners together' },
                  { solution: '100x Cheaper', impact: '₹299/month unlimited' },
                  { solution: 'Always Available', impact: 'AI response in seconds' },
                  { solution: 'Personalized', impact: 'Adapts to your level' },
                ].map((item, index) => (
                  <div key={index} className="p-4 bg-white border border-green-200 bg-green-50/30 rounded-lg hover:shadow-md transition-all duration-300">
                    <p className="font-semibold text-gray-900 mb-1">{item.solution}</p>
                    <p className="text-sm text-gray-600">{item.impact}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Quote */}
          <div className="mt-16 p-8 bg-white border border-gray-200 rounded-xl max-w-2xl mx-auto text-center">
            <p className="text-lg text-gray-700 italic mb-3">
              "First principles: What CAN'T be automated? Nothing in learning."
            </p>
            <p className="text-sm text-gray-500 font-medium">— Elon Musk</p>
          </div>
        </div>
      </section>

      {/* Pricing - Professional & Clean */}
      <section id="pricing" className="py-20 px-4 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-semibold mb-2 tracking-wider">PRICING</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-950">
              Simple, Transparent Pricing
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Choose the plan that fits your goals. Start free, upgrade anytime.
            </p>
          </div>

          {/* Toggle Monthly/Annually */}
          <div className="flex flex-col items-center mb-12">
            <div className="inline-flex bg-gray-100 rounded-lg p-1 border border-gray-200">
              <button 
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2.5 rounded-md font-semibold text-sm transition-all ${
                  billingCycle === 'monthly' 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button 
                onClick={() => setBillingCycle('annually')}
                className={`px-6 py-2.5 rounded-md font-semibold text-sm transition-all ${
                  billingCycle === 'annually' 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Annually
              </button>
            </div>
            {billingCycle === 'annually' && (
              <p className="text-green-600 text-sm mt-3 font-semibold">✓ Save 30% with annual billing</p>
            )}
          </div>
          
          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
            
            {/* Fresher Plan */}
            <div className="relative p-8 bg-gray-50 border border-gray-200 rounded-xl hover:shadow-lg hover:border-blue-300 transition-all duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-1">Fresher</h3>
              <p className="text-gray-600 text-sm mb-6">For beginners just starting</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-950">₹{getPrice(149)}</span>
                <span className="text-gray-600 text-sm ml-2">{billingCycle === 'monthly' ? '/month' : '/year'}</span>
                {billingCycle === 'annually' && (
                  <p className="text-green-600 text-sm mt-2 font-medium">Save ₹{getSavings(149)}/year</p>
                )}
              </div>

              <button className="w-full py-3 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold rounded-lg mb-8 transition-all duration-200">
                Get Started
              </button>

              <div className="space-y-3">
                {[
                  'AI AML Tutor',
                  'Daily Tasks',
                  'CIP/CDD Basics',
                  'Basic Alerts',
                  'Resume Builder',
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Career Switch Plan - Featured */}
            <div className="relative p-8 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 scale-105 md:scale-100 md:-mt-4">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="px-4 py-1 bg-white text-blue-600 text-xs font-bold rounded-full">MOST POPULAR</span>
              </div>

              <h3 className="text-xl font-bold mb-1 mt-2">Career Switch</h3>
              <p className="text-blue-100 text-sm mb-6">For serious learners</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold">₹{getPrice(299)}</span>
                <span className="text-blue-100 text-sm ml-2">{billingCycle === 'monthly' ? '/month' : '/year'}</span>
                {billingCycle === 'annually' && (
                  <p className="text-green-300 text-sm mt-2 font-medium">Save ₹{getSavings(299)}/year</p>
                )}
              </div>

              <button className="w-full py-3 bg-white text-blue-600 font-semibold rounded-lg mb-8 hover:bg-blue-50 transition-all duration-200 hover:scale-105">
                Get Started
              </button>

              <div className="space-y-3">
                {[
                  'Everything in Fresher',
                  '30-60-90 Day Roadmap',
                  'TM Alert Simulator',
                  'Case Study Generator',
                  'AI Interview Bot',
                  'Job Switching Cases',
                  'LinkedIn Optimization',
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-200 flex-shrink-0" />
                    <span className="text-sm text-blue-50">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Expert Plan */}
            <div className="relative p-8 bg-gray-50 border border-gray-200 rounded-xl hover:shadow-lg hover:border-blue-300 transition-all duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-1">Expert</h3>
              <p className="text-gray-600 text-sm mb-6">For AML professionals</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-950">₹{getPrice(499)}</span>
                <span className="text-gray-600 text-sm ml-2">{billingCycle === 'monthly' ? '/month' : '/year'}</span>
                {billingCycle === 'annually' && (
                  <p className="text-green-600 text-sm mt-2 font-medium">Save ₹{getSavings(499)}/year</p>
                )}
              </div>

              <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg mb-8 transition-all duration-200">
                Get Started
              </button>

              <div className="space-y-3">
                {[
                  'Everything in Career Switch',
                  'Unlimited TM Simulations',
                  'Unlimited SAR Generation',
                  'Industry Case Studies',
                  'Advanced Risk Scoring',
                  'QA-Level Framework',
                  'EDD Enrichment Engine',
                  'Future Modules Access',
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ROI Section */}
          <div className="text-center p-8 bg-gray-50 border border-gray-200 rounded-xl">
            <p className="text-gray-900 text-lg font-semibold mb-2">
              <span className="text-blue-600">₹299/month</span> vs ₹50,000 bootcamp
            </p>
            <p className="text-gray-600">Same learning. Better tools. 167x cheaper.</p>
          </div>
        </div>
      </section>

      {/* Footer - Minimal & Professional */}
      <footer className="py-16 px-4 bg-gray-950 text-gray-400">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">AMLStarter</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                India's first AI-powered AML/KYC learning platform. Built with first principles thinking for professionals.
              </p>
            </div>

            {/* Platform */}
            <div>
              <h5 className="font-semibold text-white mb-4 text-sm">Platform</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#problem" className="text-gray-400 hover:text-white transition">Why Us</a></li>
                <li><a href="#solution" className="text-gray-400 hover:text-white transition">Features</a></li>
                <li><a href="#pricing" className="text-gray-400 hover:text-white transition">Pricing</a></li>
                <li><Link href="/login" className="text-gray-400 hover:text-white transition">Login</Link></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h5 className="font-semibold text-white mb-4 text-sm">Resources</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-400 hover:text-white transition">Docs</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">API</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Support</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Privacy</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
            <p className="text-gray-400">
              © 2024 AMLStarter. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-400">
              <a href="#" className="hover:text-white transition">Terms</a>
              <a href="#" className="hover:text-white transition">Privacy</a>
              <a href="#" className="hover:text-white transition">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
