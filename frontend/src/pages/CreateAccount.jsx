import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Mail, Lock, User, Stethoscope } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const CreateAccount = () => {
  const [patientForm, setPatientForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [doctorForm, setDoctorForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    specialization: '',
  });

  const handlePatientChange = (e) => {
    setPatientForm({ ...patientForm, [e.target.name]: e.target.value });
  };

  const handleDoctorChange = (e) => {
    setDoctorForm({ ...doctorForm, [e.target.name]: e.target.value });
  };

  const handlePatientSubmit = (e) => {
    e.preventDefault();
    if (patientForm.password !== patientForm.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }
    toast.success('Patient account created successfully! (Demo)');
    setPatientForm({ name: '', email: '', password: '', confirmPassword: '' });
  };

  const handleDoctorSubmit = (e) => {
    e.preventDefault();
    if (doctorForm.password !== doctorForm.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }
    toast.success('Doctor account created successfully! (Demo)');
    setDoctorForm({ name: '', email: '', password: '', confirmPassword: '', specialization: '' });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Create Your Account
          </h1>
          <p className="text-xl text-muted-foreground">
            Join the Mediko Connect community today
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="patient" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="patient" className="text-base">
                <User className="w-4 h-4 mr-2" />
                Patient
              </TabsTrigger>
              <TabsTrigger value="doctor" className="text-base">
                <Stethoscope className="w-4 h-4 mr-2" />
                Doctor
              </TabsTrigger>
            </TabsList>

            <TabsContent value="patient">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-2 border-border shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-2xl">Patient Registration</CardTitle>
                    <CardDescription>
                      Create your patient account to book appointments
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handlePatientSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="patient-name">Full Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="patient-name"
                            name="name"
                            type="text"
                            placeholder="John Doe"
                            value={patientForm.name}
                            onChange={handlePatientChange}
                            className="pl-10 h-12"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="patient-email">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="patient-email"
                            name="email"
                            type="email"
                            placeholder="john@example.com"
                            value={patientForm.email}
                            onChange={handlePatientChange}
                            className="pl-10 h-12"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="patient-password">Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="patient-password"
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            value={patientForm.password}
                            onChange={handlePatientChange}
                            className="pl-10 h-12"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="patient-confirm-password">Confirm Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="patient-confirm-password"
                            name="confirmPassword"
                            type="password"
                            placeholder="••••••••"
                            value={patientForm.confirmPassword}
                            onChange={handlePatientChange}
                            className="pl-10 h-12"
                            required
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full h-12 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <UserPlus className="w-5 h-5 mr-2" />
                        Create Patient Account
                      </Button>

                      <p className="text-center text-sm text-muted-foreground">
                        Already have an account?{' '}
                        <a href="#" className="text-primary hover:underline font-semibold">
                          Login here
                        </a>
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="doctor">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-2 border-border shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-2xl">Doctor Registration</CardTitle>
                    <CardDescription>
                      Create your doctor account to connect with patients
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleDoctorSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="doctor-name">Full Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="doctor-name"
                            name="name"
                            type="text"
                            placeholder="Dr. Jane Smith"
                            value={doctorForm.name}
                            onChange={handleDoctorChange}
                            className="pl-10 h-12"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="doctor-email">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="doctor-email"
                            name="email"
                            type="email"
                            placeholder="doctor@example.com"
                            value={doctorForm.email}
                            onChange={handleDoctorChange}
                            className="pl-10 h-12"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="doctor-specialization">Specialization</Label>
                        <div className="relative">
                          <Stethoscope className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="doctor-specialization"
                            name="specialization"
                            type="text"
                            placeholder="Cardiology"
                            value={doctorForm.specialization}
                            onChange={handleDoctorChange}
                            className="pl-10 h-12"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="doctor-password">Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="doctor-password"
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            value={doctorForm.password}
                            onChange={handleDoctorChange}
                            className="pl-10 h-12"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="doctor-confirm-password">Confirm Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="doctor-confirm-password"
                            name="confirmPassword"
                            type="password"
                            placeholder="••••••••"
                            value={doctorForm.confirmPassword}
                            onChange={handleDoctorChange}
                            className="pl-10 h-12"
                            required
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full h-12 bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 text-white text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <UserPlus className="w-5 h-5 mr-2" />
                        Create Doctor Account
                      </Button>

                      <p className="text-center text-sm text-muted-foreground">
                        Already have an account?{' '}
                        <a href="#" className="text-primary hover:underline font-semibold">
                          Login here
                        </a>
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
};

export default CreateAccount;
