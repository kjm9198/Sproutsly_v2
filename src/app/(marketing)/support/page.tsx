"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  HelpCircle, 
  MessageSquare, 
  Mail, 
  ChevronDown,
  Terminal,
  Search,
  Book,
  Zap,
  CreditCard,
  Shield,
  Users,
  Bug,
  ExternalLink
} from "lucide-react";
import Link from "next/link";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const faqItems: FAQItem[] = [
  {
    id: "reset-password",
    category: "ACCOUNT",
    question: "How do I reset my password?",
    answer: "Navigate to the login page and click 'Forgot Password'. Enter your email address and we'll send you a reset link. The link expires after 24 hours for security purposes."
  },
  {
    id: "delete-account",
    category: "ACCOUNT",
    question: "How can I delete my account?",
    answer: "Go to Settings > Account > Delete Account. You'll be asked to confirm your decision. Note that this action is irreversible and all your progress will be permanently deleted."
  },
  {
    id: "subscription-cancel",
    category: "BILLING",
    question: "How do I cancel my subscription?",
    answer: "Visit Settings > Subscription > Cancel Plan. Your premium access will continue until the end of your current billing period. You can resubscribe anytime."
  },
  {
    id: "refund-policy",
    category: "BILLING",
    question: "What is your refund policy?",
    answer: "We offer a 14-day money-back guarantee for new subscriptions. Contact support@sproutsly.com within 14 days of purchase for a full refund."
  },
  {
    id: "progress-sync",
    category: "TECHNICAL",
    question: "My progress isn't syncing across devices",
    answer: "Ensure you're logged into the same account on all devices. Try logging out and back in. If issues persist, clear your browser cache or contact support."
  },
  {
    id: "code-not-running",
    category: "TECHNICAL",
    question: "The code playground isn't executing my code",
    answer: "Check your browser console for errors. Try refreshing the page or clearing cache. Some browsers with strict security settings may block WebWorkers needed for code execution."
  },
  {
    id: "premium-features",
    category: "FEATURES",
    question: "What features are included in Premium?",
    answer: "Premium includes: unlimited course access, advanced exercises, priority support, no ads, downloadable certificates, and exclusive Game Hub content."
  },
  {
    id: "age-requirement",
    category: "GENERAL",
    question: "Is there an age requirement?",
    answer: "Sproutsly is designed for ages 10+. Users under 13 require parental consent. Parents can create and manage child accounts through the parental dashboard."
  },
];

const categories = [
  { id: "all", label: "ALL_TOPICS", icon: Book },
  { id: "ACCOUNT", label: "ACCOUNT", icon: Users },
  { id: "BILLING", label: "BILLING", icon: CreditCard },
  { id: "TECHNICAL", label: "TECHNICAL", icon: Bug },
  { id: "FEATURES", label: "FEATURES", icon: Zap },
  { id: "GENERAL", label: "GENERAL", icon: HelpCircle },
];

