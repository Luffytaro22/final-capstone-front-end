import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_URL } from '../../../utils/constant';

const fetchCities = createAsyncThunk('reservation/fetchCities', async () => {
  const response = await axios.get(`${API_URL}/cities`);
  return response.data;
});

export default fetchCities;
