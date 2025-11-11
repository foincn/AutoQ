import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.example.com',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;
    if (response?.data?.code) {
      error.message = `${response.data.code}: ${response.data.message}`;
    }
    return Promise.reject(error);
  }
);

export type ApiEnvelope<T> = {
  code: string;
  message: string;
  data: T;
};
