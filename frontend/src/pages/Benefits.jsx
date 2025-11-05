import React from 'react';
import { Calendar, Shield, Database, Video, Clock, Award, Users, HeartPulse } from 'lucide-react';
import { HeroSection } from '@/components/HeroSection';
import { BenefitCard } from '@/components/BenefitCard';

const Benefits = () => {
  const benefits = [
    {
      icon: Calendar,
      title: 'Easy Appointment Booking',
      description: 'Schedule appointments with your preferred doctors at your convenience. Our intuitive booking system makes it simple to find available slots and confirm your visit.',
    },
    {
      icon: Shield,
      title: 'Verified Healthcare Professionals',
      description: 'Every doctor on our platform is thoroughly verified and credentialed. Rest assured you are connecting with qualified and experienced medical professionals.',
    },
    {
      icon: Database,
      title: 'Secure Medical Data',
      description: 'Your medical records and personal information are encrypted and stored securely. We follow the highest standards of data protection and privacy compliance.',
    },
    {
      icon: Video,
      title: 'Online Video Consultations',
      description: 'Connect with doctors from anywhere through high-quality video calls. Get medical advice without leaving your home, saving time and travel costs.',
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Access your medical records, book appointments, and connect with healthcare providers anytime, anywhere. Healthcare on your schedule.',
    },
    {
      icon: Award,
      title: 'Quality Healthcare',
      description: 'We partner with top-rated doctors and medical facilities to ensure you receive the best possible care. Quality is our top priority.',
    },
    {
      icon: Users,
      title: 'Family Health Management',
      description: 'Manage healthcare for your entire family in one place. Add family members and keep track of all appointments and medical records.',
    },
    {
      icon: HeartPulse,
      title: 'Personalized Care',
      description: 'Receive personalized healthcare recommendations based on your medical history and health goals. Your health journey, tailored to you.',
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection
        title="Why Use Mediko Connect?"
        subtitle="Discover the benefits of modern, digital healthcare"
        showCta={false}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <BenefitCard
                key={index}
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Benefits;
