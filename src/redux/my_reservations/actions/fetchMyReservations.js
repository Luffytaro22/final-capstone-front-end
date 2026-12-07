import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_URL } from '../../../utils/constant';

const fetchMyReservations = createAsyncThunk('myReservations/fetchMyReservations', async (userId) => {
  const response = await axios.get(`${API_URL}/users/${userId}/reservations`);
  return response.data;
});

export default fetchMyReservations;
