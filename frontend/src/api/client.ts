// frontend/src/api/client.ts

import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { DeviceEventEmitter } from 'react-native';

const API_URL = 'http://192.168.1.9:8000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Token ekleme
apiClient.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - 401 hatalarında token yenilemeyi dene
let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Eğer "/auth/refresh/" isteği bozulduysa veya 401 döndüyse doğrudan çık
    if (originalRequest.url === '/auth/refresh/') {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      // Refresh mantığı başlat
      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers.Authorization = 'Bearer ' + token;
          return axios(originalRequest);
        }).catch(err => {
          return Promise.reject(err);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = await SecureStore.getItemAsync('refreshToken');
        if (!refreshToken) throw new Error('Refresh token not found');

        const { data } = await axios.post(`${API_URL}/auth/refresh/`, {
          refresh: refreshToken
        });

        // Yeni tokenı kaydet
        await SecureStore.setItemAsync('accessToken', data.access);
        if (data.refresh) { // Bazen refresh token da yenilenir
          await SecureStore.setItemAsync('refreshToken', data.refresh);
        }

        apiClient.defaults.headers.common['Authorization'] = 'Bearer ' + data.access;
        originalRequest.headers.Authorization = 'Bearer ' + data.access;

        processQueue(null, data.access);
        return axios(originalRequest);

      } catch (refreshError) {
        processQueue(refreshError, null);
        // Yenileme başarısız olduysa ana temizliği yap (Kullanıcı giriş ekranına düşecek)
        await SecureStore.deleteItemAsync('accessToken');
        await SecureStore.deleteItemAsync('refreshToken');
        await SecureStore.deleteItemAsync('user');
        DeviceEventEmitter.emit('FORCE_LOGOUT');
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;