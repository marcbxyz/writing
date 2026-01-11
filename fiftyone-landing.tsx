import React, { useState } from 'react';
import { Check, ArrowRight, ChevronDown, ChevronUp, TrendingUp, Shield, Users, FileText, Award, BarChart3, Lock, Mail } from 'lucide-react';

const FiftyOneLanding = () => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const clients = [
    { name: 'JP Morgan', logo: 'JPM' },
    { name: 'BCG', logo: 'BCG' },
    { name: 'PayPal', logo: 'PayPal' },
    { name: 'Google', logo: 'Google' },
  ];

  const pricingTiers = [
    {
      name: 'Professional',
      price: billingCycle === 'monthly' ? 200 : 2000,
      description: 'For individual professionals and analysts',
      features: [
        'Monthly alpha briefs',
        'Ethereum ecosystem analysis',
        'Market insights and data',
        'Research archive access',
        'Email support',
      ],
      cta: 'Start Professional',
      popular: false,
    },
    {
      name: 'Institutional',
      price: billingCycle === 'monthly' ? 500 : 5000,
      description: 'For investment teams and research departments',
      features: [
        'Everything in Professional',
        'Weekly research updates',
        'Direct analyst access',
        'Custom research requests',
        'Priority support',
        'Team collaboration tools',
      ],
      cta: 'Start Institutional',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: billingCycle === 'monthly' ? 1000 : 10000,
      description: 'For C-suite and executive teams',
      features: [
        'Everything in Institutional',
        'Dedicated research support',
        'Executive briefings',
        'Advisory calls',
        'Custom reporting',
        'White-glove onboarding',
        'SLA guarantees',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  const sampleInsights = [
    {
      category: 'Infrastructure Analysis',
      title: 'Ethereum Layer 2 Scaling: Competitive Landscape Q4 2025',
      excerpt: 'Comprehensive analysis of transaction costs, security models, and adoption metrics across Arbitrum, Optimism, and zkSync. Includes 5-year TCO projections for enterprise deployment.',
      impact: 'Cost Optimization',
    },
    {
      category: 'Market Intelligence',
      title: 'Institutional Bitcoin Custody: Risk Assessment Framework',
      excerpt: 'Quantitative evaluation of custodial solutions used by regulated institutions. Examines insurance coverage, operational security, and regulatory compliance across 12 providers.',
      impact: 'Risk Management',
    },
    {
      category: 'Regulatory Update',
      title: 'SEC Digital Asset Framework: Implications for Corporate Treasury',
      excerpt: 'Analysis of recent guidance on digital asset classification and its impact on corporate balance sheet management. Includes compliance roadmap for public companies.',
      impact: 'Regulatory Compliance',
    },
  ];

  const faqs = [
    {
      question: 'How does FiftyOne differ from other crypto research providers?',
      answer: 'FiftyOne provides institutional-grade research with rigorous fact-checking, independent analysis, and a focus on risk management. Unlike promotional content common in crypto media, our research is designed for fiduciary decision-making and corporate governance processes. Every report undergoes peer review and includes methodology transparency.',
    },
    {
      question: 'What is your research methodology?',
      answer: 'Our research methodology combines quantitative analysis, primary source interviews, and technical due diligence. All claims are fact-checked and sourced. We maintain editorial independence with no token holdings or project investments. Our analyst team includes former institutional investors, blockchain engineers, and regulatory experts.',
    },
    {
      question: 'Can we customize research for our specific needs?',
      answer: 'Yes. Institutional and Enterprise tiers include custom research capabilities. We can provide tailored analysis on specific projects, technical due diligence, competitive assessments, or regulatory impact studies. Enterprise clients receive dedicated analyst support for ongoing strategic initiatives.',
    },
    {
      question: 'How do you ensure data accuracy and objectivity?',
      answer: 'All research undergoes multi-stage review including data validation, peer review, and editorial oversight. We maintain strict conflict of interest policies and disclose any potential biases. Our fact-checking process includes verification of on-chain data, cross-referencing multiple sources, and consultation with subject matter experts.',
    },
    {
      question: 'What format do reports come in?',
      answer: 'Research is delivered as PDF reports optimized for executive review, with supplementary data files (Excel/CSV) for quantitative analysis. Enterprise clients can request custom formats, executive summaries, or presentation-ready materials for board meetings.',
    },
    {
      question: 'Do you offer trials or sample reports?',
      answer: 'Yes. We provide sample reports to qualified institutional buyers. Contact our sales team to receive examples relevant to your evaluation criteria. Professional tier includes a 14-day money-back guarantee.',
    },
  ];

  const trustSignals = [
    {
      icon: Shield,
      title: 'Independent Analysis',
      description: 'No token holdings or project investments. Zero conflicts of interest.',
    },
    {
      icon: Award,
      title: 'Fact-Checked Research',
      description: 'Multi-stage peer review process. All claims sourced and verified.',
    },
    {
      icon: Lock,
      title: 'Institutional Security',
      description: 'SOC 2 Type II compliant. Enterprise-grade data protection.',
    },
    {
      icon: Users,
      title: 'Expert Analysts',
      description: 'Former institutional investors, engineers, and regulatory specialists.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                51
              </div>
              <span className="text-xl font-semibold text-slate-900">FiftyOne</span>
              <span className="text-sm text-slate-500 hidden sm:inline">Insights</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#research" className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors">Research</a>
              <a href="#pricing" className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors">Pricing</a>
              <a href="#methodology" className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors">Methodology</a>
              <a href="#faq" className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors">FAQ</a>
              <button className="bg-slate-900 text-white px-4 py-2 rounded text-sm font-medium hover:bg-slate-800 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <Award className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium">Trusted by Fortune 500 Companies</span>
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
                Institutional-Grade Digital Asset Research
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Reduce information asymmetry with rigorous, fact-checked analysis designed for C-suite decision-makers and fiduciary investors.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button className="bg-white text-slate-900 px-8 py-4 rounded font-semibold hover:bg-slate-100 transition-all flex items-center justify-center group">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="border-2 border-white/30 text-white px-8 py-4 rounded font-semibold hover:bg-white/10 transition-all">
                  View Sample Reports
                </button>
              </div>
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
                <div>
                  <div className="text-3xl font-bold mb-1">100K+</div>
                  <div className="text-slate-400 text-sm">Total Audience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">35K+</div>
                  <div className="text-slate-400 text-sm">Newsletter Subscribers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">500+</div>
                  <div className="text-slate-400 text-sm">Enterprise Clients</div>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-4 bg-white/5 rounded-lg border border-white/10">
                    <BarChart3 className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold mb-1">Data-Driven Insights</div>
                      <div className="text-sm text-slate-400">Quantitative analysis with transparent methodology</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-4 bg-white/5 rounded-lg border border-white/10">
                    <Shield className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold mb-1">Independent Research</div>
                      <div className="text-sm text-slate-400">Zero conflicts of interest or token holdings</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-4 bg-white/5 rounded-lg border border-white/10">
                    <FileText className="w-6 h-6 text-purple-400 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold mb-1">Executive-Ready Reports</div>
                      <div className="text-sm text-slate-400">Optimized for board meetings and fiduciary review</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="bg-white py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-slate-500 text-sm font-medium mb-8">TRUSTED BY LEADING INSTITUTIONS</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
            {clients.map((client) => (
              <div key={client.name} className="text-2xl font-bold text-slate-400 hover:text-slate-600 transition-colors">
                {client.logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Institutional Investors Choose FiftyOne</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Research-driven, fact-checked analysis designed for fiduciary decision-making—not promotional crypto content.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustSignals.map((signal, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-slate-200 hover:border-slate-300 transition-all hover:shadow-lg">
                <signal.icon className="w-10 h-10 text-slate-700 mb-4" />
                <h3 className="text-lg font-semibold mb-2">{signal.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{signal.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Insights */}
      <section id="research" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Recent Research Highlights</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              In-depth analysis on the topics that matter most to institutional decision-makers.
            </p>
          </div>
          <div className="space-y-6">
            {sampleInsights.map((insight, index) => (
              <div key={index} className="bg-slate-50 border border-slate-200 rounded-lg p-6 hover:border-slate-300 transition-all hover:shadow-md">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{insight.category}</span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {insight.impact}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">{insight.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{insight.excerpt}</p>
                  </div>
                  <button className="flex items-center space-x-2 text-slate-700 font-semibold hover:text-slate-900 transition-colors whitespace-nowrap">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="bg-slate-900 text-white px-8 py-4 rounded font-semibold hover:bg-slate-800 transition-all inline-flex items-center">
              Browse Research Archive
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Transparent Pricing for Every Team</h2>
            <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
              Choose the plan that fits your research needs. All plans include full archive access and mobile apps.
            </p>
            <div className="inline-flex items-center bg-white border border-slate-200 rounded-lg p-1">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded text-sm font-medium transition-all ${
                  billingCycle === 'monthly' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-6 py-2 rounded text-sm font-medium transition-all ${
                  billingCycle === 'annual' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Annual <span className="text-green-600 ml-1">(Save 17%)</span>
              </button>
            </div>
          </div>
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg border-2 p-8 relative ${
                  tier.popular ? 'border-slate-900 shadow-xl scale-105' : 'border-slate-200'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-slate-900 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">{tier.description}</p>
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-5xl font-bold">${tier.price}</span>
                    <span className="text-slate-500 ml-2">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                  </div>
                  {billingCycle === 'annual' && (
                    <p className="text-sm text-green-600 font-medium">Save ${tier.price * 0.2}/year</p>
                  )}
                </div>
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded font-semibold transition-all ${
                    tier.popular
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
          <div className="text-center mt-12 text-slate-600">
            <p>All plans include 14-day money-back guarantee. No long-term contracts required.</p>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">Our Research Methodology</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Every FiftyOne report undergoes rigorous multi-stage review to ensure accuracy, objectivity, and institutional-grade quality suitable for fiduciary decision-making.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Primary Research</h3>
                    <p className="text-slate-600">On-chain data analysis, technical due diligence, and expert interviews with builders and institutional participants.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Fact Verification</h3>
                    <p className="text-slate-600">All claims cross-referenced with multiple sources. Quantitative data validated against blockchain explorers and official disclosures.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Peer Review</h3>
                    <p className="text-slate-600">Internal review by senior analysts with domain expertise. External expert consultation on technical and regulatory matters.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Editorial Oversight</h3>
                    <p className="text-slate-600">Final review for clarity, balance, and conflict of interest. Methodology and limitations transparently disclosed.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="bg-slate-50 rounded-lg p-8 border border-slate-200">
                <h3 className="text-xl font-bold mb-6">Quality Standards</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-slate-200">
                    <span className="font-medium">Data Source Verification</span>
                    <span className="text-green-600 font-bold">100%</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-slate-200">
                    <span className="font-medium">Peer Review Coverage</span>
                    <span className="text-green-600 font-bold">100%</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-slate-200">
                    <span className="font-medium">Conflict of Interest Policy</span>
                    <span className="text-green-600 font-bold">Zero Tolerance</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="font-medium">Update Frequency</span>
                    <span className="text-slate-900 font-bold">Weekly+</span>
                  </div>
                </div>
                <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start space-x-3">
                    <Award className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-700">
                        <span className="font-semibold">SOC 2 Type II Certified</span> - Independently audited for security, availability, and confidentiality.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-slate-600">Common questions from institutional buyers and investment teams.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-semibold text-lg pr-4">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Make Better-Informed Decisions?
          </h2>
          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            Join leading institutions using FiftyOne research to navigate digital asset markets with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-slate-900 px-8 py-4 rounded font-semibold hover:bg-slate-100 transition-all inline-flex items-center justify-center">
              Start Your Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button className="border-2 border-white/30 text-white px-8 py-4 rounded font-semibold hover:bg-white/10 transition-all inline-flex items-center justify-center">
              <Mail className="mr-2 w-5 h-5" />
              Contact Sales
            </button>
          </div>
          <p className="mt-6 text-slate-400 text-sm">
            14-day money-back guarantee • No credit card required for trial
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                  51
                </div>
                <span className="text-lg font-semibold">FiftyOne</span>
              </div>
              <p className="text-slate-600 text-sm">
                Institutional-grade research for digital asset markets.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-slate-600 hover:text-slate-900">Research</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900">Pricing</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900">Sample Reports</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900">Methodology</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-slate-600 hover:text-slate-900">About</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900">Team</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900">Careers</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-slate-600 hover:text-slate-900">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900">Terms of Service</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900">Security</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-600 text-sm">© 2026 FiftyOne Insights. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-slate-400 hover:text-slate-600">
                <span className="sr-only">Twitter</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-600">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FiftyOneLanding;