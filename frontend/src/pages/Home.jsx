import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Shield, Database, Video, Clock, Award } from 'lucide-react';
import { HeroSection } from '@/components/HeroSection';
import { Card, CardContent } from '@/components/ui/card';

const Home = () => {
  const highlights = [
    {
      icon: Calendar,
      title: 'Easy Booking',
      description: 'Schedule appointments with just a few clicks',
    },
    {
      icon: Shield,
      title: 'Verified Doctors',
      description: 'All healthcare professionals are thoroughly verified',
    },
    {
      icon: Database,
      title: 'Secure Data',
      description: 'Your medical records are encrypted and protected',
    },
    {
      icon: Video,
      title: 'Online Consultations',
      description: 'Connect with doctors via video calls from anywhere',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Active Patients' },
    { value: '500+', label: 'Verified Doctors' },
    { value: '50K+', label: 'Appointments' },
    { value: '4.9', label: 'Average Rating' },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection
        title="Mediko Connect"
        subtitle="Connect with doctors easily and securely. Your health journey starts here."
        ctaText="Find Your Doctor"
        ctaLink="/find-doctor"
      />

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Why Choose Mediko Connect?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience healthcare made simple with our comprehensive platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
              >
                <Card className="h-full border-2 border-border hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-xl group">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow float-animation"
                    >
                      <highlight.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground">{highlight.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-secondary/90 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Join thousands of patients who trust Mediko Connect for their healthcare needs
            </p>
            <motion.a
              href="/create-account"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-secondary px-8 py-4 rounded-2xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Create Your Account
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
