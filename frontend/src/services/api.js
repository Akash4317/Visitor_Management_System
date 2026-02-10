/**
 * API Service
 * 
 * This file contains functions to make API calls to the PHP backend.
 * Using axios library for HTTP requests (similar to fetch but easier to use)
 */

import axios from 'axios';

// Base URL of the PHP backend
// Change this to match your server configuration
const API_BASE_URL = 'http://localhost/visitor-management-system/backend/api/visitor';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * API Functions
 * Each function corresponds to a PHP endpoint
 */

const VisitorAPI = {
  /**
   * Register a new visitor
   * @param {FormData} formData - Form data including file upload
   */
  register: async (formData) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/register.php`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  },

  /**
   * Get all visitors
   */
  getAllVisitors: async () => {
    try {
      const response = await api.get('/index.php');
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  },

  /**
   * Get single visitor by ID
   * @param {number} id - Visitor ID
   */
  getVisitor: async (id) => {
    try {
      const response = await api.get(`/show.php?id=${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  },

  /**
   * Approve visitor
   * @param {number} id - Visitor ID
   */
  approve: async (id) => {
    try {
      const response = await api.post(`/approve.php?id=${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  },

  /**
   * Reject visitor
   * @param {number} id - Visitor ID
   */
  reject: async (id) => {
    try {
      const response = await api.post(`/reject.php?id=${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  },

  /**
   * Checkout visitor
   * @param {number} id - Visitor ID
   */
  checkout: async (id) => {
    try {
      const response = await api.post(`/checkout.php?id=${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Network error' };
    }
  },
};

export default VisitorAPI;
