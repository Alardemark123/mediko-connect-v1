import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Stethoscope } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { HeroSection } from '@/components/HeroSection';

const FindDoctor = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/doctor-list', { state: { searchQuery } });
  };

  const specialties = [
    'Cardiology',
    'Dermatology',
    'Pediatrics',
    'Orthopedics',
    'Neurology',
    'General Surgery',
  ];

  const locations = [
    'Manila',
    'Cebu',
    'Davao',
    'Quezon City',
    'Iloilo',
    'Baguio',
  ];

  return (
    <div className="min-h-screen">
      <HeroSection
        title="Find Your Perfect Doctor"
        subtitle="Search from thousands of verified healthcare professionals"
        showCta={false}
      />

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="border-2 border-border shadow-2xl overflow-hidden">
              <CardContent className="p-8 md:p-12">
                <form onSubmit={handleSearch} className="space-y-6">
                  <div className="relative">
                    <Search className="absolute left-4 top-4 w-6 h-6 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search by doctor name, specialty, or location..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-14 pr-4 h-16 text-lg border-2 border-border focus:border-primary rounded-2xl"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-14 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Search className="w-5 h-5 mr-2" />
                    Search Doctors
                  </Button>
                </form>

                {/* Quick Filters */}
                <div className="mt-12 space-y-6">
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <Stethoscope className="w-5 h-5 text-primary" />
                      <h3 className="text-lg font-semibold text-foreground">
                        Popular Specialties
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {specialties.map((specialty) => (
                        <Button
                          key={specialty}
                          variant="outline"
                          onClick={() => {
                            setSearchQuery(specialty);
                            navigate('/doctor-list', { state: { searchQuery: specialty } });
                          }}
                          className="rounded-xl border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                        >
                          {specialty}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <MapPin className="w-5 h-5 text-primary" />
                      <h3 className="text-lg font-semibold text-foreground">
                        Popular Locations
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {locations.map((location) => (
                        <Button
                          key={location}
                          variant="outline"
                          onClick={() => {
                            setSearchQuery(location);
                            navigate('/doctor-list', { state: { searchQuery: location } });
                          }}
                          className="rounded-xl border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                        >
                          {location}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Floating Icons Animation */}
          <div className="relative mt-20 h-40">
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute left-10 top-0"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center">
                <Search className="w-8 h-8 text-primary" />
              </div>
            </motion.div>
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5,
              }}
              className="absolute right-10 top-0"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-2xl flex items-center justify-center">
                <Stethoscope className="w-8 h-8 text-secondary" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FindDoctor;
