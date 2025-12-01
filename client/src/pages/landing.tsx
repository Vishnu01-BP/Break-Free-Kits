import { lazy, Suspense, useMemo, useEffect } from 'react';
import { initPerformanceOptimizations } from '@/utils/performance';
import { 
  Heart, 
  Shield, 
  Clock, 
  Download, 
  Lock, 
  CheckCircle, 
  Star, 
  BookOpen, 
  Edit, 
  LifeBuoy,
  TrendingUp,
  AlertTriangle,
  VenetianMask,
  BatteryFull,
  HeartHandshake,
  Mail,
  Users,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { handleCTAClick, trackViewContent, initFacebookPixel } from '@/components/FacebookPixel';

// Lazy load non-critical components for better performance
const CountdownTimer = lazy(() => import('@/components/CountdownTimer'));
const StickyButton = lazy(() => import('@/components/StickyButton'));
const FAQ = lazy(() => import('@/components/FAQ'));

// Component fallback for lazy loading
const ComponentFallback = () => (
  <div className="flex justify-center items-center py-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
  </div>
);

export default function LandingPage() {
  // Initialize performance optimizations and Facebook Pixel tracking
  useEffect(() => {
    initPerformanceOptimizations();
    
    // Track ViewContent after page loads
    const timer = setTimeout(() => {
      trackViewContent();
    }, 3000); // Track after 3 seconds to indicate engagement
    
    // Track scroll engagement
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      if (scrollPercent > 50) {
        trackViewContent();
        window.removeEventListener('scroll', handleScroll);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Memoize static data for better performance
  const testimonials = useMemo(() => [
    {
      name: "Sarah M.",
      text: "This kit changed everything. I went from constant anxiety to feeling secure in my relationship within weeks.",
      rating: 5
    },
    {
      name: "Michael R.", 
      text: "Finally found tools that actually work. My partner and I are closer than ever.",
      rating: 5
    },
    {
      name: "Jessica L.",
      text: "The emergency toolkit alone was worth the entire price. It's my lifeline during difficult moments.",
      rating: 5
    }
  ], []);

  const bundleItems = useMemo(() => [
    {
      icon: BookOpen,
      title: "Complete Healing Guide",
      description: "120-page comprehensive guide with proven strategies"
    },
    {
      icon: Edit,
      title: "Self-Reflection Journal",
      description: "Guided prompts to identify and transform patterns"
    },
    {
      icon: HeartHandshake,
      title: "Daily Affirmations",
      description: "Powerful statements to rewire your mindset"
    },
    {
      icon: TrendingUp,
      title: "Practical Exercises",
      description: "Step-by-step activities for real transformation"
    },
    {
      icon: LifeBuoy,
      title: "Emergency Toolkit",
      description: "Crisis management strategies for overwhelming moments"
    },
    {
      icon: Star,
      title: "Progress Tracker",
      description: "Monitor your healing journey with structured assessments"
    }
  ], []);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased">
      <Suspense fallback={<ComponentFallback />}>
        <StickyButton />
      </Suspense>
      
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 md:py-4">
            <div className="flex items-center">
              <div className="bg-blue-500 text-white rounded-lg p-2 mr-2 md:mr-3">
                <Heart className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <span className="text-lg md:text-xl font-bold text-gray-900">BreakFreeKits</span>
            </div>
            <div className="flex md:hidden">
              <a href="mailto:breakfreekits@gmail.com" className="text-blue-500 hover:text-blue-700 text-sm font-medium mobile-touch-target flex items-center justify-center p-2 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-sm text-gray-600">Need help? </span>
              <a href="mailto:breakfreekits@gmail.com" className="text-blue-500 hover:text-blue-700 text-sm font-medium flex items-center">
                <Mail className="w-4 h-4 mr-1" />
                breakfreekits@gmail.com
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="gradient-hero pt-6 pb-12 md:pt-8 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="animate-fade-in-left">
              <div className="mb-6">
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 mb-4 text-xs md:text-sm animate-scale-in animate-delay-200">
                  <Shield className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                  Evidence-Based Healing
                </Badge>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4 md:mb-6 animate-fade-in-up animate-delay-300">
                  Stop <span className="text-red-500">Anxious Attachment</span> From Destroying Your Relationships
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8 leading-relaxed mobile-text-readable animate-fade-in-up animate-delay-400">
                  Break free from the cycle of fear, overthinking, and emotional turmoil. Get the complete healing toolkit that thousands have used to create secure, lasting connections.
                </p>
              </div>
              
              <div className="flex flex-col gap-4 mb-6 md:mb-8 animate-fade-in-up animate-delay-500">
                <Button 
                  onClick={handleCTAClick}
                  className="mobile-button bg-red-500 hover:bg-red-600 text-white shadow-lg w-full sm:w-auto animate-pulse-subtle"
                >
                  <Heart className="w-5 h-5" />
                  Start Healing Now - Only $29
                </Button>
                <div className="flex items-center justify-center sm:justify-start text-gray-600">
                  <Clock className="w-4 h-4 mr-2 text-red-500" />
                  <span className="text-sm mobile-text-readable">Instant access • 30-day guarantee</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-3 sm:space-y-0 text-sm text-gray-600 animate-fade-in-up animate-delay-600">
                <div className="flex items-center justify-center sm:justify-start">
                  <div className="flex -space-x-2 mr-3">
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-blue-500 rounded-full border-2 border-white animate-scale-in animate-delay-600 flex items-center justify-center text-white text-xs font-semibold">MK</div>
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-green-500 rounded-full border-2 border-white animate-scale-in animate-delay-700 flex items-center justify-center text-white text-xs font-semibold">TR</div>
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-purple-500 rounded-full border-2 border-white animate-scale-in animate-delay-800 flex items-center justify-center text-white text-xs font-semibold">AL</div>
                  </div>
                  <span className="mobile-text-readable">1,247+ customers</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start">
                  <div className="flex text-yellow-400 mr-2">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current opacity-60" />
                  </div>
                  <span className="mobile-text-readable">4.6/5 (284 reviews)</span>
                </div>
              </div>
            </div>

            <div className="relative animate-fade-in-right animate-delay-300">
              <picture>
                <source srcSet="/bundle-image.webp" type="image/webp" />
                <img 
                  src="/bundle-image-optimized.png"
                  alt="Complete Anxious Attachment Healing Kit showing all 6 digital resources including main healing guide, journal prompts, affirmations, exercises, emergency toolkit and progress tracking materials" 
                  className="rounded-2xl shadow-2xl w-full h-auto animate-float"
                  loading="eager"
                  decoding="async"
                  width="800"
                  height="600"
                />
              </picture>
              
              <Card className="absolute -bottom-6 -left-6 shadow-lg border border-gray-100 animate-slide-in-up animate-delay-500">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-6 h-6 text-green-500" />
                    <div>
                      <div className="font-semibold text-sm">30-Day Guarantee</div>
                      <div className="text-xs text-gray-600">Risk-free healing</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="absolute -top-6 -right-6 bg-red-500 text-white shadow-lg animate-scale-in animate-delay-400">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="font-bold text-lg">$29</div>
                    <div className="text-xs opacity-90">vs $500+ therapy</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Agitation Section */}
      <section className="py-20 bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-red-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-pink-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-6 py-3 rounded-full text-sm font-semibold mb-6 animate-fade-in-up">
              <AlertTriangle className="w-4 h-4" />
              Sound Familiar?
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight animate-fade-in-up animate-delay-100">
              The Hidden Pain of
              <br />
              <span className="bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                Anxious Attachment
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed animate-fade-in-up animate-delay-200">
              If you recognize yourself in these patterns, you're not alone. Millions struggle with the same cycle of fear, overthinking, and relationship sabotage.
            </p>
          </div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Problem 1 */}
            <div className="bg-white rounded-3xl shadow-2xl border border-red-100 overflow-hidden hover:shadow-3xl transition-all duration-500 animate-fade-in-up animate-delay-300 group">
              <div className="bg-gradient-to-br from-red-500 to-red-600 p-8 text-white relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <AlertTriangle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Racing Mind & Overthinking</h3>
                  <div className="h-1 w-16 bg-white/30 rounded-full"></div>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Your brain never stops analyzing. Every delayed response, every slight change in tone, every look becomes evidence that they're pulling away. You replay conversations endlessly, searching for hidden meanings.
                </p>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <p className="text-gray-600 italic">"Why haven't they texted back? What did I do wrong this time?"</p>
                </div>
              </div>
            </div>

            {/* Problem 2 */}
            <div className="bg-white rounded-3xl shadow-2xl border border-red-100 overflow-hidden hover:shadow-3xl transition-all duration-500 animate-fade-in-up animate-delay-400 group">
              <div className="bg-gradient-to-br from-pink-500 to-pink-600 p-8 text-white relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <HeartHandshake className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Suffocating Your Relationships</h3>
                  <div className="h-1 w-16 bg-white/30 rounded-full"></div>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  The constant need for reassurance pushes people away. You cling tighter when they need space, creating the very abandonment you fear most. Love becomes exhausting for both of you.
                </p>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mt-2"></div>
                  <p className="text-gray-600 italic">"I love you so much it hurts. Why can't you see that?"</p>
                </div>
              </div>
            </div>

            {/* Problem 3 */}
            <div className="bg-white rounded-3xl shadow-2xl border border-red-100 overflow-hidden hover:shadow-3xl transition-all duration-500 animate-fade-in-up animate-delay-500 group">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-8 text-white relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <VenetianMask className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Identity Completely Lost</h3>
                  <div className="h-1 w-16 bg-white/30 rounded-full"></div>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  You've become a chameleon, shifting your personality to please others. Your own needs, dreams, and boundaries have disappeared. You don't even remember who you are anymore.
                </p>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                  <p className="text-gray-600 italic">"I'll be whoever you need me to be, just don't leave."</p>
                </div>
              </div>
            </div>

            {/* Problem 4 */}
            <div className="bg-white rounded-3xl shadow-2xl border border-red-100 overflow-hidden hover:shadow-3xl transition-all duration-500 animate-fade-in-up animate-delay-600 group">
              <div className="bg-gradient-to-br from-orange-500 to-red-500 p-8 text-white relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <BatteryFull className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Completely Emotionally Drained</h3>
                  <div className="h-1 w-16 bg-white/30 rounded-full"></div>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Living in constant fear is exhausting. The highs and lows, the panic attacks, the sleepless nights analyzing every interaction. You're running on empty, wondering if this is all life has to offer.
                </p>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                  <p className="text-gray-600 italic">"I'm so tired of feeling this way. When will it end?"</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Call to Action */}
          <div className="text-center animate-fade-in-up animate-delay-700">
            <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-4xl mx-auto border border-gray-100">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                This Cycle <span className="text-red-500">Ends Today</span>
              </h3>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                You don't have to stay trapped in these patterns. Thousands have broken free from anxious attachment and found the secure, loving relationships they deserve. <span className="font-semibold text-gray-900">Your healing journey starts right now.</span>
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">MK</div>
                  <div className="w-10 h-10 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">TR</div>
                  <div className="w-10 h-10 bg-purple-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">AL</div>
                  <div className="w-10 h-10 bg-orange-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">+1K</div>
                </div>
                <p className="text-gray-600 font-medium">Join 1,247+ people who've already started healing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside the Kit Section */}
      <section className="py-24 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 bg-indigo-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-purple-400 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-pink-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold mb-8 animate-fade-in-up shadow-lg">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              Complete Digital Healing Kit
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight animate-fade-in-up animate-delay-100">
              Everything You Need to
              <br />
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Transform Your Life
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed animate-fade-in-up animate-delay-200">
              Six professionally crafted resources designed by attachment specialists. Evidence-based approaches including CBT, EFT, and mindfulness techniques.
            </p>
          </div>

          {/* Main Products - Two Featured Cards */}
          <div className="grid lg:grid-cols-2 gap-10 mb-16">
            {/* Product 1 - Main Healing Guide */}
            <div className="bg-white rounded-4xl shadow-2xl border border-indigo-100 overflow-hidden hover:shadow-3xl transition-all duration-700 animate-fade-in-up animate-delay-300 group">
              <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 p-10 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16"></div>
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                    <BookOpen className="w-10 h-10 text-white" />
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-3xl font-bold">Main Healing Guide</h3>
                    <div className="bg-yellow-400 text-indigo-900 px-3 py-1 rounded-full text-sm font-bold">
                      Core Resource
                    </div>
                  </div>
                  <p className="text-indigo-100 text-xl mb-6">Complete foundational PDF manual</p>
                  <div className="flex items-center gap-2 text-indigo-200">
                    <div className="w-2 h-2 bg-indigo-300 rounded-full"></div>
                    <span className="text-sm">Evidence-based healing strategies</span>
                  </div>
                </div>
              </div>
              <div className="p-10">
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Understanding Anxious Attachment</h4>
                      <p className="text-gray-600">Learn the origins and recognize your personal patterns and triggers</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Self-Awareness Building</h4>
                      <p className="text-gray-600">Develop emotional regulation and mindfulness techniques</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Practical Exercises</h4>
                      <p className="text-gray-600">Step-by-step healing strategies with actionable techniques</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product 2 - Journal Prompts */}
            <div className="bg-white rounded-4xl shadow-2xl border border-emerald-100 overflow-hidden hover:shadow-3xl transition-all duration-700 animate-fade-in-up animate-delay-400 group">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 p-10 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16"></div>
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                    <Edit className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold mb-2">Daily Journal Prompts</h3>
                  <p className="text-emerald-100 text-xl mb-6">Therapeutic workbook with 30 prompts</p>
                  <div className="flex items-center gap-2 text-emerald-200">
                    <div className="w-2 h-2 bg-emerald-300 rounded-full"></div>
                    <span className="text-sm">5 healing categories + weekly templates</span>
                  </div>
                </div>
              </div>
              <div className="p-10">
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Thoughtful Prompts Across 5 Categories</h4>
                      <p className="text-gray-600">Structured questions to guide deep self-reflection</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Weekly Reflection Templates</h4>
                      <p className="text-gray-600">Guidelines for effective journaling and growth tracking</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Personal Insights Space</h4>
                      <p className="text-gray-600">Dedicated areas for tracking your personal growth journey</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* Product 3 - Affirmations */}
            <div className="bg-white rounded-3xl shadow-xl border border-red-100 overflow-hidden hover:shadow-2xl transition-all duration-500 animate-fade-in-up animate-delay-500 group">
              <div className="bg-gradient-to-br from-red-500 to-pink-600 p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Heart className="w-7 h-7 text-white animate-pulse" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Affirmations & Mantras</h3>
                  <p className="text-red-100 text-sm">50 powerful affirmations</p>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Beautiful printable card format</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Emergency crisis mantras</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Personal affirmation guidance</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Product 4 - Exercises */}
            <div className="bg-white rounded-3xl shadow-xl border border-purple-100 overflow-hidden hover:shadow-2xl transition-all duration-500 animate-fade-in-up animate-delay-600 group">
              <div className="bg-gradient-to-br from-purple-500 to-purple-700 p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Practical Exercises</h3>
                  <p className="text-purple-100 text-sm">6 interactive worksheets</p>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Trigger mapping & self-soothing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Communication practice tools</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Completion certificate included</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Product 5 - Emergency Kit */}
            <div className="bg-white rounded-3xl shadow-xl border border-orange-100 overflow-hidden hover:shadow-2xl transition-all duration-500 animate-fade-in-up animate-delay-700 group">
              <div className="bg-gradient-to-br from-orange-500 to-red-600 p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <LifeBuoy className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Emergency Toolkit</h3>
                  <p className="text-orange-100 text-sm">Crisis intervention guide</p>
                  <div className="bg-yellow-400 text-orange-900 px-2 py-1 rounded-full text-xs font-bold mt-3 inline-block">
                    Instant Relief
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Breathing & grounding exercises</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Self-soothing strategies</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Personal emergency action plan</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Product 6 - Progress Tracking */}
            <div className="bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden hover:shadow-2xl transition-all duration-500 animate-fade-in-up animate-delay-800 group">
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Progress Tracking</h3>
                  <p className="text-blue-100 text-sm">Excel spreadsheet templates</p>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Daily mood & anxiety tracker</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Goal setting & action plans</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700 font-medium">Monthly relationship check-ins</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="bg-white rounded-4xl shadow-2xl border border-gray-100 p-10 mb-16 animate-fade-in-up animate-delay-900">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Why This Kit Works</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Evidence-Based</h4>
                <p className="text-sm text-gray-600">Grounded in attachment theory, CBT, EFT, and mindfulness approaches</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <Download className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Immediately Usable</h4>
                <p className="text-sm text-gray-600">All files open in standard programs - no special software required</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Professionally Designed</h4>
                <p className="text-sm text-gray-600">Consistent branding with calming colors and clear typography</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Complete System</h4>
                <p className="text-sm text-gray-600">Covers understanding, daily practice, crisis management, and progress tracking</p>
              </div>
            </div>
          </div>

          {/* How to Use Guide */}
          <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-4xl p-10 animate-fade-in-up animate-delay-1000">
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Your 6-Step Healing Journey</h3>
              <p className="text-xl text-gray-600">Follow this proven path to transform your relationships</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4">1</div>
                <h4 className="font-semibold text-gray-900 mb-2">Start with the Main Guide</h4>
                <p className="text-sm text-gray-600">Understand your attachment patterns and triggers</p>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4">2</div>
                <h4 className="font-semibold text-gray-900 mb-2">Use Daily Journal Prompts</h4>
                <p className="text-sm text-gray-600">Regular self-reflection for deeper awareness</p>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4">3</div>
                <h4 className="font-semibold text-gray-900 mb-2">Practice Affirmations</h4>
                <p className="text-sm text-gray-600">Rewire negative thought patterns daily</p>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4">4</div>
                <h4 className="font-semibold text-gray-900 mb-2">Work Through Exercises</h4>
                <p className="text-sm text-gray-600">Build practical skills with interactive worksheets</p>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4">5</div>
                <h4 className="font-semibold text-gray-900 mb-2">Keep Emergency Kit Ready</h4>
                <p className="text-sm text-gray-600">Access crisis support during overwhelming moments</p>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4">6</div>
                <h4 className="font-semibold text-gray-900 mb-2">Track Your Progress</h4>
                <p className="text-sm text-gray-600">Monitor growth with comprehensive tracking templates</p>
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center mt-12 md:mt-16 animate-fade-in-up animate-delay-1100">
            <div className="bg-white rounded-3xl md:rounded-4xl shadow-2xl p-6 sm:p-8 md:p-12 max-w-3xl mx-auto border border-gray-100">
              <div className="mb-6 md:mb-8">
                <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-3 md:mb-4">$29</div>
                <div className="text-gray-600 text-lg sm:text-xl">
                  <div className="block sm:inline">
                    <span className="line-through">Individual Value: $405</span>
                  </div>
                  <div className="block sm:inline sm:ml-3 mt-1 sm:mt-0">
                    <span className="text-red-500 font-bold text-xl sm:text-2xl">Save $376!</span>
                  </div>
                </div>
                <p className="text-gray-500 mt-2 text-sm sm:text-base">Compare: Single therapy session costs $100-150+</p>
              </div>
              
              <Button 
                onClick={handleCTAClick}
                className="mobile-button w-full bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 hover:from-indigo-600 hover:via-purple-700 hover:to-pink-700 text-white font-bold text-lg sm:text-xl md:text-2xl py-6 sm:py-7 md:py-8 px-6 rounded-2xl md:rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 mb-6 md:mb-8"
              >
                <Download className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 mr-3 md:mr-4" />
                <span className="leading-tight">Get Your Complete Healing Kit Now</span>
              </Button>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 text-sm text-gray-600">
                <div className="flex items-center justify-center sm:justify-start gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                  </div>
                  <span className="font-medium text-center sm:text-left">Secure Payment</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Download className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  </div>
                  <span className="font-medium text-center sm:text-left">Instant Download</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                  </div>
                  <span className="font-medium text-center sm:text-left">30-Day Money-Back Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Customer Stories
            </h2>
            <p className="text-xl text-gray-600">
              What people are saying about their experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Testimonial 1 */}
            <Card className="bg-blue-50 border border-blue-100">
              <CardContent className="p-8">
                <div className="flex text-yellow-400 mb-4">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-gray-700 italic mb-6 leading-relaxed">
                  "I was skeptical at first, but the journal prompts really helped me see my patterns clearly. The emergency toolkit has been a lifesaver during overwhelming moments. Worth every penny."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                    SM
                  </div>
                  <div>
                    <div className="font-semibold">Sarah M.</div>
                    <div className="text-sm text-gray-600">Verified Purchase</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 2 */}
            <Card className="bg-green-50 border border-green-100">
              <CardContent className="p-8">
                <div className="flex text-yellow-400 mb-4">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 stroke-current fill-none" />
                </div>
                <p className="text-gray-700 italic mb-6 leading-relaxed">
                  "The exercises helped me understand why I act the way I do in relationships. It's practical and easy to follow. I've seen real changes in how I handle conflict with my partner."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                    DT
                  </div>
                  <div>
                    <div className="font-semibold">David T.</div>
                    <div className="text-sm text-gray-600">Verified Purchase</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 3 */}
            <Card className="bg-purple-50 border border-purple-100">
              <CardContent className="p-8">
                <div className="flex text-yellow-400 mb-4">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-gray-700 italic mb-6 leading-relaxed">
                  "The progress tracker keeps me motivated to work on myself. The affirmations feel genuine, not cheesy like other self-help stuff. It's helping me build better habits."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                    JL
                  </div>
                  <div>
                    <div className="font-semibold">Jessica L.</div>
                    <div className="text-sm text-gray-600">Verified Purchase</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Trust Indicators */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gray-50 border-b border-gray-100 px-8 py-6">
              <h3 className="text-xl font-bold text-gray-800 text-center">Why Customers Trust Us</h3>
            </div>
            <div className="px-8 py-10">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">1,247</div>
                  <div className="text-sm text-gray-600 font-medium">Customers Served</div>
                  <div className="text-xs text-gray-400 mt-1">Since 2023</div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <span className="text-3xl font-bold text-gray-900">4.6</span>
                    <div className="ml-2 flex">
                      {[1,2,3,4,5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-4 h-4 ${star <= 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Average Rating</div>
                  <div className="text-xs text-gray-400 mt-1">From 284 reviews</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">89%</div>
                  <div className="text-sm text-gray-600 font-medium">Success Rate</div>
                  <div className="text-xs text-gray-400 mt-1">Report improvement</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">30</div>
                  <div className="text-sm text-gray-600 font-medium">Day Guarantee</div>
                  <div className="text-xs text-gray-400 mt-1">Money-back promise</div>
                </div>
              </div>
              
              <div className="mt-10 pt-8 border-t border-gray-100">
                <div className="flex flex-wrap items-center justify-center gap-8">
                  <div className="flex items-center gap-2 text-gray-600">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Lock className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-sm font-medium">SSL Secured</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Shield className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-sm font-medium">Money-Back Guarantee</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Download className="w-4 h-4 text-purple-600" />
                    </div>
                    <span className="text-sm font-medium">Instant Download</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Stack & Pricing */}
      <section className="py-16 gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Everything You Need for Just $29
            </h2>
            <p className="text-xl text-gray-600">
              Compare: Individual therapy sessions typically cost $100-150+ each
            </p>
          </div>

          <Card className="shadow-2xl overflow-hidden">
            <div className="bg-red-500 text-white text-center py-6">
              <h3 className="text-2xl font-bold">Complete Healing Kit</h3>
              <p className="text-red-100 mt-2">Everything you need to transform your relationships</p>
            </div>

            <CardContent className="p-8">
              <div className="space-y-6 mb-8">
                <div className="flex justify-between items-center py-4 border-b border-gray-100">
                  <div className="flex items-center">
                    <BookOpen className="w-6 h-6 text-blue-500 mr-4" />
                    <div>
                      <div className="font-semibold">Main Healing Guide (PDF)</div>
                      <div className="text-sm text-gray-600">Complete attachment healing manual</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-400 line-through">$97</div>
                    <div className="font-bold text-green-500">Included</div>
                  </div>
                </div>

                <div className="flex justify-between items-center py-4 border-b border-gray-100">
                  <div className="flex items-center">
                    <Edit className="w-6 h-6 text-green-500 mr-4" />
                    <div>
                      <div className="font-semibold">Daily Journal Prompts (PDF)</div>
                      <div className="text-sm text-gray-600">30 therapeutic prompts & templates</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-400 line-through">$47</div>
                    <div className="font-bold text-green-500">Included</div>
                  </div>
                </div>

                <div className="flex justify-between items-center py-4 border-b border-gray-100">
                  <div className="flex items-center">
                    <Heart className="w-6 h-6 text-red-500 mr-4" />
                    <div>
                      <div className="font-semibold">Affirmations & Mantras (PDF)</div>
                      <div className="text-sm text-gray-600">50 healing affirmations + emergency mantras</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-400 line-through">$37</div>
                    <div className="font-bold text-green-500">Included</div>
                  </div>
                </div>

                <div className="flex justify-between items-center py-4 border-b border-gray-100">
                  <div className="flex items-center">
                    <Users className="w-6 h-6 text-purple-500 mr-4" />
                    <div>
                      <div className="font-semibold">Practical Exercises (PDF)</div>
                      <div className="text-sm text-gray-600">6 interactive worksheets + certificate</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-400 line-through">$67</div>
                    <div className="font-bold text-green-500">Included</div>
                  </div>
                </div>

                <div className="flex justify-between items-center py-4 border-b border-gray-100">
                  <div className="flex items-center">
                    <LifeBuoy className="w-6 h-6 text-red-600 mr-4" />
                    <div>
                      <div className="font-semibold">Emergency Toolkit (PDF)</div>
                      <div className="text-sm text-gray-600">Crisis intervention & action plan</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-400 line-through">$57</div>
                    <div className="font-bold text-green-500">Included</div>
                  </div>
                </div>

                <div className="flex justify-between items-center py-4 border-b border-gray-100">
                  <div className="flex items-center">
                    <TrendingUp className="w-6 h-6 text-indigo-500 mr-4" />
                    <div>
                      <div className="font-semibold">Progress Tracking (XLSX)</div>
                      <div className="text-sm text-gray-600">Comprehensive tracking templates</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-400 line-through">$47</div>
                    <div className="font-bold text-green-500">Included</div>
                  </div>
                </div>
              </div>

              <Card className="bg-gray-50 mb-8">
                <CardContent className="p-6">
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total Value:</span>
                    <div>
                      <span className="text-gray-400 line-through mr-4">$352</span>
                      <span className="text-red-500 text-3xl">$29</span>
                    </div>
                  </div>
                  <div className="text-center mt-4">
                    <Badge className="bg-red-500 text-white px-4 py-2 text-sm font-semibold">
                      Save $323 Today!
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <div className="text-center">
                <Button 
                  onClick={handleCTAClick}
                  className="mobile-button w-full bg-red-500 hover:bg-red-600 text-white shadow-lg mb-4 text-xl font-bold"
                >
                  <Heart className="w-5 h-5" />
                  Start Your Healing Journey - $29
                </Button>
                
                <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Lock className="w-4 h-4 text-green-500 mr-2" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center">
                    <Download className="w-4 h-4 text-blue-500 mr-2" />
                    <span>Instant Download</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="w-4 h-4 text-green-500 mr-2" />
                    <span>30-Day Guarantee</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Urgency & Scarcity */}
      <section className="py-20 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-red-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-orange-400 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-yellow-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          {/* Header */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-600 text-white px-6 py-3 rounded-full font-bold mb-8 animate-pulse shadow-lg">
              <AlertTriangle className="w-5 h-5" />
              Limited Time Offer
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight animate-fade-in-up">
              Don't Miss This
              <br />
              <span className="bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">
                Special Pricing
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animate-delay-100">
              This $29 introductory price is ending soon. After that, the kit returns to its regular $97 price.
            </p>
          </div>

          {/* Countdown Timer Card */}
          <div className="bg-white rounded-4xl shadow-2xl border border-red-100 p-8 md:p-12 mb-12 animate-fade-in-up animate-delay-200">
            <div className="mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-10 h-10 text-white animate-pulse" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Price Increases In:</h3>
            </div>
            
            <Suspense fallback={<ComponentFallback />}>
              <CountdownTimer />
            </Suspense>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border border-red-200">
              <div className="text-center">
                <p className="text-lg font-semibold text-gray-900 mb-2">After The Timer Ends:</p>
                <div className="flex items-center justify-center gap-4 text-lg">
                  <span className="text-gray-500">Current Price:</span>
                  <span className="text-3xl font-bold text-red-600">$29</span>
                  <ArrowRight className="w-6 h-6 text-gray-400" />
                  <span className="text-gray-500">Regular Price:</span>
                  <span className="text-3xl font-bold text-gray-900">$97</span>
                </div>
                <p className="text-red-600 font-semibold mt-2">You'll save $68 by acting now!</p>
              </div>
            </div>
          </div>

          {/* Social Proof & Recent Activity */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Recent Purchases */}
            <div className="bg-white rounded-3xl shadow-xl border border-orange-100 p-8 animate-fade-in-up animate-delay-300">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-white text-sm font-bold">LM</div>
                  <div className="w-10 h-10 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-white text-sm font-bold">KC</div>
                  <div className="w-10 h-10 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-white text-sm font-bold">NP</div>
                  <div className="w-10 h-10 bg-purple-500 rounded-full border-2 border-white flex items-center justify-center text-white text-sm font-bold">SJ</div>
                  <div className="w-10 h-10 bg-orange-500 rounded-full border-2 border-white flex items-center justify-center text-white text-sm font-bold">+19</div>
                </div>
              </div>
              <p className="text-gray-700 font-medium">
                <span className="text-2xl font-bold text-green-600">23 people</span>
                <br />
                purchased in the last 24 hours
              </p>
            </div>

            {/* Stock/Urgency */}
            <div className="bg-white rounded-3xl shadow-xl border border-yellow-100 p-8 animate-fade-in-up animate-delay-400">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="w-8 h-8 text-white animate-pulse" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Limited Availability</h3>
              <div className="mb-4">
                <div className="bg-gray-200 rounded-full h-3 mb-3">
                  <div className="bg-gradient-to-r from-yellow-500 to-orange-600 h-3 rounded-full animate-pulse" style={{width: '73%'}}></div>
                </div>
                <p className="text-sm text-gray-600">73% of special pricing spots claimed</p>
              </div>
              <p className="text-gray-700 font-medium">
                <span className="text-2xl font-bold text-orange-600">147 spots</span>
                <br />
                remaining at this price
              </p>
            </div>
          </div>

          {/* Final CTA */}
          <div className="bg-white rounded-4xl shadow-2xl border border-red-200 p-8 md:p-12 animate-fade-in-up animate-delay-500">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full font-bold mb-6 animate-bounce">
                🔥 Act Fast - Price Increasing Soon
              </div>
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">$29</div>
                <div className="text-gray-600 text-xl mb-6">
                  <span className="line-through">Regular Price: $97</span>
                  <span className="text-red-500 font-bold ml-3 text-2xl">Save $68!</span>
                </div>
              </div>
            </div>
            
            <Button 
              onClick={handleCTAClick}
              className="mobile-button w-full bg-gradient-to-r from-red-500 via-orange-600 to-red-600 hover:from-red-600 hover:via-orange-700 hover:to-red-700 text-white font-bold text-lg md:text-2xl py-6 md:py-8 px-4 md:px-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 mb-8"
            >
              <Heart className="w-5 h-5 md:w-7 md:h-7 mr-2 md:mr-3 animate-pulse" />
              <span className="block sm:hidden">Secure Kit Now - $29</span>
              <span className="hidden sm:block">Secure Your Kit Before Price Increases</span>
            </Button>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-sm text-gray-600">
              <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Lock className="w-5 h-5 text-green-600" />
                </div>
                <span className="font-medium">Secure Checkout</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Download className="w-5 h-5 text-blue-600" />
                </div>
                <span className="font-medium">Instant Access</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-purple-600" />
                </div>
                <span className="font-medium">30-Day Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Risk Reversal */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="bg-green-50 border-2 border-green-500">
            <CardContent className="p-8">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                100% Risk-Free 30-Day Guarantee
              </h2>
              
              <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                Try the Anxious Attachment Healing Kit for a full 30 days. If you don't see real progress in your emotional well-being and relationships, we'll refund every penny. No questions asked.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-gray-700">30-day trial period</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-gray-700">Full money-back guarantee</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-gray-700">Keep the kit regardless</span>
                </div>
              </div>
              
              <p className="text-gray-600 italic">
                "We're so confident this kit will transform your relationships that we're taking all the risk. Your healing journey starts today, worry-free."
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <Suspense fallback={<ComponentFallback />}>
        <FAQ />
      </Suspense>

      {/* Final CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Start Your Healing Journey
            </h2>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Transform your relationships and find inner peace with our complete healing system
            </p>
          </div>
          
          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 text-center shadow-2xl hover:shadow-3xl transition-all duration-300 animate-fade-in-up animate-delay-100 hover:scale-105">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-2xl mb-4 text-slate-900">Instant Access</h3>
              <p className="text-slate-600 text-lg mb-4">Download immediately after purchase</p>
              <div className="bg-amber-50 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold">
                ⚡ Ready in 30 seconds
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-2xl hover:shadow-3xl transition-all duration-300 animate-fade-in-up animate-delay-200 hover:scale-105">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-white animate-float" />
              </div>
              <h3 className="font-bold text-2xl mb-4 text-slate-900">Complete System</h3>
              <p className="text-slate-600 text-lg mb-4">Everything you need to heal</p>
              <div className="bg-red-50 text-red-700 px-4 py-2 rounded-full text-sm font-semibold">
                💝 6 Digital Tools
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-2xl hover:shadow-3xl transition-all duration-300 animate-fade-in-up animate-delay-300 hover:scale-105">
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-2xl mb-4 text-slate-900">Risk-Free</h3>
              <p className="text-slate-600 text-lg mb-4">30-day money-back guarantee</p>
              <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold">
                🛡️ 100% Protected
              </div>
            </div>
          </div>
          
          {/* Main CTA Card */}
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white shadow-2xl rounded-3xl overflow-hidden animate-fade-in-up animate-delay-500">
              <CardContent className="p-10 text-center">
                <div className="bg-red-500 text-white px-6 py-3 rounded-full inline-flex items-center gap-2 mb-6 text-lg font-bold animate-pulse">
                  🔥 Limited Time Offer
                </div>
                
                <div className="mb-8">
                  <div className="text-6xl font-bold text-slate-900 mb-2">$29</div>
                  <div className="text-slate-500 text-xl">
                    <span className="line-through">Regular: $97</span>
                    <span className="text-red-500 font-bold ml-2">Save $68!</span>
                  </div>
                </div>
                
                <Button 
                  onClick={handleCTAClick}
                  className="mobile-button bg-red-500 hover:bg-red-600 text-white shadow-xl text-2xl font-bold mb-8 rounded-2xl w-full py-6 animate-pulse-subtle"
                >
                  <Heart className="w-6 h-6" />
                  Get Your Healing Kit Now
                </Button>
                
                <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200">
                  <div className="flex flex-col items-center">
                    <Lock className="w-8 h-8 text-emerald-500 mb-2" />
                    <span className="text-slate-700 font-semibold text-sm">SSL Secured</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Download className="w-8 h-8 text-blue-500 mb-2" />
                    <span className="text-slate-700 font-semibold text-sm">Instant Download</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Shield className="w-8 h-8 text-emerald-500 mb-2" />
                    <span className="text-slate-700 font-semibold text-sm">Money-Back Guarantee</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Social Proof */}
          <div className="mt-12 text-center animate-fade-in-up animate-delay-600">
            <div className="bg-slate-800 rounded-2xl p-6 max-w-md mx-auto border border-slate-700">
              <div className="flex items-center justify-center gap-4 mb-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">DH</div>
                  <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">MS</div>
                  <div className="w-8 h-8 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">JT</div>
                  <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">+6</div>
                </div>
                <div>
                  <div className="text-white font-bold">
                    <span className="text-amber-400">1,247</span> customers served
                  </div>
                  <div className="text-slate-400 text-sm">Join them today</div>
                </div>
              </div>
            </div>
            
            <p className="text-slate-400 italic text-lg mt-8 max-w-2xl mx-auto">
              "The best time to heal was yesterday. The second best time is now."
              <br/>
              <span className="text-white font-bold">Your breakthrough starts today.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-blue-500 text-white rounded-lg p-3 mr-4">
                <Heart className="w-8 h-8" />
              </div>
              <span className="text-2xl font-bold text-white">BreakFreeKits</span>
            </div>
            
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              Empowering individuals to break free from limiting patterns and create the relationships they deserve. Your healing journey matters.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 mb-8">
              <a href="mailto:breakfreekits@gmail.com" className="flex items-center text-gray-300 hover:text-white transition-colors duration-200">
                <Mail className="w-4 h-4 mr-2" />
                breakfreekits@gmail.com
              </a>
              <div className="flex items-center text-gray-400">
                <Shield className="w-4 h-4 mr-2" />
                30-Day Money-Back Guarantee
              </div>
            </div>
            
            <div className="border-t border-gray-700 pt-8">
              <p className="text-gray-500 text-sm">
                © 2024 BreakFreeKits. All rights reserved. | This product is not intended to replace professional medical or psychological treatment.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
