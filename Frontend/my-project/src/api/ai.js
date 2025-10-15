// import axios from 'axios';

// const API = axios.create({ baseURL: 'http://localhost:3000' });

// API.interceptors.request.use((req) => {
//   const token = localStorage.getItem('token'); // optional if using JWT
//   if (token) req.headers.Authorization = `Bearer ${token}`;
//   return req;
// });

// export const generateSummary = (payload) => API.post('/ai/summary', payload);


import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:3000' });

export const generateSummary = (payload) => API.post('/ai/summary', payload);
