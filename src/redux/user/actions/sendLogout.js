import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { setNotice, setError, clearNoticeAndError } from '../../notice_alert/noticeAlertSlice';
import { API_URL } from '../../../utils/constant';

const API = `${API_URL}/logout`;

const sendLogout = createAsyncThunk('user/sendLogout', async (data, { dispatch }) => {
    return await axios.delete(API, data)
      .then(response => {
        dispatch(clearNoticeAndError());
        dispatch(setNotice('Logged out successfully!'));
        return response.data;
      })
      .catch(error => {
        dispatch(clearNoticeAndError());
        dispatch(setError("Couldn't log out"));
        return error.response.data;
      });
});

export default sendLogout;
