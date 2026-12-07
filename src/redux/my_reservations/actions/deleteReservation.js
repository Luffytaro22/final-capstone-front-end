import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_URL } from '../../../utils/constant';

const deleteReservation = createAsyncThunk(
  'myReservations/deleteReservation',
  async (data) => {
    return axios.delete(`${API_URL}/users/${data.user_id}/reservations/${data.reservation_id}`)
      .then(() => data.reservation_id)
      .catch(error => {
        throw error;
      });
  }
);

export default deleteReservation;
