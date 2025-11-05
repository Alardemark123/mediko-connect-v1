import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { DoctorCard } from '@/components/DoctorCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

const DoctorList = () => {
  const location = useLocation();
  const searchQuery = location.state?.searchQuery || '';

  const allDoctors = [
    {
      id: 1,
      name: 'Dr. Maria Santos',
      specialty: 'Cardiologist',
      location: 'Manila',
      rating: 4.8,
    },
    {
      id: 2,
      name: 'Dr. Juan Dela Cruz',
      specialty: 'Pediatrician',
      location: 'Cebu',
      rating: 4.6,
    },
    {
      id: 3,
      name: 'Dr. Ana Reyes',
      specialty: 'Dermatologist',
      location: 'Davao',
      rating: 4.9,
    },
    {
      id: 4,
      name: 'Dr. Carlo Gomez',
      specialty: 'General Surgeon',
      location: 'Quezon City',
      rating: 4.7,
    },
    {
      id: 5,
      name: 'Dr. Liza Hernandez',
      specialty: 'ENT Specialist',
      location: 'Iloilo',
      rating: 4.5,
    },
    {
      id: 6,
      name: 'Dr. Roberto Martinez',
      specialty: 'Orthopedic',
      location: 'Manila',
      rating: 4.8,
    },
    {
      id: 7,
      name: 'Dr. Sofia Garcia',
      specialty: 'Neurologist',
      location: 'Cebu',
      rating: 4.9,
    },
    {
      id: 8,
      name: 'Dr. Miguel Torres',
      specialty: 'Cardiologist',
      location: 'Davao',
      rating: 4.7,
    },
  ];

  const [doctors, setDoctors] = useState(allDoctors);
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  const specialties = ['all', ...new Set(allDoctors.map((d) => d.specialty))];
  const locations = ['all', ...new Set(allDoctors.map((d) => d.location))];

  useEffect(() => {
    let filtered = allDoctors;

    if (searchQuery) {
      filtered = filtered.filter(
        (doctor) =>
          doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doctor.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (specialtyFilter !== 'all') {
      filtered = filtered.filter((doctor) => doctor.specialty === specialtyFilter);
    }

    if (locationFilter !== 'all') {
      filtered = filtered.filter((doctor) => doctor.location === locationFilter);
    }

    setDoctors(filtered);
  }, [searchQuery, specialtyFilter, locationFilter]);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Verified Doctors
          </h1>
          <p className="text-xl text-muted-foreground">
            {searchQuery
              ? `Search results for "${searchQuery}"`
              : 'Browse through our network of qualified healthcare professionals'}
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg border-2 border-border p-6 mb-12"
        >
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Filter Doctors</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Specialty</Label>
              <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                <SelectTrigger className="h-12 rounded-xl border-2">
                  <SelectValue placeholder="All Specialties" />
                </SelectTrigger>
                <SelectContent>
                  {specialties.map((specialty) => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty === 'all' ? 'All Specialties' : specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="h-12 rounded-xl border-2">
                  <SelectValue placeholder="All Locations" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location === 'all' ? 'All Locations' : location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{doctors.length}</span> doctor
            {doctors.length !== 1 ? 's' : ''}
          </p>
        </motion.div>

        {/* Doctor Cards Grid */}
        {doctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <DoctorCard doctor={doctor} />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <Filter className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">
              No doctors found
            </h3>
            <p className="text-muted-foreground">
              Try adjusting your filters or search criteria
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default DoctorList;
