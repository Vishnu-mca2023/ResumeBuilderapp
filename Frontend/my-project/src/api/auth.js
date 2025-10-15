import axios from "axios";

const API_URL = "http://localhost:3000"; // Nest backend

export const registerUser = async (data) => {
  return axios.post(`${API_URL}/auth/register`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const loginUser = async (data) => {
  return axios.post(`${API_URL}/auth/login`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};
