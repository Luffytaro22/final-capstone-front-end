import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_URL } from '../../../utils/constant';

const fetchPlacesByCityId = createAsyncThunk('reservation/fetchPlaces', async (cityId) => {
  const response = await axios.get(`${API_URL}/places?city_id=${cityId}`);
  return response.data;
});

export default fetchPlacesByCityId;
