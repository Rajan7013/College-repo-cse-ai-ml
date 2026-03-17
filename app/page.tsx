'use client';

import Link from 'next/link';
import { Search, ChevronRight, BookOpen, Rocket, Users, Zap, GraduationCap, ArrowRight, FileText, CheckCircle, Sparkles } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { SignInButton } from '@clerk/nextjs';
import { useState, useEffect } from 'react';
import Footer from '@/components/Footer';
import { getHomeStats, type HomeStats } from '@/lib/actions/stats';
import { useRouter } from 'next/navigation';
import AnimatedCounter from '@/components/AnimatedCounter';

export default function Home() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState<HomeStats>({
    totalStudents: 120,
    totalResources: 500,
    totalProjects: 45,
    uptime: '99.9%',
  });

  useEffect(() => {
    setMounted(true);
    getHomeStats().then(setStats).catch(console.error);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?query=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push('/search');
    }
  };

  if (!mounted || !isLoaded) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-zinc-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] overflow-x-hidden">
      {/* Subtle Background Gradient */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-500/[0.07] rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-blue-600/[0.05] rounded-full blur-[100px]"></div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-12 md:pt-24 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] text-sm">
              <Sparkles className="h-4 w-4 text-blue-400" />
              <span className="text-zinc-400">The complete academic platform</span>
            </div>
          </div>

          {/* Main Heading */}
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6 text-balance">
              Your academic resources,
              <br />
              <span className="text-blue-400">organized and accessible</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed text-pretty">
              Where faculty create, students learn, and everything stays connected. Access notes, papers, and assignments from anywhere, anytime.
            </p>
          </div>

          {/* Search Bar - For Logged In Users */}
          {user && (
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8 animate-fade-in-up">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-zinc-500 group-focus-within:text-blue-400 transition-colors" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search notes, papers, assignments..."
                  className="w-full pl-14 pr-5 py-4 text-base bg-white/[0.03] border border-white/[0.06] rounded-2xl focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.05] text-white placeholder-zinc-500 transition-all"
                />
              </div>
            </form>
          )}

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-up">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="group flex items-center gap-2 px-6 py-3.5 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition-all"
                >
                  <span>Go to Dashboard</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/resources"
                  className="flex items-center gap-2 px-6 py-3.5 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] text-white font-medium rounded-xl transition-all"
                >
                  Browse Resources
                </Link>
              </>
            ) : (
              <SignInButton mode="modal">
                <button className="group flex items-center gap-2 px-8 py-4 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition-all">
                  <span>Get Started</span>
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </SignInButton>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-3xl mx-auto animate-fade-in-up">
            {[
              { label: 'Students', value: stats.totalStudents, suffix: '+', icon: Users },
              { label: 'Resources', value: stats.totalResources, suffix: '+', icon: FileText },
              { label: 'Projects', value: stats.totalProjects, suffix: '+', icon: Rocket },
              { label: 'Uptime', value: 99.9, suffix: '%', icon: Zap, decimals: 1 },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] transition-colors">
                <stat.icon className="h-5 w-5 text-blue-400 mx-auto mb-3" />
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                    duration={2500}
                  />
                </div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.04]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              Built for every role
            </h2>
            <p className="text-zinc-400 max-w-xl mx-auto">
              Whether you&apos;re teaching, learning, or managing—we&apos;ve got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {/* Faculty Card */}
            <div className="group p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:border-blue-500/20 hover:bg-white/[0.03] transition-all">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 mb-5">
                <GraduationCap className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">For Faculty</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                Upload once, share forever. No laptop needed in class—everything is available online.
              </p>
              <ul className="space-y-2">
                {['Easy uploads', 'Organized structure', 'Student analytics'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-zinc-500">
                    <CheckCircle className="h-4 w-4 text-blue-400/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Students Card */}
            <div className="group p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:border-green-500/20 hover:bg-white/[0.03] transition-all">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-500/10 border border-green-500/20 mb-5">
                <BookOpen className="h-6 w-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">For Students</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                Study anytime, anywhere. All your notes, papers, and resources in one convenient place.
              </p>
              <ul className="space-y-2">
                {['24/7 access', 'Search everything', 'Download offline'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-zinc-500">
                    <CheckCircle className="h-4 w-4 text-green-400/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admin Card */}
            <div className="group p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:border-amber-500/20 hover:bg-white/[0.03] transition-all">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20 mb-5">
                <Zap className="h-6 w-6 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">For Admins</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                Real-time analytics and complete oversight. Track engagement and resource usage.
              </p>
              <ul className="space-y-2">
                {['Usage analytics', 'User management', 'Content control'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-zinc-500">
                    <CheckCircle className="h-4 w-4 text-amber-400/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative z-10 py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.04]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              Get started in minutes
            </h2>
            <p className="text-zinc-400">
              Three simple steps to access all your academic resources.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              { step: '01', title: 'Sign In', desc: 'One-click login with your Google account' },
              { step: '02', title: 'Navigate', desc: 'Find your subject by year, semester, and unit' },
              { step: '03', title: 'Access', desc: 'View or download resources instantly' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/[0.06] mb-4">
                  <span className="text-lg font-bold text-blue-400">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="relative z-10 py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.04]">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              Ready to get started?
            </h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
              Join students and faculty who are already using EduNexus to streamline their academic experience.
            </p>
            <SignInButton mode="modal">
              <button className="group inline-flex items-center gap-2 px-8 py-4 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition-all">
                <span>Sign up for free</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </SignInButton>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