function FAQAccordion({ item, isOpen, onToggle }: { 
  item: FAQItem; 
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-white/[0.06] bg-slate-900/30 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-[9px] font-mono px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded">
            {item.category}
          </span>
          <span className="text-[11px] font-mono text-slate-300">
            {item.question}
          </span>
        </div>
        <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-5 pb-4 pt-0 border-t border-white/[0.04]">
              <p className="text-[11px] font-mono text-slate-400 leading-relaxed mt-4">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);

  const filteredFAQs = faqItems.filter((item) => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#020617]">
      {/* Grid Background */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />
      
      <div className="relative max-w-5xl mx-auto px-6 py-16">
        {/* Header */}
        <header className="border border-white/[0.06] bg-slate-900/30 mb-8">
          <div className="px-5 py-3 border-b border-white/[0.06] bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-purple-400" />
              <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest">
                SUPPORT_CENTER.md
              </span>
            </div>
          </div>
          <div className="p-6">
            <h1 className="text-3xl font-mono font-bold text-slate-200 mb-3" style={{ textShadow: '0 0 20px rgba(139, 92, 246, 0.3)' }}>
              Support Center
            </h1>
            <p className="text-[11px] font-mono text-slate-500 leading-relaxed max-w-2xl">
              System documentation and troubleshooting resources. Search our knowledge base 
              or contact support for assistance.
            </p>
          </div>
        </header>

        {/* Scanline Divider */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent mb-8" />

        {/* Search Bar */}
        <div className="border border-white/[0.06] bg-slate-900/30 mb-6">
          <div className="flex items-center gap-3 px-4 py-3">
            <Search className="w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search knowledge base..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-[11px] font-mono text-slate-300 placeholder:text-slate-600 focus:outline-none"
            />
            {searchQuery && (
              <span className="text-[9px] font-mono text-slate-500">
                {filteredFAQs.length} results
              </span>
            )}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-3 py-2 text-[9px] font-mono uppercase tracking-wider transition-all border ${
                  activeCategory === cat.id
                    ? "bg-purple-500/10 text-purple-400 border-purple-500/30"
                    : "bg-white/[0.02] text-slate-500 border-white/[0.06] hover:text-slate-300 hover:bg-white/[0.04]"
                }`}
              >
                <Icon className="w-3 h-3" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* FAQ Section */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="w-4 h-4 text-purple-400" />
            <h2 className="text-[11px] font-mono font-bold text-slate-300 uppercase tracking-wider">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-2">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((item) => (
                <FAQAccordion
                  key={item.id}
                  item={item}
                  isOpen={openFAQ === item.id}
                  onToggle={() => setOpenFAQ(openFAQ === item.id ? null : item.id)}
                />
              ))
            ) : (
              <div className="border border-white/[0.06] bg-slate-900/30 p-8 text-center">
                <Search className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                <p className="text-[11px] font-mono text-slate-500">
                  No results found for &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="text-[10px] font-mono text-slate-600 mt-1">
                  Try different keywords or contact support
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Contact Options */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-4 h-4 text-purple-400" />
            <h2 className="text-[11px] font-mono font-bold text-slate-300 uppercase tracking-wider">
              Contact Support
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {/* Email Support */}
            <div className="border border-white/[0.06] bg-slate-900/30 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded border border-purple-500/30 bg-purple-500/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-[11px] font-mono font-bold text-slate-300 uppercase">
                    Email Support
                  </h3>
                  <p className="text-[9px] font-mono text-slate-500">Response within 24-48 hours</p>
                </div>
              </div>
              <a
                href="mailto:sproutsly.team@gmail.com"
                className="flex items-center justify-center gap-2 w-full py-3 border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-mono uppercase tracking-wider hover:bg-purple-500/20 transition-colors"
              >
                <Mail className="w-4 h-4" />
                sproutsly.team@gmail.com
              </a>
            </div>

            {/* Documentation */}
            <div className="border border-white/[0.06] bg-slate-900/30 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center">
                  <Book className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-[11px] font-mono font-bold text-slate-300 uppercase">
                    Documentation
                  </h3>
                  <p className="text-[9px] font-mono text-slate-500">Guides and tutorials</p>
                </div>
              </div>
              <Link
                href="/learn"
                className="flex items-center justify-center gap-2 w-full py-3 border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono uppercase tracking-wider hover:bg-emerald-500/20 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                View Documentation
              </Link>
            </div>
          </div>

          {/* System Status Link */}
          <Link
            href="/status"
            className="mt-4 flex items-center justify-between px-5 py-4 border border-white/[0.06] bg-slate-900/30 hover:bg-white/[0.02] transition-colors"
          >
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-[11px] font-mono text-slate-300">System Status</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] font-mono text-emerald-400">ALL_SYSTEMS_OPERATIONAL</span>
            </div>
          </Link>
        </section>
      </div>
    </div>
  );
}
