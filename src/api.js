import axios from 'axios';

// Base API configuration
const API_BASE_URL = 'https://cipherstudio-backend-imj5.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Project API functions
export const saveProject = async (projectData) => {
  try {
    console.log('Sending project data:', projectData);
    const response = await api.post('/projects', projectData);
    console.log('Project saved successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error saving project:', error.response?.data || error.message);
    console.error('Full error:', error.response);
    throw error;
  }
};

export const getProject = async (projectId) => {
  try {
    const response = await api.get(`/projects/project/${projectId}`);
    console.log('Project loaded successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error loading project:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllProjects = async () => {
  try {
    const response = await api.get('/projects');
    return response.data;
  } catch (error) {
    console.error('Error fetching projects:', error.response?.data || error.message);
    throw error;
  }
};

// File API functions
export const createFile = async (fileData) => {
  try {
    const response = await api.post('/files', fileData);
    console.log('File created successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error creating file:', error.response?.data || error.message);
    throw error;
  }
};

export const updateFile = async (fileId, content) => {
  try {
    const response = await api.put(`/files/${fileId}`, { content });
    console.log('File updated successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error updating file:', error.response?.data || error.message);
    throw error;
  }
};

export const getFile = async (fileId) => {
  try {
    const response = await api.get(`/files/${fileId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching file:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteFile = async (fileId) => {
  try {
    const response = await api.delete(`/files/${fileId}`);
    console.log('File deleted successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error deleting file:', error.response?.data || error.message);
    throw error;
  }
};

export const getProjectFiles = async (projectId) => {
  try {
    const response = await api.get(`/files/project/${projectId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching project files:', error.response?.data || error.message);
    throw error;
  }
};

// Auth API functions
export const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    console.log('User registered successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error registering user:', error.response?.data || error.message);
    throw error;
  }
};

export const login = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials);
    console.log('User logged in successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error.response?.data || error.message);
    throw error;
  }
};