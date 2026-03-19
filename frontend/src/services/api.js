import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
};

export const login = async (formData) => {
  const { data } = await axios.post(`${BASE_URL}/auth/login`, formData);
  return data;
};

export const register = async (formData) => {
  const { data } = await axios.post(`${BASE_URL}/auth/register`, formData);
  return data;
};

export const fetchTasks = async () => {
  const { data } = await axios.get(`${BASE_URL}/tasks`, getAuthHeader());
  return data;
};

export const createTask = async (taskData) => {
  const { data } = await axios.post(`${BASE_URL}/tasks`, taskData, getAuthHeader());
  return data;
};

export const updateTask = async (id, taskData) => {
  const { data } = await axios.put(`${BASE_URL}/tasks/${id}`, taskData, getAuthHeader());
  return data;
};

export const deleteTask = async (id) => {
  const { data } = await axios.delete(`${BASE_URL}/tasks/${id}`, getAuthHeader());
  return data;
};
