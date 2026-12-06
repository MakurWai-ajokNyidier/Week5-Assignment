import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

const getConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

export const getBookings = async () => {

  const response = await axios.get(
    `${API}/bookings`,
    getConfig()
  );

  return response.data;

};

export const updateBookingStatus = async (id, status) => {

  const response = await axios.patch(
    `${API}/bookings/${id}/status`,
    { status },
    getConfig()
  );

  return response.data;

};

export const createBooking = async (bookingData) => {

  const response = await axios.post(
    `${API}/bookings`,
    bookingData,
    getConfig()
  );

  return response.data;

};