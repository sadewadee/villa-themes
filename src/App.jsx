import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import HomePage from './pages/HomePage';
import ListingsPage from './pages/ListingsPage';
import SellVillaPage from './pages/SellVillaPage';
import VillaDetailsPage from './pages/VillaDetailsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BookingModal from './pages/BookingModal';
import PaymentConfirmationPage from './pages/PaymentConfirmationPage';
import PaymentGatewayPage from './pages/PaymentGatewayPage';
import PaymentSuccessPage from './pages/PaymentSuccessPage';

function App() {
  return (
    <BookingProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/sell" element={<SellVillaPage />} />
          <Route path="/villa/:id" element={<VillaDetailsPage />} />
          <Route path="/book/:id" element={<BookingModal />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/payment/confirm" element={<PaymentConfirmationPage />} />
          <Route path="/payment/gateway" element={<PaymentGatewayPage />} />
          <Route path="/payment/success" element={<PaymentSuccessPage />} />
        </Routes>
      </Router>
    </BookingProvider>
  );
}

export default App;
