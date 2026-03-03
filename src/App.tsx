import { useState, useRef } from 'react';
import { 
  BookOpen, 
  Brain, 
  Download, 
  CheckCircle, 
  Upload, 
  FileText, 
  BarChart3, 
  Zap,
  ChevronDown,
  Play,
  Quote,
  Menu,
  X,
  Calculator,
  FlaskConical,
  Atom,
  ArrowRight,
  Sparkles,
  Lock,
  Globe,
  Printer
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import type { Question, Testimonial, PricingPlan } from '@/types';
import './App.css';

// Sample data for demo
const sampleQuestions: Question[] = [
  {
    id: '1',
    type: 'multiple-choice',
    question: 'What is the derivative of $f(x) = x^3 + 2x^2 - 5x + 1$?',
    latex: 'f(x) = x^3 + 2x^2 - 5x + 1',
    options: [
      '$f\'(x) = 3x^2 + 4x - 5$',
      '$f\'(x) = 3x^2 + 2x - 5$',
      '$f\'(x) = x^2 + 4x - 5$',
      '$f\'(x) = 3x^3 + 2x^2 - 5$'
    ],
    correctAnswer: '0',
    explanation: 'Using the power rule: $\frac{d}{dx}(x^n) = nx^{n-1}$. So $\\frac{d}{dx}(x^3) = 3x^2$, $\\frac{d}{dx}(2x^2) = 4x$, $\\frac{d}{dx}(-5x) = -5$, and $\\frac{d}{dx}(1) = 0$',
    marks: 2,
    topic: 'Calculus'
  },
  {
    id: '2',
    type: 'short-answer',
    question: 'Solve for $x$: $2x^2 - 8x + 6 = 0$',
    latex: '2x^2 - 8x + 6 = 0',
    correctAnswer: '1,3',
    explanation: 'Factor out 2: $2(x^2 - 4x + 3) = 0$. Then factor: $2(x-1)(x-3) = 0$. So $x = 1$ or $x = 3$',
    marks: 3,
    topic: 'Algebra'
  },
  {
    id: '3',
    type: 'multiple-choice',
    question: 'What is the chemical formula for glucose?',
    options: ['$C_6H_{12}O_6$', '$C_12H_{22}O_{11}$', '$CH_3COOH$', '$C_2H_5OH$'],
    correctAnswer: '0',
    explanation: 'Glucose is a simple sugar with the molecular formula $C_6H_{12}O_6$',
    marks: 1,
    topic: 'Chemistry'
  },
  {
    id: '4',
    type: 'numerical',
    question: 'Calculate the integral: $\\int_0^1 x^2 dx$',
    latex: '\\int_0^1 x^2 dx',
    correctAnswer: '0.333',
    explanation: '$\\int_0^1 x^2 dx = [\\frac{x^3}{3}]_0^1 = \\frac{1}{3} - 0 = \\frac{1}{3} \\approx 0.333$',
    marks: 3,
    topic: 'Calculus'
  }
];

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Kumar',
    role: 'Medical Student',
    content: 'This app changed how I study. The AI questions feel like the real exam! The LaTeX rendering is perfect for all the chemistry formulas I need to practice.',
  },
  {
    id: '2',
    name: 'Prof. James Mitchell',
    role: 'Mathematics Professor',
    content: 'Finally, a platform that understands LaTeX properly. I can upload my old exam papers and the AI generates quality practice questions for my students.',
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    role: 'High School Principal',
    content: 'My students\' scores improved by 20% after using this platform. The ability to practice offline and track progress is invaluable.',
  },
  {
    id: '4',
    name: 'Michael Chen',
    role: 'Engineering Student',
    content: 'The math formula support is incredible. I can practice calculus, differential equations, and linear algebra all in one place.',
  }
];

