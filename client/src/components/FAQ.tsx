import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "Will this actually work for me, or is it just another self-help scam?",
    answer: "This kit is grounded in evidence-based psychology (Attachment Theory, CBT, EFT) used by licensed therapists. Over 10,000+ people have used our materials with real results. Plus, you get a 30-day money-back guarantee—if it doesn't help, get a full refund."
  },
  {
    id: 2,
    question: "I've tried therapy/self-help before and nothing worked. Why would this be different?",
    answer: "Unlike generic approaches, this specifically targets anxious attachment patterns with a complete system. You get structured, step-by-step guidance that builds on itself, crisis tools, and progress tracking. Many users say this finally gave them the breakthrough they needed."
  },
  {
    id: 3,
    question: "What if I'm too broken/damaged for this to help?",
    answer: "You're not broken—you have learned patterns that can be unlearned. This kit is designed for people who feel 'too anxious' or 'too needy.' Start where you are. The emergency toolkit helps with crisis moments, and everything is designed to be gentle and self-compassionate."
  },
  {
    id: 4,
    question: "How do I know this is worth $29 when there's free stuff online?",
    answer: "One therapy session costs $100-200+. This gives you a complete system created by professionals, not scattered blog posts. You get 6 comprehensive resources, lifetime access, crisis support, and progress tracking. It's less than a dinner out for life-changing tools."
  },
  {
    id: 5,
    question: "What if I don't have time or I'm too overwhelmed to do this?",
    answer: "That's exactly why we made this flexible! Just 10-15 minutes daily, or even less during tough times. You can pause and restart anytime—you own it forever. The emergency toolkit works even when you can't do full exercises."
  },
  {
    id: 6,
    question: "I've never done journaling/affirmations. What if I can't do this stuff?",
    answer: "We guide you through everything step-by-step with examples. The journaling isn't diary writing—it's structured prompts that work even for skeptics. You can skip parts that don't resonate and focus on what feels right for you."
  },
  {
    id: 7,
    question: "What if my anxiety gets worse while doing this work?",
    answer: "Healing can bring up emotions, which is normal and actually shows it's working. The kit includes an Emergency Toolkit with immediate coping strategies, breathing techniques, and crisis hotlines (988, text HOME to 741741). Go at your own pace."
  },
  {
    id: 8,
    question: "Will this work without therapy, or do I need professional help too?",
    answer: "Many users see significant improvement using just the kit. However, for complex trauma or severe symptoms, we recommend combining it with therapy. It actually makes therapy more effective by giving you tools to practice between sessions."
  },
  {
    id: 9,
    question: "What if my partner thinks this is stupid or doesn't support my healing?",
    answer: "Your healing is for YOU, not anyone else's approval. The kit includes guidance on setting boundaries and communicating your needs. As you heal, your relationships naturally improve. Many partners become supportive once they see positive changes."
  },
  {
    id: 10,
    question: "How do I know if I can trust you with my money and personal healing journey?",
    answer: "We use secure Gumroad payment processing with bank-level encryption. Thousands of customers trust us with their healing. You get instant access, lifetime ownership of materials, email support at breakfreekits@gmail.com, and our 30-day guarantee backs everything."
  }
];

export default function FAQ() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight animate-fade-in-up">
            Frequently Asked Questions
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mobile-text-readable animate-fade-in-up animate-delay-200">
            Everything you need to know about your healing journey
          </p>
        </div>

        <div className="space-y-4 md:space-y-6">
          {faqData.map((faq, index) => (
            <div key={faq.id} className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-in-up animate-delay-${(index + 1) * 100}`}>
              <button 
                onClick={() => toggleFAQ(faq.id)}
                className="faq-button w-full px-6 md:px-8 py-5 md:py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200 mobile-touch-target"
              >
                <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4 mobile-text-readable">{faq.question}</h3>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-400 transition-transform duration-200 flex-shrink-0 ${
                    openFAQ === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFAQ === faq.id && (
                <div className="px-6 md:px-8 pb-5 md:pb-6 animate-fade-in">
                  <p className="text-gray-600 leading-relaxed mobile-text-readable">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
