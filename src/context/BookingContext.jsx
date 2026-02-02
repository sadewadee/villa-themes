import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [bookingData, setBookingData] = useState({
    villaId: null,
    villaName: '',
    dates: '',
    guests: 0,
    price: 0,
    total: 0
  });

  const updateBooking = (data) => {
    setBookingData((prev) => ({ ...prev, ...data }));
  };

  return (
    <BookingContext.Provider value={{ bookingData, updateBooking }}>
      {children}
    </BookingContext.Provider>
  );
};
