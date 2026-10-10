/**
 * api.js - Centralized API client for Inkwell
 * Handles base URL, credentials (cookies), and global error catching.
 */

const API_BASE_URL = window.location.origin.includes('localhost')
  ? 'http://localhost:3000/api'
  : '/api'; // Relative for production if served together

const api = {
  /**
   * Make an API request
   * @param {string} endpoint - API endpoint (e.g., '/auth/login')
   * @param {Object} options - Fetch options (method, body, headers)
   */
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      // Include cookies in cross-origin requests if needed, 
      // or for same-origin to ensure jwt cookie is sent
      credentials: 'true' === 'true' ? 'include' : 'same-origin', 
    };

    // Remove Content-Type if sending FormData (browser sets it with boundary)
    if (options.body instanceof FormData) {
      delete config.headers['Content-Type'];
    } else if (options.body && typeof options.body === 'object') {
      config.body = JSON.stringify(options.body);
    }

    try {
      const response = await fetch(url, config);
      
      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        // Handle 401 Unauthorized globally
        if (response.status === 401 && endpoint !== '/auth/login' && endpoint !== '/auth/me') {
          // Dispatch custom event so app.js can show login modal
          window.dispatchEvent(new CustomEvent('auth:unauthorized'));
        }
        
        throw new Error((data && data.error) || 'API Request Failed');
      }

      return data;
    } catch (error) {
      console.error(`[API Error] ${endpoint}:`, error.message);
      throw error;
    }
  },

  get(endpoint, headers = {}) {
    return this.request(endpoint, { method: 'GET', headers });
  },

  post(endpoint, body, headers = {}) {
    return this.request(endpoint, { method: 'POST', body, headers });
  },

  put(endpoint, body, headers = {}) {
    return this.request(endpoint, { method: 'PUT', body, headers });
  },

  delete(endpoint, headers = {}) {
    return this.request(endpoint, { method: 'DELETE', headers });
  }
};

window.api = api;
