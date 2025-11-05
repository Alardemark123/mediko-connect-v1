import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import Home from '@/pages/Home';
import Benefits from '@/pages/Benefits';
import CreateAccount from '@/pages/CreateAccount';
import FindDoctor from '@/pages/FindDoctor';
import DoctorList from '@/pages/DoctorList';
import '@/App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/benefits" element={<Benefits />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/find-doctor" element={<FindDoctor />} />
          <Route path="/doctor-list" element={<DoctorList />} />
        </Routes>
        <Footer />
        <ScrollToTop />
        <Toaster position="top-center" richColors />
      </div>
    </BrowserRouter>
  );
}

export default App;
