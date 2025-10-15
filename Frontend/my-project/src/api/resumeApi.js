// import axios from "axios";

// const BASE_URL = "http://localhost:3000";

// export const createResume = async (resumeData, token) => {
//   return await axios.post(`${BASE_URL}/resumes`, resumeData, {
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${token}`,
//     },
//   });
// };


import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000", // NestJS backend URL
});

// Automatically attach JWT token from localStorage
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const createResume = (data) => API.post("/resumes", data);
export const getAllResumes = () => API.get("/resumes");

