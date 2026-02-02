import React from 'react';
import Layout from '../components/Layout';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const ContactPage = () => {
  return (
    <Layout>
      <div className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Background Elements */}
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-emerald-200/20 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 left-10 w-60 h-60 bg-blue-200/20 rounded-full blur-3xl -z-10"></div>

        <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
                Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark">Touch</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-light">
                Have a question about a villa or need help planning your trip? Our concierge team is ready to assist you.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-8">
                <GlassCard className="p-8 space-y-6">
                    <h3 className="text-xl font-bold text-slate-900">Contact Information</h3>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center text-primary shrink-0 shadow-sm">
                                <Mail size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900">Email Us</p>
                                <p className="text-slate-500 text-sm">concierge@villaluxe.com</p>
                                <p className="text-slate-500 text-sm">support@villaluxe.com</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center text-primary shrink-0 shadow-sm">
                                <Phone size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900">Call Us</p>
                                <p className="text-slate-500 text-sm">+1 (888) 123-4567</p>
                                <p className="text-slate-500 text-sm">Mon-Sun, 9am - 6pm EST</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center text-primary shrink-0 shadow-sm">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900">Visit Us</p>
                                <p className="text-slate-500 text-sm">123 Luxury Lane, Suite 100</p>
                                <p className="text-slate-500 text-sm">Beverly Hills, CA 90210</p>
                            </div>
                        </div>
                    </div>
                </GlassCard>

                <GlassCard className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                    <div className="flex items-center gap-3 mb-4">
                        <MessageSquare className="text-primary-dark" size={24} />
                        <h3 className="text-lg font-bold text-primary-dark">Live Chat</h3>
                    </div>
                    <p className="text-slate-600 text-sm mb-6">
                        Need immediate assistance? Chat with our available agents right now.
                    </p>
                    <Button variant="primary" className="w-full">Start Chat</Button>
                </GlassCard>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
                <GlassCard className="p-8 md:p-10">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">First Name</label>
                                <Input placeholder="John" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Last Name</label>
                                <Input placeholder="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Email Address</label>
                            <Input placeholder="john@example.com" type="email" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Subject</label>
                            <Input placeholder="Inquiry about..." />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Message</label>
                            <textarea
                                className="w-full bg-white/50 border border-white/60 rounded-xl p-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white/80 transition-all resize-none h-32"
                                placeholder="How can we help you?"
                            ></textarea>
                        </div>
                        <Button size="lg" className="w-full">
                            Send Message
                            <Send size={18} className="ml-2" />
                        </Button>
                    </form>
                </GlassCard>
            </div>
        </div>
      </div>
    </Layout>
  );
};

export default ContactPage;
