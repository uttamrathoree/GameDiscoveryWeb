import {
    FETCH_GAMES_REQUEST,
    FETCH_GAMES_SUCCESS,
    FETCH_GAMES_FAILURE,
    FETCH_GAME_DETAILS_REQUEST,
    FETCH_GAME_DETAILS_SUCCESS,
    FETCH_GAME_DETAILS_FAILURE,
    SEARCH_GAMES
  } from './types';
  import gameService from '../../services/gameservice';
  
  // Fetch games with optional filters
  export const fetchGames = (page = 1, filters = {}) => async (dispatch) => {
    try {
      dispatch({ type: FETCH_GAMES_REQUEST });
      
      const data = await gameService.getGames(page, filters);
      
      dispatch({
        type: FETCH_GAMES_SUCCESS,
        payload: { 
          ...data, 
          page 
        }
      });
      
      return data;
    } catch (error) {
      dispatch({
        type: FETCH_GAMES_FAILURE,
        payload: error.message
      });
    }
  };
  
  // Fetch game details by ID
  export const fetchGameDetails = (gameId) => async (dispatch) => {
    try {
      dispatch({ type: FETCH_GAME_DETAILS_REQUEST });
      
      const data = await gameService.getGameDetails(gameId);
      
      dispatch({
        type: FETCH_GAME_DETAILS_SUCCESS,
        payload: data
      });
      
      return data;
    } catch (error) {
      dispatch({
        type: FETCH_GAME_DETAILS_FAILURE,
        payload: error.message
      });
    }
  };
  
  // Search games by name
  export const searchGames = (searchTerm) => ({
    type: SEARCH_GAMES,
    payload: searchTerm
  });