const pricingPlans: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'month',
    description: 'Perfect for trying out the platform',
    features: [
      'Upload up to 5 papers',
      'Generate 10 AI questions/month',
      'Basic progress tracking',
      'Online practice only'
    ],
    buttonText: 'Get Started'
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 12,
    period: 'month',
    description: 'For serious students who want unlimited access',
    features: [
      'Unlimited paper uploads',
      'Unlimited AI question generation',
      'Advanced analytics & insights',
      'Download & print papers',
      'Priority support',
      'Offline practice mode'
    ],
    highlighted: true,
    buttonText: 'Start Free Trial'
  },
  {
    id: 'institution',
    name: 'Institution',
    price: 0,
    period: 'custom',
    description: 'For schools and universities',
    features: [
      'Everything in Pro',
      'Multiple teacher accounts',
      'Student management',
      'Custom branding',
      'API access',
      'Dedicated support'
    ],
    buttonText: 'Contact Sales'
  }
];

const faqs = [
  {
    question: 'How does the AI generate questions?',
    answer: 'Our AI analyzes your uploaded exam papers to understand the pattern, difficulty level, and topics. It then generates similar questions using advanced language models, ensuring they match the style and complexity of your original papers. All math and chemistry formulas are properly rendered using LaTeX.'
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We use industry-standard encryption for all data transfers and storage. Your exam papers are only accessible to you and are never used to train our AI models. We are GDPR compliant and regularly undergo security audits.'
  },
  {
    question: 'Can I use this offline?',
    answer: 'Yes! With our Pro plan, you can download generated practice papers as PDFs to practice offline. Once you\'re back online, you can upload your answers for instant grading and feedback.'
  },
  {
    question: 'What subjects are supported?',
    answer: 'We support all STEM subjects including Mathematics, Physics, Chemistry, Biology, and Engineering. Our LaTeX rendering engine handles complex formulas, equations, chemical structures, and mathematical notation perfectly.'
  },
  {
    question: 'How accurate is the answer validation?',
    answer: 'For multiple choice and numerical answers, validation is 100% accurate. For short and long answers, our AI evaluates based on key concepts and provides detailed feedback on what was correct and what needs improvement.'
  }
];

