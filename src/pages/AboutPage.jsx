import React from 'react';
import Layout from '../components/Layout';
import GlassCard from '../components/ui/GlassCard';
import { Shield, Star, Users, Globe } from 'lucide-react';

const AboutPage = () => {
  return (
    <Layout>
      <div className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl -z-10"></div>

        <div className="text-center mb-16 animate-fade-in-up">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary-dark text-xs font-bold uppercase tracking-widest border border-primary/20 mb-4 inline-block">
                Our Story
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
                Redefining Luxury <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark">Travel Experiences</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-light">
                Villa Luxe was born from a passion for exceptional design and unforgettable moments. We curate the world's most exclusive properties for the discerning traveler.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <GlassCard className="p-8 md:p-12 flex flex-col justify-center h-full">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">The Art of Staying</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                    We believe that where you stay shapes who you become. Our collection isn't just a list of houses; it's a portfolio of architectural masterpieces, historic estates, and secluded retreats.
                </p>
                <p className="text-slate-600 leading-relaxed">
                    Every villa in our collection is hand-picked and personally vetted by our team of travel experts to ensure it meets our rigorous standards of luxury, privacy, and style.
                </p>
            </GlassCard>
            <div className="relative h-96 md:h-auto rounded-3xl overflow-hidden shadow-glass-strong border border-white/50 group">
                <img
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop"
                    alt="Luxury Villa Interior"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <GlassCard className="p-6 text-center hover:bg-white/60 transition-colors">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                    <Shield size={24} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-1">100%</h3>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Vetted Properties</p>
            </GlassCard>
            <GlassCard className="p-6 text-center hover:bg-white/60 transition-colors">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-4">
                    <Users size={24} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-1">50k+</h3>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Happy Guests</p>
            </GlassCard>
            <GlassCard className="p-6 text-center hover:bg-white/60 transition-colors">
                <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-4">
                    <Star size={24} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-1">4.9</h3>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Average Rating</p>
            </GlassCard>
            <GlassCard className="p-6 text-center hover:bg-white/60 transition-colors">
                <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mx-auto mb-4">
                    <Globe size={24} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-1">35+</h3>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Global Destinations</p>
            </GlassCard>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
