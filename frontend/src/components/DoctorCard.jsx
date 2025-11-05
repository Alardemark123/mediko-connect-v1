import React from 'react';
import { Star, MapPin, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

export const DoctorCard = ({ doctor }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden border-2 border-border hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-xl">
        <CardContent className="p-6 flex-1">
          <div className="flex items-start space-x-4">
            <Avatar className="w-20 h-20 border-4 border-primary/20">
              <AvatarImage src={doctor.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=77BEF0&color=fff&size=200`} alt={doctor.name} />
              <AvatarFallback className="bg-primary text-primary-foreground text-xl font-semibold">
                {getInitials(doctor.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="text-xl font-bold text-foreground mb-1 truncate">
                {doctor.name}
              </h3>
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20 mb-2">
                {doctor.specialty}
              </Badge>
              <div className="flex items-center text-sm text-muted-foreground space-x-1 mt-2">
                <MapPin className="w-4 h-4" />
                <span>{doctor.location}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(doctor.rating)
                      ? 'text-yellow-500 fill-yellow-500'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-foreground">
              {doctor.rating.toFixed(1)}
            </span>
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0 mt-auto">
          <Button
            className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Book Now
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
