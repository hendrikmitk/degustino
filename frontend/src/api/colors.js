/**
 * API service for fetching color data from the backend
 */
import axios from 'axios';

// Create a centralized axios instance with default configuration
const api = axios.create({
  // Empty baseURL to leverage Vite's proxy configuration
  baseURL: '',
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Error handler to standardize error responses
const handleApiError = (error, customMessage) => {
  const message = customMessage || 'API request failed';
  console.error(`${message}:`, error);

  // Return a standardized error object that can be used by UI components
  return {
    error: true,
    message: error.response?.data?.error || message,
    status: error.response?.status,
  };
};

/**
 * Get all color shades with their group information
 */
export async function getAllColorShades() {
  try {
    const response = await api.get('/api/colors/shades');
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Error fetching color shades');
  }
}

/**
 * Get all color groups
 */
export async function getAllColorGroups() {
  try {
    const response = await api.get('/api/colors/groups');
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Error fetching color groups');
  }
}

/**
 * Get all color group names
 */
export async function getAllColorGroupNames() {
  try {
    const response = await api.get('/api/colors/group-names');
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Error fetching color group names');
  }
}

/**
 * Get color shades by group name
 */
export async function getColorShadesByGroupName(groupName) {
  try {
    const response = await api.get(`/api/colors/group/${groupName}`);
    return response.data;
  } catch (error) {
    return handleApiError(
      error,
      `Error fetching color shades for group ${groupName}`
    );
  }
}

/**
 * Get color shades by group ID
 */
export async function getColorShadesByGroupId(groupId) {
  try {
    const response = await api.get(`/api/colors/group/id/${groupId}`);
    return response.data;
  } catch (error) {
    return handleApiError(
      error,
      `Error fetching color shades for group ID ${groupId}`
    );
  }
}

/**
 * Get random color shades from a specific group by name
 */
export async function getRandomColorShadesByGroupName(groupName, limit = 4) {
  try {
    const response = await api.get(`/api/colors/random/group/${groupName}`, {
      params: { limit },
    });
    return response.data;
  } catch (error) {
    return handleApiError(
      error,
      `Error fetching random color shades for group ${groupName}`
    );
  }
}

/**
 * Get a random color group
 */
export async function getRandomColorGroup() {
  try {
    const response = await api.get('/api/colors/random/group');
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Error fetching random color group');
  }
}

/**
 * Get game data (random color group with random shades)
 */
export async function getGameData() {
  try {
    const response = await api.get('/api/colors/game');
    return response.data;
  } catch (error) {
    return handleApiError(error, 'Error fetching game data');
  }
}
