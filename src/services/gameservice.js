import axios from 'axios';

// RAWG API base URL and key
const API_BASE_URL = 'https://api.rawg.io/api';
const API_KEY = '95587b5782d44356acb116fd145ebe33'; // Replace with your RAWG API key

const gameService = {
  // Get games with optional filters
  getGames: async (page = 1, filters = {}) => {
    try {
      const params = {
        key: API_KEY,
        page,
        page_size: 20, // Number of games per page
        ...filters
      };
      
      // Add filters if they exist
      if (filters.categories && filters.categories.length) {
        params.genres = filters.categories.join(',');
      }
      
      if (filters.tags && filters.tags.length) {
        params.tags = filters.tags.join(',');
      }
      
      if (filters.year) {
        const year = parseInt(filters.year);
        params.dates = `${year}-01-01,${year}-12-31`;
      }
      
      if (filters.popularity) {
        params.ordering = filters.popularity === 'asc' ? 'rating' : '-rating';
      }
      
      const response = await axios.get(`${API_BASE_URL}/games`, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching games:', error);
      throw error;
    }
  },
  
  // Get game details by ID
  getGameDetails: async (gameId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/games/${gameId}`, {
        params: { key: API_KEY }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching game details:', error);
      throw error;
    }
  },
  
  // Get game screenshots
  getGameScreenshots: async (gameId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/games/${gameId}/screenshots`, {
        params: { key: API_KEY }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching game screenshots:', error);
      throw error;
    }
  }
};

export default gameService;