// Main App Component
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPractice, setShowPractice] = useState(false);
  const [showGenerate, setShowGenerate] = useState(false);
  const [showDriveConnect, setShowDriveConnect] = useState(false);

  // Scroll to section handler
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-purple flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold font-heading">ExamPractice Pro</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-text-secondary hover:text-white transition-colors">Features</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-text-secondary hover:text-white transition-colors">How It Works</button>
              <button onClick={() => scrollToSection('pricing')} className="text-text-secondary hover:text-white transition-colors">Pricing</button>
              <button onClick={() => scrollToSection('faq')} className="text-text-secondary hover:text-white transition-colors">FAQ</button>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <Button 
                variant="ghost" 
                className="text-text-secondary hover:text-white"
                onClick={() => setShowPractice(true)}
              >
                Start Practicing
              </Button>
              <Button 
                className="btn-primary"
                onClick={() => setShowGenerate(true)}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Paper
              </Button>
            </div>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden glass border-t border-dark-border">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('features')} className="block w-full text-left py-2 text-text-secondary">Features</button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left py-2 text-text-secondary">How It Works</button>
              <button onClick={() => scrollToSection('pricing')} className="block w-full text-left py-2 text-text-secondary">Pricing</button>
              <button onClick={() => scrollToSection('faq')} className="block w-full text-left py-2 text-text-secondary">FAQ</button>
              <Button 
                className="w-full btn-primary mt-4"
                onClick={() => {
                  setShowPractice(true);
                  setIsMenuOpen(false);
                }}
              >
                Start Practicing
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple/20 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-purple/20 text-purple border-purple/30 px-4 py-1.5">
                <Sparkles className="w-3 h-3 mr-1" />
                AI-Powered Learning
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading leading-tight">
                Master Your Exams with{' '}
                <span className="text-gradient">AI-Powered</span> Precision
              </h1>
              
              <p className="text-lg sm:text-xl text-text-secondary max-w-xl">
                Upload past papers, generate infinite practice questions with perfect LaTeX rendering, 
                and get instant feedback. Study smarter, not harder.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="btn-primary text-lg px-8"
                  onClick={() => setShowPractice(true)}
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Practicing Now
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="btn-secondary text-lg px-8"
                  onClick={() => setShowDriveConnect(true)}
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Upload Papers
                </Button>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-text-secondary">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-teal" />
                  Free to start
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-teal" />
                  No credit card required
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-teal" />
                  Cancel anytime
                </div>
              </div>
            </div>
            
            {/* Hero Dashboard Preview */}
            <div className="relative lg:pl-8">
              <div className="relative animate-float">
                <div className="absolute -inset-4 bg-gradient-to-r from-purple to-teal rounded-2xl opacity-30 blur-xl" />
                <Card className="relative bg-dark-card border-dark-border overflow-hidden">
                  <CardHeader className="border-b border-dark-border">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">Practice Dashboard</CardTitle>
                        <p className="text-sm text-text-secondary">Welcome back, Student!</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-purple/20 flex items-center justify-center">
                          <span className="text-sm font-medium text-purple">JD</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 rounded-lg bg-dark-bg">
                        <div className="text-2xl font-bold text-purple">24</div>
                        <div className="text-xs text-text-secondary">Papers Practiced</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-dark-bg">
                        <div className="text-2xl font-bold text-teal">78%</div>
                        <div className="text-xs text-text-secondary">Avg. Score</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-dark-bg">
                        <div className="text-2xl font-bold text-purple">12</div>
                        <div className="text-xs text-text-secondary">Day Streak</div>
                      </div>
                    </div>
                    
                    {/* Chart placeholder */}
                    <div className="h-32 rounded-lg bg-dark-bg p-4">
                      <div className="text-sm text-text-secondary mb-2">Performance Overview</div>
                      <div className="flex items-end justify-between h-20 space-x-2">
                        {[40, 65, 45, 80, 55, 70, 78].map((h, i) => (
                          <div 
                            key={i} 
                            className="flex-1 rounded-t bg-gradient-to-t from-purple to-purple/50 transition-all duration-500"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>
                    
                    {/* Recent Activity */}
                    <div className="space-y-2">
                      <div className="text-sm text-text-secondary">Recent Activity</div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-dark-bg">
                        <div className="flex items-center space-x-3">
                          <Calculator className="w-5 h-5 text-purple" />
                          <span className="text-sm">Calculus Practice</span>
                        </div>
                        <Badge className="bg-teal/20 text-teal">Completed</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-dark-bg">
                        <div className="flex items-center space-x-3">
                          <FlaskConical className="w-5 h-5 text-purple" />
                          <span className="text-sm">Chemistry Quiz</span>
                        </div>
                        <Badge className="bg-purple/20 text-purple">In Progress</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-text-secondary" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-teal/20 text-teal border-teal/30 mb-4">Features</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
              Everything You Need to Excel
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Powerful tools designed to help you practice smarter, track your progress, 
              and achieve your academic goals.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* AI Question Generation */}
            <Card className="lg:col-span-2 bg-dark-card border-dark-border card-hover group">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-purple/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Brain className="w-6 h-6 text-purple" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">AI Question Generation</h3>
                    <p className="text-text-secondary mb-4">
                      Upload your past exam papers and our AI analyzes them to generate 
                      unlimited practice questions that match the style and difficulty.
                    </p>
                    <div className="formula-container">
                      <BlockMath math="\\int_{0}^{\\infty} e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* LaTeX Support */}
            <Card className="bg-dark-card border-dark-border card-hover group">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-teal/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Atom className="w-6 h-6 text-teal" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Beautiful LaTeX Rendering</h3>
                <p className="text-text-secondary mb-4">
                  Perfect rendering of math formulas, chemical equations, and scientific notation.
                </p>
                <div className="formula-container text-sm">
                  <InlineMath math="E = mc^2" />
                  <span className="mx-2">|</span>
                  <InlineMath math="H_2O + CO_2" />
                </div>
              </CardContent>
            </Card>
            
            {/* Progress Tracking */}
            <Card className="bg-dark-card border-dark-border card-hover group">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-purple/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-6 h-6 text-purple" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Progress Tracking</h3>
                <p className="text-text-secondary mb-4">
                  Detailed analytics on your performance, strengths, and areas for improvement.
                </p>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 h-2 rounded-full bg-dark-bg overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-to-r from-purple to-teal rounded-full" />
                  </div>
                  <span className="text-sm font-medium">75%</span>
                </div>
              </CardContent>
            </Card>
            
            {/* Offline Practice */}
            <Card className="lg:col-span-2 bg-dark-card border-dark-border card-hover group">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-teal/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Download className="w-6 h-6 text-teal" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">Practice Anywhere, Anytime</h3>
                    <p className="text-text-secondary mb-4">
                      Download generated papers as PDFs to practice offline. Print them out 
                      for traditional pen-and-paper practice, then upload your answers for grading.
                    </p>
                    <div className="flex space-x-3">
                      <Button size="sm" variant="outline" className="btn-secondary">
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                      <Button size="sm" variant="outline" className="btn-secondary">
                        <Printer className="w-4 h-4 mr-2" />
                        Print
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 relative bg-gradient-to-b from-transparent to-dark-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-purple/20 text-purple border-purple/30 mb-4">How It Works</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
              Four Steps to Success
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Get started in minutes and transform your study sessions with AI-powered practice.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Upload,
                title: 'Upload Your Papers',
                description: 'Connect your Google Drive or upload PDFs directly. We support all common formats.',
                color: 'purple'
              },
              {
                icon: Brain,
                title: 'AI Analysis',
                description: 'Our AI processes your papers, understanding patterns, topics, and difficulty levels.',
                color: 'teal'
              },
              {
                icon: Zap,
                title: 'Generate Practice',
                description: 'Create unlimited custom practice papers tailored to your needs.',
                color: 'purple'
              },
              {
                icon: BarChart3,
                title: 'Track & Improve',
                description: 'Monitor your progress with detailed analytics and personalized insights.',
                color: 'teal'
              }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-dark-card border border-dark-border rounded-xl p-6 card-hover h-full">
                  <div className={`w-14 h-14 rounded-lg bg-${step.color}/20 flex items-center justify-center mb-4`}>
                    <step.icon className={`w-7 h-7 text-${step.color}`} />
                  </div>
                  <div className="text-sm text-text-secondary mb-2">Step {index + 1}</div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-text-secondary text-sm">{step.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-dark-border" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center">
            <Badge className="bg-teal/20 text-teal border-teal/30 mb-4">Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
              Loved by Students & Teachers
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              See what our community has to say about their experience with ExamPractice Pro.
            </p>
          </div>
        </div>
        
        {/* Marquee */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-bg to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-bg to-transparent z-10" />
          
          <div className="flex animate-marquee hover:pause">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <Card key={index} className="flex-shrink-0 w-[400px] mx-3 bg-dark-card/80 border-dark-border glass">
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-purple/40 mb-4" />
                  <p className="text-text-secondary mb-4">{testimonial.content}</p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple to-teal flex items-center justify-center">
                      <span className="text-sm font-medium">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="ml-3">
                      <div className="font-medium">{testimonial.name}</div>
                      <div className="text-sm text-text-secondary">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-purple/20 text-purple border-purple/30 mb-4">Pricing</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Choose the plan that works best for you. Upgrade or downgrade anytime.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <Card 
                key={plan.id} 
                className={`relative ${plan.highlighted ? 'border-purple scale-105 shadow-glow-lg' : 'border-dark-border'} bg-dark-card`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-purple text-white">Most Popular</Badge>
                  </div>
                )}
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">
                      {plan.price === 0 ? 'Free' : `$${plan.price}`}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-text-secondary">/{plan.period}</span>
                    )}
                  </div>
                  <p className="text-text-secondary text-sm mb-6">{plan.description}</p>
                  
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-sm">
                        <CheckCircle className="w-4 h-4 mr-2 text-teal flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full ${plan.highlighted ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 relative bg-gradient-to-b from-transparent to-dark-card/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-teal/20 text-teal border-teal/30 mb-4">FAQ</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-text-secondary">
              Got questions? We've got answers.
            </p>
          </div>
          
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-dark-card border border-dark-border rounded-lg px-6 data-[state=open]:border-purple/50"
              >
                <AccordionTrigger className="text-left hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-text-secondary pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple to-teal opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple/40 to-teal/40 animate-pulse" />
            
            <div className="relative p-12 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4">
                Ready to Transform Your Study Sessions?
              </h2>
              <p className="text-text-secondary mb-8 max-w-xl mx-auto">
                Join thousands of students who are already studying smarter with AI-powered practice.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="btn-primary text-lg px-8"
                  onClick={() => setShowPractice(true)}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Get Started for Free
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-purple flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">ExamPractice Pro</span>
              </div>
              <p className="text-text-secondary text-sm">
                AI-powered exam practice platform for students who want to excel.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><button onClick={() => setShowPractice(true)} className="hover:text-white transition-colors">Practice</button></li>
                <li><button onClick={() => setShowGenerate(true)} className="hover:text-white transition-colors">Generate Papers</button></li>
                <li><button onClick={() => scrollToSection('pricing')} className="hover:text-white transition-colors">Pricing</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-white transition-colors">How It Works</button></li>
                <li><button onClick={() => scrollToSection('faq')} className="hover:text-white transition-colors">FAQ</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <Separator className="bg-dark-border mb-8" />
          
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-text-secondary">
            <p>© 2024 ExamPractice Pro. All rights reserved.</p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <Globe className="w-4 h-4" />
              <span>Made with ❤️ for students worldwide</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Practice Dialog */}
      <Dialog open={showPractice} onOpenChange={setShowPractice}>
        <DialogContent className="max-w-4xl max-h-[90vh] bg-dark-card border-dark-border overflow-hidden">
          <PracticeInterface onClose={() => setShowPractice(false)} />
        </DialogContent>
      </Dialog>

      {/* Generate Paper Dialog */}
      <Dialog open={showGenerate} onOpenChange={setShowGenerate}>
        <DialogContent className="max-w-lg bg-dark-card border-dark-border">
          <GeneratePaperDialog onClose={() => setShowGenerate(false)} />
        </DialogContent>
      </Dialog>

      {/* Google Drive Connect Dialog */}
      <Dialog open={showDriveConnect} onOpenChange={setShowDriveConnect}>
        <DialogContent className="max-w-lg bg-dark-card border-dark-border">
          <DriveConnectDialog onClose={() => setShowDriveConnect(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Practice Interface Component
function PracticeInterface({ onClose }: { onClose: () => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [validatedAnswers, setValidatedAnswers] = useState<Record<string, boolean>>({});
  const paperRef = useRef<HTMLDivElement>(null);

  const questions = sampleQuestions;

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const validateAnswer = (questionId: string) => {
    const question = questions.find(q => q.id === questionId);
    const answer = answers[questionId];
    if (!question || !answer) return;

    const isCorrect = answer.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();
    setValidatedAnswers(prev => ({ ...prev, [questionId]: isCorrect }));
    
    toast[isCorrect ? 'success' : 'error'](
      isCorrect ? 'Correct! Well done!' : 'Incorrect. Try again!'
    );
  };

  const downloadPDF = async () => {
    if (!paperRef.current) return;
    
    try {
      const canvas = await html2canvas(paperRef.current, {
        scale: 2,
        backgroundColor: '#0F172A'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('practice-paper.pdf');
      
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      toast.error('Failed to download PDF');
    }
  };

  const printPaper = () => {
    window.print();
  };

  if (showResults) {
    const correctCount = Object.values(validatedAnswers).filter(v => v).length;
    const totalAnswered = Object.keys(validatedAnswers).length;
    
    return (
      <div className="p-6">
        <DialogHeader>
          <DialogTitle>Practice Results</DialogTitle>
        </DialogHeader>
        
        <div className="mt-6 text-center">
          <div className="text-5xl font-bold text-gradient mb-4">
            {correctCount}/{totalAnswered}
          </div>
          <p className="text-text-secondary mb-6">
            You got {correctCount} out of {totalAnswered} questions correct!
          </p>
          
          <div className="flex justify-center space-x-4">
            <Button onClick={() => {
              setShowResults(false);
              setAnswers({});
              setValidatedAnswers({});
              setCurrentQuestion(0);
            }} className="btn-primary">
              Practice Again
            </Button>
            <Button onClick={onClose} variant="outline" className="btn-secondary">
              Close
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <DialogHeader className="pb-4 border-b border-dark-border">
        <div className="flex items-center justify-between">
          <DialogTitle>Practice Paper</DialogTitle>
          <div className="flex items-center space-x-2 no-print">
            <Button size="sm" variant="outline" onClick={downloadPDF}>
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button size="sm" variant="outline" onClick={printPaper}>
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
          </div>
        </div>
      </DialogHeader>
      
      <ScrollArea className="flex-1 py-4">
        <div ref={paperRef} className="space-y-6 p-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold">Mathematics Practice Paper</h2>
            <p className="text-text-secondary">Time: 1 hour | Total Marks: {questions.reduce((acc, q) => acc + q.marks, 0)}</p>
          </div>
          
          {questions.map((question, index) => (
            <div key={question.id} className="question-card">
              <div className="flex items-start space-x-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-purple/20 flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <div className="mb-3">
                    <span className="text-xs text-text-secondary uppercase tracking-wider">{question.topic}</span>
                    <span className="text-xs text-text-secondary ml-2">[{question.marks} marks]</span>
                  </div>
                  
                  <div className="mb-4">
                    {question.latex ? (
                      <BlockMath math={question.latex} />
                    ) : (
                      <p className="text-lg">{question.question}</p>
                    )}
                  </div>
                  
                  {question.type === 'multiple-choice' && question.options && (
                    <div className="space-y-2 mb-4">
                      {question.options.map((option, optIndex) => (
                        <label 
                          key={optIndex}
                          className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
                            answers[question.id] === String(optIndex) 
                              ? 'border-purple bg-purple/10' 
                              : 'border-dark-border hover:border-purple/50'
                          }`}
                        >
                          <input
                            type="radio"
                            name={question.id}
                            value={optIndex}
                            checked={answers[question.id] === String(optIndex)}
                            onChange={(e) => handleAnswer(question.id, e.target.value)}
                            className="mr-3"
                          />
                          <InlineMath math={option} />
                        </label>
                      ))}
                    </div>
                  )}
                  
                  {question.type !== 'multiple-choice' && (
                    <input
                      type="text"
                      placeholder="Enter your answer..."
                      value={answers[question.id] || ''}
                      onChange={(e) => handleAnswer(question.id, e.target.value)}
                      className={`answer-input ${
                        validatedAnswers[question.id] === true ? 'correct' :
                        validatedAnswers[question.id] === false ? 'incorrect' : ''
                      }`}
                    />
                  )}
                  
                  {validatedAnswers[question.id] !== undefined && question.explanation && (
                    <div className={`mt-4 p-4 rounded-lg ${
                      validatedAnswers[question.id] ? 'bg-teal/10 border border-teal/30' : 'bg-red-500/10 border border-red-500/30'
                    }`}>
                      <div className="font-medium mb-2">
                        {validatedAnswers[question.id] ? 'Correct!' : 'Incorrect'}
                      </div>
                      <div className="text-sm text-text-secondary">
                        <strong>Explanation:</strong>
                        <InlineMath math={question.explanation} />
                      </div>
                    </div>
                  )}
                  
                  <div className="mt-4 no-print">
                    <Button 
                      size="sm" 
                      onClick={() => validateAnswer(question.id)}
                      disabled={!answers[question.id]}
                      className="btn-primary"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Check Answer
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      
      <div className="pt-4 border-t border-dark-border flex justify-between items-center no-print">
        <div className="text-sm text-text-secondary">
          Question {currentQuestion + 1} of {questions.length}
        </div>
        <div className="space-x-3">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="btn-secondary"
          >
            Close
          </Button>
          <Button 
            onClick={() => setShowResults(true)}
            className="btn-primary"
          >
            Finish Practice
          </Button>
        </div>
      </div>
    </div>
  );
}

// Generate Paper Dialog Component
function GeneratePaperDialog({ onClose }: { onClose: () => void }) {
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [questionCount, setQuestionCount] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success('Practice paper generated successfully!');
    setIsGenerating(false);
    onClose();
  };

  return (
    <div className="p-6">
      <DialogHeader>
        <DialogTitle className="flex items-center">
          <Sparkles className="w-5 h-5 mr-2 text-purple" />
          Generate Practice Paper
        </DialogTitle>
      </DialogHeader>
      
      <div className="space-y-4 mt-4">
        <div>
          <label className="block text-sm font-medium mb-2">Subject</label>
          <select 
            value={subject} 
            onChange={(e) => setSubject(e.target.value)}
            className="input-dark w-full"
          >
            <option value="">Select a subject</option>
            <option value="mathematics">Mathematics</option>
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
            <option value="biology">Biology</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Topic (Optional)</label>
          <input 
            type="text" 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Calculus, Organic Chemistry"
            className="input-dark w-full"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Difficulty</label>
          <div className="flex space-x-2">
            {['easy', 'medium', 'hard'].map((level) => (
              <button
                key={level}
                onClick={() => setDifficulty(level)}
                className={`flex-1 py-2 px-4 rounded-lg border capitalize transition-all ${
                  difficulty === level 
                    ? 'border-purple bg-purple/20 text-purple' 
                    : 'border-dark-border text-text-secondary hover:border-purple/50'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">
            Number of Questions: {questionCount}
          </label>
          <input 
            type="range" 
            min="5" 
            max="50" 
            value={questionCount}
            onChange={(e) => setQuestionCount(Number(e.target.value))}
            className="w-full accent-purple"
          />
          <div className="flex justify-between text-xs text-text-secondary">
            <span>5</span>
            <span>50</span>
          </div>
        </div>
        
        <div className="pt-4">
          <Button 
            onClick={handleGenerate}
            disabled={!subject || isGenerating}
            className="w-full btn-primary"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Paper
              </>
            )}
          </Button>
        </div>
        
        <p className="text-xs text-text-secondary text-center">
          <Lock className="w-3 h-3 inline mr-1" />
          Your data is secure and never used to train AI models
        </p>
      </div>
    </div>
  );
}

// Google Drive Connect Dialog
function DriveConnectDialog({ onClose }: { onClose: () => void }) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    
    // Simulate OAuth connection
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsConnecting(false);
    setIsConnected(true);
    toast.success('Google Drive connected successfully!');
  };

  if (isConnected) {
    return (
      <div className="p-6">
        <DialogHeader>
          <DialogTitle>Google Drive Connected</DialogTitle>
        </DialogHeader>
        
        <div className="mt-4 space-y-4">
          <div className="flex items-center p-4 bg-teal/10 border border-teal/30 rounded-lg">
            <CheckCircle className="w-5 h-5 text-teal mr-3" />
            <div>
              <div className="font-medium">Connected to Google Drive</div>
              <div className="text-sm text-text-secondary">/Exam Papers/2024</div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-sm font-medium">Found Papers:</div>
            <div className="space-y-2">
              {['Physics_Final_2023.pdf', 'Chemistry_Midterm.pdf', 'Math_Calculus_Quiz.pdf'].map((file, i) => (
                <div key={i} className="flex items-center p-3 rounded-lg bg-dark-bg">
                  <FileText className="w-4 h-4 mr-3 text-purple" />
                  <span className="text-sm">{file}</span>
                </div>
              ))}
            </div>
          </div>
          
          <Button onClick={onClose} className="w-full btn-primary">
            Start Practicing
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <DialogHeader>
        <DialogTitle>Connect Google Drive</DialogTitle>
      </DialogHeader>
      
      <div className="mt-4 space-y-4">
        <p className="text-text-secondary">
          Connect your Google Drive to import exam papers and sync your practice sessions across devices.
        </p>
        
        <div className="p-4 rounded-lg bg-dark-bg border border-dark-border">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Upload className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <div className="font-medium">Google Drive</div>
              <div className="text-sm text-text-secondary">Import exam papers</div>
            </div>
          </div>
          
          <ul className="text-sm text-text-secondary space-y-1 ml-13">
            <li className="flex items-center">
              <CheckCircle className="w-3 h-3 mr-2 text-teal" />
              Access PDF files from your Drive
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-3 h-3 mr-2 text-teal" />
              Auto-sync across devices
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-3 h-3 mr-2 text-teal" />
              Secure, read-only access
            </li>
          </ul>
        </div>
        
        <Button 
          onClick={handleConnect}
          disabled={isConnecting}
          className="w-full btn-primary"
        >
          {isConnecting ? (
            <>
              <div className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Connecting...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Connect Google Drive
            </>
          )}
        </Button>
        
        <p className="text-xs text-text-secondary text-center">
          We only request read access to files you select. Your data remains private.
        </p>
      </div>
    </div>
  );
}

export default App;
