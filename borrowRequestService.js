import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

const getConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

export const getBorrowRequests = async () => {

  const response = await axios.get(
    `${API}/borrow-requests`,
    getConfig()
  );

  return response.data;

};

export const updateBorrowRequest = async (id, data) => {

  const response = await axios.patch(
    `${API}/borrow-requests/${id}`,
    data,
    getConfig()
  );

  return response.data;

};

export const createBorrowRequest = async (bookIds) => {

  const response = await axios.post(
    `${API}/borrow-requests`,
    { bookIds },
    getConfig()
  );

  return response.data;

};