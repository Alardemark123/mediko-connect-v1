import React from 'react';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-secondary to-secondary/90 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center shadow-lg">
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>
              <span className="text-2xl font-bold">Mediko Connect</span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Connecting patients with verified healthcare professionals. Your health, our priority.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3 text-white/80 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                <span>support@medikoconnect.com</span>
              </div>
              <div className="flex items-center space-x-3 text-white/80 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-white/80 hover:text-white transition-colors">
                <MapPin className="w-4 h-4" />
                <span>123 Health Street, Medical City</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-white/80 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="block text-white/80 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="block text-white/80 hover:text-white transition-colors">
                FAQ
              </a>
              <a href="#" className="block text-white/80 hover:text-white transition-colors">
                Support
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/60">
          <p>© 2025 Mediko Connect Demo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
